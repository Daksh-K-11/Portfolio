"""Best-effort side effects of a contact message. None of these may fail the request."""

import asyncio
import json
import logging
import re
from pathlib import Path

import httpx

log = logging.getLogger("app.extras")
_DISCORD = re.compile(r"discord(app)?\.com/api/webhooks")


async def notify_webhook(url: str | None, text: str) -> None:
    """Ping a Discord or Slack incoming webhook (instant phone notification)."""
    if not url:
        return
    body = {"content": text[:1900]} if _DISCORD.search(url) else {"text": text}
    try:
        async with httpx.AsyncClient(timeout=8) as client:
            await client.post(url, json=body)
    except Exception as exc:  # noqa: BLE001
        log.warning("[notify] webhook failed: %s", exc)


def _append(path: Path, line: str) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    with path.open("a", encoding="utf-8") as f:
        f.write(line + "\n")


async def log_message(file: str | None, entry: dict) -> None:
    """Append the message as one JSON line. Only useful with a persistent disk."""
    if not file:
        return
    try:
        await asyncio.to_thread(_append, Path(file), json.dumps(entry, ensure_ascii=False))
    except Exception as exc:  # noqa: BLE001
        log.warning("[log] could not write message log: %s", exc)
