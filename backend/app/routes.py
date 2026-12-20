"""API routes: /api/health, /api/contact, /api/github."""

import asyncio
import logging
import time
from datetime import UTC, datetime

from fastapi import APIRouter, Request, Response

from app.errors import ApiError
from app.schemas import ContactIn, ContactOut, GithubOut, HealthOut
from app.services.extras import log_message, notify_webhook
from app.services.mailer import Mail
from app.services.templates import auto_reply_email, owner_email

log = logging.getLogger("app.routes")
router = APIRouter(prefix="/api")

# Bots fill forms instantly or complete the hidden field. Humans need a few seconds.
MIN_HUMAN_MS = 3000


def client_ip(request: Request) -> str:
    if request.app.state.settings.trust_proxy:
        fwd = request.headers.get("x-forwarded-for")
        if fwd:
            return fwd.split(",")[0].strip()
    return request.client.host if request.client else "unknown"


@router.get("/health", response_model=HealthOut, tags=["meta"])
async def health(request: Request) -> HealthOut:
    state = request.app.state
    return HealthOut(uptimeSeconds=int(time.monotonic() - state.started_at), mailProvider=state.mailer.provider)


@router.post("/contact", response_model=ContactOut, status_code=201, tags=["contact"])
async def contact(body: ContactIn, request: Request, response: Response) -> ContactOut:
    state = request.app.state
    s = state.settings
    ip = client_ip(request)

    allowed, retry_after = state.contact_limiter.hit(ip)
    if not allowed:
        raise ApiError(
            429,
            "rate_limited",
            "Too many messages from your network. Please try again in a few minutes.",
            retryAfterSeconds=retry_after,
        )

    # Pretend success to bots so they don't learn to adapt.
    if body.company or (body.elapsedMs is not None and body.elapsedMs < MIN_HUMAN_MS):
        log.info("[contact] dropped likely spam from %s", ip)
        response.status_code = 200
        return ContactOut()

    received_at = datetime.now(UTC).isoformat()
    subject, html, text = owner_email(body.name, body.email, body.subject, body.message, received_at)
    try:
        await state.mailer.send(Mail(to=s.contact_to, subject=subject, html=html, text=text, reply_to=body.email))
    except Exception as exc:  # noqa: BLE001
        log.error("[contact] delivery failed: %s", exc)
        raise ApiError(502, "delivery_failed", "Your message couldn't be delivered right now. Please email me directly.") from exc

    # Best effort: none of these may fail the request.
    extras = [
        notify_webhook(
            s.notify_webhook_url,
            f"📬 New portfolio message from **{body.name}** ({body.email})\n**{body.subject}**\n{body.message}",
        ),
        log_message(
            s.message_log_file,
            {"receivedAt": received_at, "name": body.name, "email": body.email, "subject": body.subject, "message": body.message, "ip": ip},
        ),
    ]
    if s.send_auto_reply:
        r_subject, r_html, r_text = auto_reply_email(body.name, body.subject, body.message, s.mail_from_name)
        extras.append(state.mailer.send(Mail(to=body.email, subject=r_subject, html=r_html, text=r_text)))
    for result in await asyncio.gather(*extras, return_exceptions=True):
        if isinstance(result, Exception):
            log.warning("[contact] follow-up step failed: %s", result)

    log.info("[contact] delivered message from %s", body.email)
    return ContactOut(message="Thanks! Your message is on its way.")


@router.get("/github", response_model=GithubOut, tags=["github"])
async def github(request: Request, response: Response) -> GithubOut:
    try:
        data, stale = await request.app.state.github.get_summary()
    except Exception as exc:  # noqa: BLE001
        log.warning("[github] %s", exc)
        raise ApiError(503, "github_unavailable", "GitHub stats are temporarily unavailable.") from exc
    response.headers["Cache-Control"] = "public, max-age=600, stale-while-revalidate=3600"
    return GithubOut(stale=stale, data=data)
