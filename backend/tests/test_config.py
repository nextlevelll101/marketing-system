from contentos.config import Settings


def test_defaults_are_safe_for_local_dev(monkeypatch):
    monkeypatch.delenv("ANTHROPIC_API_KEY", raising=False)
    monkeypatch.delenv("CONTENTOS_LLM_PROVIDER", raising=False)
    monkeypatch.delenv("DATABASE_URL", raising=False)
    s = Settings(_env_file=None)
    assert s.llm_provider == "fake"
    assert s.anthropic_api_key is None
    assert s.database_url == ""


def test_hosted_postgres_urls_get_the_psycopg_driver(monkeypatch):
    for given in ("postgres://u:p@h.example/db?sslmode=require", "postgresql://u:p@h.example/db?sslmode=require"):
        monkeypatch.setenv("DATABASE_URL", given)
        monkeypatch.setenv("TEST_DATABASE_URL", given.replace("/db?", "/db_test?"))
        s = Settings(_env_file=None)
        assert s.database_url == "postgresql+psycopg://u:p@h.example/db?sslmode=require"
        assert s.test_database_url == "postgresql+psycopg://u:p@h.example/db_test?sslmode=require"


def test_engine_without_a_database_url_says_what_to_set(monkeypatch):
    import pytest

    from contentos.db import make_engine

    monkeypatch.delenv("DATABASE_URL", raising=False)
    monkeypatch.setattr("contentos.db.get_settings", lambda: Settings(_env_file=None))
    with pytest.raises(RuntimeError, match="DATABASE_URL"):
        make_engine()


def test_env_file_is_backend_env_whatever_the_working_folder(monkeypatch, tmp_path):
    from pathlib import Path

    monkeypatch.chdir(tmp_path)
    env_file = Path(Settings.model_config["env_file"])
    assert env_file.is_absolute()
    assert env_file == Path(__file__).resolve().parents[1] / ".env"


def test_test_database_must_differ_from_the_main_one():
    import pytest

    from contentos.config import safe_test_database_url

    main = "postgresql+psycopg://u:p@host.example/app?sslmode=require"
    assert safe_test_database_url("postgresql+psycopg://u:p@host.example/app_test?sslmode=require", main).endswith("app_test?sslmode=require")
    with pytest.raises(ValueError):
        safe_test_database_url(main, main)
    with pytest.raises(ValueError):
        safe_test_database_url("postgresql+psycopg://u:p@host.example/app?sslmode=require&x=1", main)
    with pytest.raises(ValueError):
        safe_test_database_url("postgresql+psycopg://u:p@host.example/", main)
    assert safe_test_database_url(None, main) is None
    assert safe_test_database_url("postgresql+psycopg://u:p@host.example/app_test", "") is not None
    # A database whose name doesn't say "test" is refused, whatever the main URL is.
    with pytest.raises(ValueError, match="test"):
        safe_test_database_url("postgresql+psycopg://u:p@other.example/neondb", main)
    # Neon's pooled host is the same database as the direct host.
    neon = "postgresql+psycopg://u:p@ep-cool-1.eu-central-1.aws.neon.tech/app_test"
    with pytest.raises(ValueError):
        safe_test_database_url(neon.replace("ep-cool-1", "ep-cool-1-pooler"), neon)


def test_api_docs_are_off_unless_enabled(monkeypatch):
    from fastapi.testclient import TestClient

    from contentos.main import create_app

    monkeypatch.delenv("CONTENTOS_API_DOCS", raising=False)
    monkeypatch.setattr("contentos.main.get_settings", lambda: Settings(_env_file=None))
    c = TestClient(create_app())
    assert c.get("/api/docs").status_code == 404
    assert c.get("/api/openapi.json").status_code == 404
    monkeypatch.setenv("CONTENTOS_API_DOCS", "true")
    c = TestClient(create_app())
    assert c.get("/api/openapi.json").status_code == 200


def test_api_key_is_never_in_repr(monkeypatch):
    monkeypatch.setenv("ANTHROPIC_API_KEY", "test-not-a-real-key")
    s = Settings(_env_file=None)
    assert "test-not-a-real-key" not in repr(s)
    assert s.anthropic_api_key.get_secret_value() == "test-not-a-real-key"
