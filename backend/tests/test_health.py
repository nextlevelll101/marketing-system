from fastapi.testclient import TestClient

from contentos.main import create_app


def client():
    return TestClient(create_app())


def test_health_reports_ok_without_a_database():
    r = client().get("/api/health")
    assert r.status_code == 200
    assert r.json() == {"status": "ok"}


def test_unknown_api_route_is_json_404():
    r = client().get("/api/nope")
    assert r.status_code == 404
    assert r.headers["content-type"].startswith("application/json")


def test_security_headers_on_every_response():
    r = client().get("/api/health")
    assert r.headers["x-content-type-options"] == "nosniff"
    assert r.headers["referrer-policy"] == "no-referrer"
    assert r.headers["x-frame-options"] == "DENY"
    assert "default-src 'none'" in r.headers["content-security-policy"]
