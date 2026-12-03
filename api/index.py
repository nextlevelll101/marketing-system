"""Vercel Python function: serves the FastAPI app for every /api/* path (see vercel.json)."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "backend" / "src"))

from contentos.main import app  # noqa: E402

__all__ = ["app"]
