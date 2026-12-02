from contentos.config import Settings


def test_defaults_are_safe_for_local_dev(monkeypatch):
    monkeypatch.delenv("ANTHROPIC_API_KEY", raising=False)
    monkeypatch.delenv("CONTENTOS_LLM_PROVIDER", raising=False)
    s = Settings(_env_file=None)
    assert s.llm_provider == "fake"
    assert s.anthropic_api_key is None
    assert s.database_url.startswith("postgresql+psycopg://")


def test_env_file_is_backend_env_whatever_the_working_folder(monkeypatch, tmp_path):
    from pathlib import Path

    monkeypatch.chdir(tmp_path)
    env_file = Path(Settings.model_config["env_file"])
    assert env_file.is_absolute()
    assert env_file == Path(__file__).resolve().parents[1] / ".env"


def test_api_key_is_never_in_repr(monkeypatch):
    monkeypatch.setenv("ANTHROPIC_API_KEY", "test-not-a-real-key")
    s = Settings(_env_file=None)
    assert "test-not-a-real-key" not in repr(s)
    assert s.anthropic_api_key.get_secret_value() == "test-not-a-real-key"
