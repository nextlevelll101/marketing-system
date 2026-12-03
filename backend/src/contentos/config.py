from pathlib import Path
from typing import Literal

from pydantic import Field, SecretStr, field_validator
from pydantic_settings import BaseSettings, SettingsConfigDict

BACKEND_ENV = Path(__file__).resolve().parents[2] / ".env"


class Settings(BaseSettings):
    """Read from the environment and backend/.env (gitignored).

    The Anthropic key is set by the account owner in backend/.env, never in code
    or chat. Without it the fake provider is used and nothing is charged.
    """

    # backend/.env, resolved from this file so the working folder doesn't matter.
    model_config = SettingsConfigDict(env_file=BACKEND_ENV, env_file_encoding="utf-8", extra="ignore")

    # Hosted Postgres (Vercel Storage / Neon). Empty until the owner sets it in backend/.env.
    database_url: str = Field(default="", validation_alias="DATABASE_URL")
    test_database_url: str | None = Field(default=None, validation_alias="TEST_DATABASE_URL")
    llm_provider: Literal["fake", "anthropic"] = Field(default="fake", validation_alias="CONTENTOS_LLM_PROVIDER")
    llm_model: str = Field(default="claude-sonnet-5-5", validation_alias="CONTENTOS_LLM_MODEL")
    anthropic_api_key: SecretStr | None = Field(default=None, validation_alias="ANTHROPIC_API_KEY")
    frontend_origin: str = Field(default="http://127.0.0.1:5173", validation_alias="CONTENTOS_FRONTEND_ORIGIN")
    # Swagger at /api/docs: on only where set (local .env), never on Vercel.
    api_docs: bool = Field(default=False, validation_alias="CONTENTOS_API_DOCS")

    @field_validator("database_url", "test_database_url")
    @classmethod
    def _psycopg_driver(cls, v: str | None) -> str | None:
        """Hosts hand out postgres:// or postgresql:// URLs; SQLAlchemy needs the psycopg driver named."""
        if not v:
            return v
        for prefix in ("postgres://", "postgresql://"):
            if v.startswith(prefix):
                return "postgresql+psycopg://" + v[len(prefix):]
        return v


def safe_test_database_url(test_url: str | None, main_url: str) -> str | None:
    """Return the test database URL, or None when unset.

    Raises ValueError when it names no database or points at the same database
    as DATABASE_URL, so the test suite can never write to real data.
    """
    if not test_url:
        return None
    from sqlalchemy.engine import make_url

    t = make_url(test_url)
    if not t.database:
        raise ValueError("TEST_DATABASE_URL names no database")
    if "test" not in t.database.lower():
        raise ValueError("TEST_DATABASE_URL must name a database with 'test' in its name, for example contentos_test")

    def same_db(u):
        # Neon serves one database on a direct host and a "-pooler" host.
        host = (u.host or "").lower().replace("-pooler.", ".")
        return host, u.port, u.database

    m = make_url(main_url) if main_url else None
    if m is not None and same_db(t) == same_db(m):
        raise ValueError("TEST_DATABASE_URL points at the same database as DATABASE_URL")
    return test_url


def get_settings() -> Settings:
    return Settings()
