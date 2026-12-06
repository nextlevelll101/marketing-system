import pytest
from fastapi.testclient import TestClient

from contentos.main import create_app


@pytest.fixture
def no_db(monkeypatch):
    monkeypatch.setenv("DATABASE_URL", "")
    yield TestClient(create_app())


def test_fitness_pack_is_served_without_a_database(no_db):
    r = no_db.get("/api/packs/fitness")
    assert r.status_code == 200
    p = r.json()
    assert p["id"] == "fitness"
    assert p["version"] == "0.1.0"
    assert len(p["pillars"]) == 4
    assert len(p["formats"]) == 6
    assert len(p["dictionary"]) > 0
    assert len(p["approval_path"]) == 3
    assert len(p["metrics"]) == 3
    assert p["notice"]["ar"] and p["notice"]["en"]


def test_pack_rules_carry_what_the_ui_needs_and_no_engine_internals(no_db):
    rules = no_db.get("/api/packs/fitness").json()["rules"]
    assert len(rules) == 8
    for rule in rules:
        assert {"id", "severity", "jurisdiction", "title", "message", "sources"} <= rule.keys()
        assert rule["sources"][0]["url"].startswith("https://")
        assert rule["sources"][0]["checked"]
        assert "tests" not in rule and "match" not in rule


@pytest.mark.parametrize("niche", ["medical", "../config", "nope", "FITNESS"])
def test_only_published_packs_are_served(no_db, niche):
    r = no_db.get(f"/api/packs/{niche}")
    assert r.status_code == 404
    assert r.headers["content-type"].startswith("application/json")


def test_niches_list_marks_fitness_live_and_medical_pilot_only(no_db):
    niches = {n["id"]: n for n in no_db.get("/api/niches").json()}
    assert niches["fitness"]["live"] is True
    assert niches["medical"]["live"] is False
    assert niches["medical"]["note"]["ar"] and niches["medical"]["note"]["en"]
    assert all(n["name"]["ar"] and n["name"]["en"] for n in niches.values())


@pytest.mark.parametrize(
    "method,path",
    [
        ("get", "/api/agency"),
        ("get", "/api/clients"),
        ("post", "/api/clients"),
        ("get", "/api/review/k7Qm2xP9"),
    ],
)
def test_data_routes_say_database_not_connected(no_db, method, path):
    r = getattr(no_db, method)(path)
    assert r.status_code == 503
    assert r.json() == {"error": "database_not_connected"}


def test_data_routes_say_not_built_when_a_database_is_set(monkeypatch):
    monkeypatch.setenv("DATABASE_URL", "postgresql://u:p@host.example/app")
    r = TestClient(create_app()).get("/api/clients")
    assert r.status_code == 501
    assert r.json() == {"error": "not_built_yet"}


def test_every_niche_lists_sub_niches_with_both_languages(no_db):
    niches = no_db.get("/api/niches").json()
    for n in niches:
        subs = n["subniches"]
        assert len(subs) >= 4, n["id"]
        assert len({s["id"] for s in subs}) == len(subs)
        for s in subs:
            for k in ("name", "who", "place", "pain", "promise", "gap"):
                assert s[k]["ar"] and s[k]["en"], (n["id"], s["id"], k)
            lo, hi = s["age"]
            assert 13 <= lo < hi <= 70, (n["id"], s["id"])
            assert hi - lo <= 15, ("too wide to be one exact person", n["id"], s["id"])
            assert s["gender"] in ("masc", "fem", "any")
            assert s["dialect"] in ("egyptian", "gulf")
            assert s["evidence"] in ("source", "estimate")
            if s["evidence"] == "source":
                assert s["sources"], (n["id"], s["id"])
            assert all(src["url"].startswith("https://") and src["title"] for src in s["sources"])


def test_sub_niches_carry_a_notice_and_check_date(no_db):
    body = no_db.get("/api/sub-niches/meta").json()
    assert body["checked"] == "2026-12-06"
    assert body["notice"]["ar"] and body["notice"]["en"]
