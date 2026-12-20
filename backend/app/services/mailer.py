"""Email delivery: SMTP (e.g. Gmail), Resend, or a console mailer for local dev and tests."""

import asyncio
import logging
import smtplib
import ssl
from dataclasses import dataclass, field
from email.message import EmailMessage
from email.utils import formataddr, make_msgid
from typing import Protocol

import httpx

from app.config import Settings

log = logging.getLogger("app.mail")


@dataclass
class Mail:
    to: str
    subject: str
    html: str
    text: str
    reply_to: str | None = None


class Mailer(Protocol):
    provider: str

    async def send(self, mail: Mail) -> None: ...


@dataclass
class ConsoleMailer:
    """Logs instead of sending. Keeps an outbox so tests can inspect what would have been sent."""

    quiet: bool = False
    provider: str = "console"
    outbox: list[Mail] = field(default_factory=list)

    async def send(self, mail: Mail) -> None:
        self.outbox.append(mail)
        if not self.quiet:
            log.info("[mail:console] to=%s reply_to=%s subject=%s\n%s", mail.to, mail.reply_to, mail.subject, mail.text)


class SmtpMailer:
    provider = "smtp"

    def __init__(self, s: Settings) -> None:
        self.s = s

    def _build(self, mail: Mail) -> EmailMessage:
        msg = EmailMessage()
        msg["From"] = formataddr((self.s.mail_from_name, self.s.sender))
        msg["To"] = mail.to
        msg["Subject"] = mail.subject
        msg["Message-ID"] = make_msgid(domain=self.s.sender.split("@")[-1])
        if mail.reply_to:
            msg["Reply-To"] = mail.reply_to
        msg.set_content(mail.text)
        msg.add_alternative(mail.html, subtype="html")
        return msg

    def _send_sync(self, mail: Mail) -> None:
        msg = self._build(mail)
        ctx = ssl.create_default_context()
        if self.s.smtp_secure:
            with smtplib.SMTP_SSL(self.s.smtp_host, self.s.smtp_port, context=ctx, timeout=20) as smtp:
                smtp.login(self.s.smtp_user, self.s.smtp_pass)  # type: ignore[arg-type]
                smtp.send_message(msg)
        else:
            with smtplib.SMTP(self.s.smtp_host, self.s.smtp_port, timeout=20) as smtp:  # type: ignore[arg-type]
                smtp.starttls(context=ctx)
                smtp.login(self.s.smtp_user, self.s.smtp_pass)  # type: ignore[arg-type]
                smtp.send_message(msg)

    async def send(self, mail: Mail) -> None:
        # smtplib is blocking; run it off the event loop.
        await asyncio.to_thread(self._send_sync, mail)


class ResendMailer:
    provider = "resend"

    def __init__(self, s: Settings) -> None:
        self.s = s

    async def send(self, mail: Mail) -> None:
        payload = {
            "from": f"{self.s.mail_from_name} <{self.s.sender}>",
            "to": [mail.to],
            "subject": mail.subject,
            "html": mail.html,
            "text": mail.text,
        }
        if mail.reply_to:
            payload["reply_to"] = mail.reply_to
        async with httpx.AsyncClient(timeout=15) as client:
            res = await client.post(
                "https://api.resend.com/emails",
                json=payload,
                headers={"Authorization": f"Bearer {self.s.resend_api_key}"},
            )
        if res.status_code >= 400:
            raise RuntimeError(f"Resend responded {res.status_code}: {res.text[:300]}")


def create_mailer(s: Settings) -> Mailer:
    if s.mail_provider == "smtp":
        return SmtpMailer(s)
    if s.mail_provider == "resend":
        return ResendMailer(s)
    return ConsoleMailer()
