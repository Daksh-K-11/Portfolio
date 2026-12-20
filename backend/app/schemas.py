"""Request/response models. Error messages are shown verbatim next to the form fields."""

import re

from email_validator import EmailNotValidError, validate_email
from pydantic import BaseModel, ConfigDict, field_validator
from pydantic_core import PydanticCustomError

_NEWLINE = re.compile(r"[\r\n]")


def _fail(message: str) -> PydanticCustomError:
    return PydanticCustomError("invalid", message)


def _text(value: object) -> str:
    if value is None or (isinstance(value, str) and not value.strip()):
        raise _fail("This field is required")
    if not isinstance(value, str):
        raise _fail("Must be text")
    return value.strip()


def _one_line(value: object, *, min_len: int, max_len: int, short_msg: str) -> str:
    text = _text(value)
    if _NEWLINE.search(text):
        raise _fail("Must be a single line")
    if len(text) > max_len:
        raise _fail(f"Keep this under {max_len} characters")
    if len(text) < min_len:
        raise _fail(short_msg)
    return text


class ContactIn(BaseModel):
    model_config = ConfigDict(extra="ignore")

    name: str
    email: str
    subject: str
    message: str
    # Spam traps: a hidden field humans never fill, and how long the form was open (ms).
    company: str | None = None
    elapsedMs: float | None = None  # noqa: N815 - matches the frontend's JSON key

    @field_validator("name", mode="before")
    @classmethod
    def _name(cls, v: object) -> str:
        return _one_line(v, min_len=2, max_len=100, short_msg="Please enter your name")

    @field_validator("subject", mode="before")
    @classmethod
    def _subject(cls, v: object) -> str:
        return _one_line(v, min_len=2, max_len=150, short_msg="Please add a subject")

    @field_validator("email", mode="before")
    @classmethod
    def _email(cls, v: object) -> str:
        text = _text(v).lower()
        if len(text) > 254 or _NEWLINE.search(text):
            raise _fail("Please enter a valid email address")
        try:
            return validate_email(text, check_deliverability=False).normalized
        except EmailNotValidError:
            raise _fail("Please enter a valid email address") from None

    @field_validator("message", mode="before")
    @classmethod
    def _message(cls, v: object) -> str:
        text = _text(v)
        if len(text) < 10:
            raise _fail("Your message is a little short; tell me a bit more")
        if len(text) > 5000:
            raise _fail("Keep your message under 5000 characters")
        return text

    @field_validator("elapsedMs", mode="before")
    @classmethod
    def _elapsed(cls, v: object) -> float | None:
        try:
            return None if v in (None, "") else float(v)  # type: ignore[arg-type]
        except (TypeError, ValueError):
            return None


class ContactOut(BaseModel):
    ok: bool = True
    message: str | None = None


class Repo(BaseModel):
    name: str
    description: str | None
    url: str
    homepage: str | None
    language: str | None
    stars: int
    pushedAt: str  # noqa: N815


class Language(BaseModel):
    name: str
    repos: int


class GithubSummary(BaseModel):
    username: str
    profileUrl: str  # noqa: N815
    avatarUrl: str  # noqa: N815
    publicRepos: int  # noqa: N815
    followers: int
    totalStars: int  # noqa: N815
    memberSince: str  # noqa: N815
    languages: list[Language]
    recentRepos: list[Repo]  # noqa: N815
    fetchedAt: str  # noqa: N815


class GithubOut(BaseModel):
    ok: bool = True
    stale: bool
    data: GithubSummary


class HealthOut(BaseModel):
    ok: bool = True
    uptimeSeconds: int  # noqa: N815
    mailProvider: str  # noqa: N815
