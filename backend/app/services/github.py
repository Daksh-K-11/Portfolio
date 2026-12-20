"""Public GitHub stats, cached in memory so visitors never hit GitHub's rate limit.

If GitHub is down, the last good copy keeps being served (marked stale).
"""

import asyncio
import time
from collections import Counter
from datetime import UTC, datetime

import httpx

from app.schemas import GithubSummary


class GithubService:
    def __init__(
        self,
        username: str,
        token: str | None = None,
        ttl_seconds: float = 3600,
        transport: httpx.AsyncBaseTransport | None = None,
    ) -> None:
        self.username, self.token, self.ttl, self.transport = username, token, ttl_seconds, transport
        self._cache: tuple[GithubSummary, float] | None = None
        self._lock = asyncio.Lock()

    async def get_summary(self) -> tuple[GithubSummary, bool]:
        """Returns (summary, stale)."""
        if self._cache and self._cache[1] > time.monotonic():
            return self._cache[0], False
        async with self._lock:  # one fetch at a time; others wait and reuse it
            if self._cache and self._cache[1] > time.monotonic():
                return self._cache[0], False
            try:
                data = await self._load()
            except Exception:
                if self._cache:
                    return self._cache[0], True
                raise
            self._cache = (data, time.monotonic() + self.ttl)
            return data, False

    async def _load(self) -> GithubSummary:
        headers = {"Accept": "application/vnd.github+json", "User-Agent": "portfolio-api"}
        if self.token:
            headers["Authorization"] = f"Bearer {self.token}"
        async with httpx.AsyncClient(
            base_url="https://api.github.com", headers=headers, timeout=10, transport=self.transport
        ) as client:
            user_res, repos_res = await asyncio.gather(
                client.get(f"/users/{self.username}"),
                client.get(f"/users/{self.username}/repos", params={"per_page": 100, "sort": "pushed"}),
            )
        for r in (user_res, repos_res):
            if r.status_code >= 400:
                raise RuntimeError(f"GitHub {r.request.url.path} responded {r.status_code}")
        user, repos = user_res.json(), repos_res.json()

        own = [
            r
            for r in repos
            if not r.get("fork") and not r.get("archived") and r["name"].lower() != self.username.lower()
        ]
        langs = Counter(r["language"] for r in own if r.get("language"))
        return GithubSummary(
            username=user["login"],
            profileUrl=user["html_url"],
            avatarUrl=user["avatar_url"],
            publicRepos=user["public_repos"],
            followers=user["followers"],
            totalStars=sum(r.get("stargazers_count", 0) for r in own),
            memberSince=user["created_at"],
            languages=[{"name": n, "repos": c} for n, c in langs.most_common(8)],
            recentRepos=[
                {
                    "name": r["name"],
                    "description": r.get("description"),
                    "url": r["html_url"],
                    "homepage": r.get("homepage") or None,
                    "language": r.get("language"),
                    "stars": r.get("stargazers_count", 0),
                    "pushedAt": r["pushed_at"],
                }
                for r in own[:6]
            ],
            fetchedAt=datetime.now(UTC).isoformat(),
        )
