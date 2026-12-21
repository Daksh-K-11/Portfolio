import json

import httpx
import pytest
from fastapi.testclient import TestClient

from app.config import Settings
from app.main import create_app
from app.services.github import GithubService
from app.services.mailer import ConsoleMailer
from app.services.rate_limit import RateLimiter

ORIGIN = "https://dakshk.tech"
VALID = {
    "name": "Ada Lovelace",
    "email": "Ada@Example.com",
    "subject": "Internship opportunity",
    "message": "Hi Daksh, we'd love to talk about an AI internship.",
    "company": "",
    "elapsedMs": 12_000,
}


def github_transport(fail: bool = False) -> httpx.MockTransport:
    repos = [
        {"name": "Classtrack-MCP", "description": "SIH winner", "html_url": "https://github.com/x/c", "homepage": "",
         "language": "Python", "stargazers_count": 3, "fork": False, "archived": False, "pushed_at": "2026-12-01T00:00:00Z"},
        {"name": "forked", "html_url": "u", "language": "Go", "stargazers_count": 9, "fork": True, "archived": False,
         "pushed_at": "2026-11-01T00:00:00Z"},
        {"name": "Daksh-K-11", "html_url": "u", "language": None, "stargazers_count": 0, "fork": False, "archived": False,
         "pushed_at": "2026-10-01T00:00:00Z"},
    ]
    user = {"login": "Daksh-K-11", "html_url": "https://github.com/Daksh-K-11", "avatar_url": "a", "public_repos": 38,
            "followers": 10, "created_at": "2023-01-01T00:00:00Z"}

    def handler(req: httpx.Request) -> httpx.Response:
        if fail:
            return httpx.Response(500)
        return httpx.Response(200, json=repos if req.url.path.endswith("/repos") else user)

    return httpx.MockTransport(handler)


@pytest.fixture
def mailer() -> ConsoleMailer:
    return ConsoleMailer(quiet=True)


@pytest.fixture
def client(mailer: ConsoleMailer) -> TestClient:
    s = Settings(_env_file=None, allowed_origins=ORIGIN, mail_provider="console")
    app = create_app(s, mailer=mailer, github=GithubService("Daksh-K-11", transport=github_transport()))
    return TestClient(app)


def test_health(client: TestClient) -> None:
    r = client.get("/api/health")
    assert r.status_code == 200
    assert r.json()["ok"] is True and r.json()["mailProvider"] == "console"


def test_contact_delivers_owner_email_and_auto_reply(client: TestClient, mailer: ConsoleMailer) -> None:
    r = client.post("/api/contact", json=VALID, headers={"Origin": ORIGIN})
    assert r.status_code == 201, r.text
    assert r.json() == {"ok": True, "message": "Thanks! Your message is on its way."}
    assert r.headers["access-control-allow-origin"] == ORIGIN
    owner, reply = mailer.outbox
    assert owner.to == "khinvasara.daksh@gmail.com" and owner.reply_to == "ada@example.com"
    assert "Internship opportunity" in owner.subject and "Ada Lovelace" in owner.subject
    assert reply.to == "ada@example.com" and reply.subject == "Thanks for reaching out, Ada!"


def test_contact_validation_returns_field_messages(client: TestClient, mailer: ConsoleMailer) -> None:
    r = client.post("/api/contact", json={"name": "A", "email": "nope", "subject": "", "message": "short"})
    assert r.status_code == 400
    err = r.json()["error"]
    assert err["code"] == "validation_error"
    assert err["fields"] == {
        "name": "Please enter your name",
        "email": "Please enter a valid email address",
        "subject": "This field is required",
        "message": "Your message is a little short; tell me a bit more",
    }
    assert mailer.outbox == []


def test_missing_fields_say_required(client: TestClient) -> None:
    r = client.post("/api/contact", json={})
    assert r.status_code == 400
    assert set(r.json()["error"]["fields"].values()) == {"This field is required"}


def test_contact_rejects_header_injection(client: TestClient) -> None:
    r = client.post("/api/contact", json={**VALID, "subject": "Hi\r\nBcc: victim@example.com"})
    assert r.status_code == 400
    assert r.json()["error"]["fields"]["subject"] == "Must be a single line"


