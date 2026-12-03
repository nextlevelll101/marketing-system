"""Read-only access to published Niche Packs (packs/<niche>/pack.json).

Only ids in PUBLISHED are served, so a request path can never reach another file.
The rules engine's internals (match patterns and tests) stay on the server.
"""
import json
from functools import lru_cache
from pathlib import Path

PACKS_DIR = Path(__file__).resolve().parents[3] / "packs"
PUBLISHED = ("fitness",)
RULE_FIELDS = ("id", "niche", "severity", "jurisdiction", "title", "message", "rewrite", "sources")

NICHES = [
    {"id": "fitness", "name": {"ar": "فيتنس", "en": "Fitness"}, "live": True},
    {
        "id": "medical",
        "name": {"ar": "دكاترة وعيادات", "en": "Doctors and clinics"},
        "live": False,
        "note": {"ar": "بايلوت بس: القواعد محتاجة مراجعة قانونية", "en": "Pilot only: rules need legal review"},
    },
    {"id": "restaurants", "name": {"ar": "مطاعم وكافيهات", "en": "Restaurants and cafes"}, "live": False},
    {"id": "realestate", "name": {"ar": "عقارات", "en": "Real estate"}, "live": False},
    {"id": "ecommerce", "name": {"ar": "تجارة إلكترونية", "en": "E-commerce"}, "live": False},
    {"id": "education", "name": {"ar": "تعليم وكورسات", "en": "Education and courses"}, "live": False},
]


@lru_cache(maxsize=len(PUBLISHED))
def load_pack(niche: str) -> dict | None:
    if niche not in PUBLISHED:
        return None
    raw = json.loads((PACKS_DIR / niche / "pack.json").read_text(encoding="utf-8"))
    view = {
        k: raw[k]
        for k in ("id", "version", "status", "updated", "name", "markets", "notice", "pillars", "formats",
                  "dictionary", "approval_path", "approval_gate", "metrics")
        if k in raw
    }
    view["rules"] = [{k: r[k] for k in RULE_FIELDS if k in r} for r in raw["rules"]]
    return view
