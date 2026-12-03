"""Runs only when a test database is set (TEST_DATABASE_URL in backend/.env or the environment).

Without it these tests are skipped with a visible reason, never passed silently.
A URL equal to DATABASE_URL is refused (see safe_test_database_url).
"""
import os

import pytest
from alembic import command
from alembic.config import Config
from sqlalchemy import create_engine, inspect, text

from contentos.config import Settings, safe_test_database_url

_s = Settings()
URL = safe_test_database_url(_s.test_database_url, _s.database_url)
pytestmark = pytest.mark.skipif(not URL, reason="TEST_DATABASE_URL not set: no test database for migration tests")


def alembic_cfg():
    here = os.path.dirname(os.path.dirname(__file__))
    cfg = Config(os.path.join(here, "alembic.ini"))
    cfg.set_main_option("script_location", os.path.join(here, "migrations"))
    cfg.attributes["database_url"] = URL
    return cfg


def test_upgrade_and_downgrade_round_trip():
    cfg = alembic_cfg()
    command.upgrade(cfg, "head")
    engine = create_engine(URL)
    with engine.connect() as c:
        assert c.execute(text("select version_num from alembic_version")).scalar() == "0001"
    command.downgrade(cfg, "base")
    assert "alembic_version" in inspect(engine).get_table_names()
    engine.dispose()