def test_contact_escapes_html(client: TestClient, mailer: ConsoleMailer) -> None:
    client.post("/api/contact", json={**VALID, "message": "<script>alert(1)</script> hello there"})
    assert "<script>" not in mailer.outbox[0].html and "&lt;script&gt;" in mailer.outbox[0].html


@pytest.mark.parametrize("trap", [{"company": "Acme bots"}, {"elapsedMs": 400}])
def test_spam_traps_fake_success_without_sending(client: TestClient, mailer: ConsoleMailer, trap: dict) -> None:
    r = client.post("/api/contact", json={**VALID, **trap})
    assert r.status_code == 200 and r.json()["ok"] is True
    assert mailer.outbox == []


def test_bad_json_and_too_large(client: TestClient) -> None:
    r = client.post("/api/contact", content="{nope", headers={"Content-Type": "application/json"})
    assert r.status_code == 400 and r.json()["error"]["code"] == "bad_json"
    r = client.post("/api/contact", content=json.dumps({**VALID, "message": "x" * 40_000}),
                    headers={"Content-Type": "application/json"})
    assert r.status_code == 413 and r.json()["error"]["code"] == "too_large"


def test_rate_limit(client: TestClient) -> None:
    for _ in range(5):
        assert client.post("/api/contact", json=VALID).status_code == 201
    r = client.post("/api/contact", json=VALID)
    assert r.status_code == 429 and r.json()["error"]["code"] == "rate_limited"


def test_delivery_failure_is_502(mailer: ConsoleMailer) -> None:
    class Broken(ConsoleMailer):
        async def send(self, mail):  # noqa: ANN001
            raise RuntimeError("smtp down")

    s = Settings(_env_file=None, mail_provider="console")
    c = TestClient(create_app(s, mailer=Broken(quiet=True), github=GithubService("x", transport=github_transport())))
    r = c.post("/api/contact", json=VALID)
    assert r.status_code == 502 and r.json()["error"]["code"] == "delivery_failed"


def test_cors_preflight_allows_site_only(client: TestClient) -> None:
    ok = client.options("/api/contact", headers={"Origin": ORIGIN, "Access-Control-Request-Method": "POST",
                                                  "Access-Control-Request-Headers": "content-type"})
    assert ok.status_code == 200 and ok.headers["access-control-allow-origin"] == ORIGIN
    bad = client.options("/api/contact", headers={"Origin": "https://evil.example", "Access-Control-Request-Method": "POST"})
    assert "access-control-allow-origin" not in bad.headers


def test_github_summary_filters_forks_and_profile_repo(client: TestClient) -> None:
    r = client.get("/api/github")
    assert r.status_code == 200
    body = r.json()
    assert body["stale"] is False and body["data"]["publicRepos"] == 38
    assert [x["name"] for x in body["data"]["recentRepos"]] == ["Classtrack-MCP"]
    assert body["data"]["languages"] == [{"name": "Python", "repos": 1}]
    assert "max-age=600" in r.headers["cache-control"]


def test_github_unavailable_is_503() -> None:
    s = Settings(_env_file=None, mail_provider="console")
    c = TestClient(create_app(s, mailer=ConsoleMailer(quiet=True), github=GithubService("x", transport=github_transport(fail=True))))
    r = c.get("/api/github")
    assert r.status_code == 503 and r.json()["error"]["code"] == "github_unavailable"


def test_unknown_route_is_json_404(client: TestClient) -> None:
    r = client.get("/api/nope")
    assert r.status_code == 404 and r.json()["error"]["code"] == "not_found"


def test_rate_limiter_window_slides() -> None:
    now = [0.0]
    rl = RateLimiter(2, 10, clock=lambda: now[0])
    assert rl.hit("a")[0] and rl.hit("a")[0]
    assert rl.hit("a") == (False, 10)
    now[0] = 10.5
    assert rl.hit("a")[0]


def test_settings_pick_provider_and_validate() -> None:
    assert Settings(_env_file=None).mail_provider == "console"
    assert Settings(_env_file=None, smtp_host="smtp.gmail.com", smtp_user="u", smtp_pass="p").mail_provider == "smtp"
    with pytest.raises(ValueError):
        Settings(_env_file=None, mail_provider="resend")
