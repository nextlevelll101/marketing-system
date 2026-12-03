"""The Vercel Python function at api/index.py must serve the same app."""
import importlib.util
from pathlib import Path

from fastapi.testclient import TestClient

ENTRY = Path(__file__).resolve().parents[2] / "api" / "index.py"


def load_entry():
    spec = importlib.util.spec_from_file_location("vercel_entry", ENTRY)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def test_entry_serves_health():
    r = TestClient(load_entry().app).get("/api/health")
    assert r.status_code == 200
    assert r.json() == {"status": "ok"}


def test_root_requirements_pin_the_backend_runtime_deps():
    import tomllib

    root = Path(__file__).resolve().parents[2]
    deps = tomllib.loads((root / "backend" / "pyproject.toml").read_text(encoding="utf-8"))["project"]["dependencies"]
    reqs = [ln.strip() for ln in (root / "requirements.txt").read_text(encoding="utf-8").splitlines() if ln.strip() and not ln.startswith("#")]
    assert sorted(reqs) == sorted(deps)
