from pathlib import Path
from typing import Literal

from pydantic import Field, SecretStr
from pydantic_settings import BaseSettings, SettingsConfigDict

BACKEND_ENV = Path(__file__).resolve().parents[2] / ".env"


class Settings(BaseSettings):
    """Read from the environment and backend/.env (gitignored).

    The Anthropic key is set by the account owner in backend/.env, never in code
    or chat. Without it the fake provider is used and nothing is charged.
    """

    # backend/.env, resolved from this file so the working folder doesn't matter.
    model_config = SettingsConfigDict(env_file=BACKEND_ENV, env_file_encoding="utf-8", extra="ignore")

    database_url: str = Field(
        default="postgresql+psycopg://contentos:contentos@127.0.0.1:5433/contentos",
        validation_alias="DATABASE_URL",
    )
    llm_provider: Literal["fake", "anthropic"] = Field(default="fake", validation_alias="CONTENTOS_LLM_PROVIDER")
    llm_model: str = Field(default="claude-sonnet-5-5", validation_alias="CONTENTOS_LLM_MODEL")
    anthropic_api_key: SecretStr | None = Field(default=None, validation_alias="ANTHROPIC_API_KEY")
    frontend_origin: str = Field(default="http://127.0.0.1:5173", validation_alias="CONTENTOS_FRONTEND_ORIGIN")


def get_settings() -> Settings:
    return Settings()
