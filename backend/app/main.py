"""FastAPI app for dakshk.tech: contact form delivery and live GitHub stats.

Run locally:   uvicorn app.main:app --reload --port 8000
On Cloud Run:  see Dockerfile (listens on $PORT).
"""

import logging
import os
import time

from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware

from app.config import Settings, get_settings
from app.errors import error_response, install_error_handlers
from app.routes import router
from app.services.github import GithubService
from app.services.mailer import Mailer, create_mailer
from app.services.rate_limit import RateLimiter

MAX_BODY_BYTES = 32 * 1024

logging.basicConfig(level=logging.INFO, format="%(levelname)s %(name)s: %(message)s")


def create_app(
    settings: Settings | None = None,
    *,
    mailer: Mailer | None = None,
    github: GithubService | None = None,
) -> FastAPI:
    s = settings or get_settings()
    app = FastAPI(
        title="dakshk.tech API",
        version="1.0.0",
        description="Contact form and GitHub stats for Daksh Khinvasara's portfolio.",
        docs_url="/docs",
        redoc_url=None,
    )
    app.state.settings = s
    app.state.mailer = mailer or create_mailer(s)
    app.state.github = github or GithubService(s.github_username, s.github_token, s.github_cache_seconds)
    app.state.contact_limiter = RateLimiter(s.rate_limit_count, s.rate_limit_window_seconds)
    app.state.started_at = time.monotonic()

    install_error_handlers(app)

    @app.middleware("http")
    async def guard(request: Request, call_next):
        length = request.headers.get("content-length")
        if length and length.isdigit() and int(length) > MAX_BODY_BYTES:
            return error_response(413, "too_large", "Request body is too large.")
        response = await call_next(request)
        response.headers.setdefault("X-Content-Type-Options", "nosniff")
        response.headers.setdefault("X-Frame-Options", "DENY")
        response.headers.setdefault("Referrer-Policy", "no-referrer")
        return response

    # Added last so it runs first (also answers CORS preflights).
    app.add_middleware(
        CORSMiddleware,
        allow_origins=s.origins,
        allow_methods=["GET", "POST", "OPTIONS"],
        allow_headers=["Content-Type"],
        max_age=86400,
    )

    @app.get("/", include_in_schema=False)
    async def root() -> dict:
        return {"ok": True, "service": "portfolio-api", "docs": "/docs", "health": "/api/health"}

    app.include_router(router)
    log = logging.getLogger("app")
    # Cloud Run sets K_SERVICE. Warn loudly when the deployed service is still on local-dev defaults.
    if s.is_production or os.environ.get("K_SERVICE"):
        if all("localhost" in o for o in s.origins):
            log.warning("ALLOWED_ORIGINS only lists localhost: browsers on your real site will get 'Disallowed CORS origin' (400).")
        if app.state.mailer.provider == "console":
            log.warning("MAIL_PROVIDER is console: contact messages are only logged, not emailed. Set the SMTP variables.")
    log.info(
        "portfolio-api ready: mail=%s origins=%s", app.state.mailer.provider, ", ".join(s.origins)
    )
    return app


app = create_app()
