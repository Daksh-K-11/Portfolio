"""Settings, read from environment variables (and a local .env file in development)."""

from functools import lru_cache
from typing import Literal

from pydantic import Field, model_validator
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8", extra="ignore")

    # Server
    port: int = 8080  # Cloud Run injects PORT; the Dockerfile passes it to uvicorn.
    environment: str = "development"
    # Comma-separated list of sites allowed to call this API.
    allowed_origins: str = "http://localhost:8080,http://localhost:5173,http://localhost:4173"
    # Behind Cloud Run / a load balancer the client IP is the first X-Forwarded-For entry.
    trust_proxy: bool = False

    # Where contact messages go
    contact_to: str = "khinvasara.daksh@gmail.com"
    mail_from_name: str = "Daksh Khinvasara"
    mail_from: str | None = None
    mail_provider: Literal["smtp", "resend", "console"] | None = None
    send_auto_reply: bool = True

    # SMTP (e.g. Gmail with an App Password)
    smtp_host: str | None = None
    smtp_port: int = 465
    smtp_secure: bool | None = None  # SSL from the start (port 465). False = STARTTLS (port 587).
    smtp_user: str | None = None
    smtp_pass: str | None = None

    # Resend (https://resend.com)
    resend_api_key: str | None = None

    # Optional extras
    notify_webhook_url: str | None = None  # Discord or Slack incoming webhook
    message_log_file: str | None = None  # JSON lines; needs a persistent disk (not on Cloud Run)

    # Contact form abuse limits
    rate_limit_count: int = Field(5, ge=1)
    rate_limit_window_seconds: int = Field(15 * 60, ge=1)

    # GitHub stats
    github_username: str = "Daksh-K-11"
    github_token: str | None = None
    github_cache_seconds: int = 60 * 60

    @model_validator(mode="after")
    def _pick_mail_provider(self) -> "Settings":
        if self.mail_provider is None:
            if self.resend_api_key:
                self.mail_provider = "resend"
            elif self.smtp_host and self.smtp_user and self.smtp_pass:
                self.mail_provider = "smtp"
            else:
                self.mail_provider = "console"
        if self.mail_provider == "smtp" and not (self.smtp_host and self.smtp_user and self.smtp_pass):
            raise ValueError("MAIL_PROVIDER=smtp needs SMTP_HOST, SMTP_USER and SMTP_PASS")
        if self.mail_provider == "resend" and not self.resend_api_key:
            raise ValueError("MAIL_PROVIDER=resend needs RESEND_API_KEY")
        if self.smtp_secure is None:
            self.smtp_secure = self.smtp_port == 465
        return self

    @property
    def origins(self) -> list[str]:
        return [o.strip().rstrip("/") for o in self.allowed_origins.split(",") if o.strip()]

    @property
    def sender(self) -> str:
        return self.mail_from or self.smtp_user or "onboarding@resend.dev"

    @property
    def is_production(self) -> bool:
        return self.environment.lower() == "production"


@lru_cache
def get_settings() -> Settings:
    return Settings()
