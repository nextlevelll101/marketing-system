from collections.abc import Iterator

from sqlalchemy import MetaData, create_engine
from sqlalchemy.orm import DeclarativeBase, Session, sessionmaker

from contentos.config import get_settings

# Stable constraint names, so Alembic migrations stay reviewable.
NAMING = {
    "ix": "ix_%(column_0_label)s",
    "uq": "uq_%(table_name)s_%(column_0_name)s",
    "ck": "ck_%(table_name)s_%(constraint_name)s",
    "fk": "fk_%(table_name)s_%(column_0_name)s_%(referred_table_name)s",
    "pk": "pk_%(table_name)s",
}


class Base(DeclarativeBase):
    metadata = MetaData(naming_convention=NAMING)


def make_engine(url: str | None = None):
    url = url or get_settings().database_url
    if not url:
        raise RuntimeError("DATABASE_URL is not set. Put the hosted Postgres connection string in backend/.env.")
    return create_engine(url, pool_pre_ping=True)


_engine = None
_Session: sessionmaker[Session] | None = None


def get_session() -> Iterator[Session]:
    """FastAPI dependency: one session per request, rolled back on error."""
    global _engine, _Session
    if _Session is None:
        _engine = make_engine()
        _Session = sessionmaker(_engine, expire_on_commit=False)
    with _Session() as session:
        try:
            yield session
            session.commit()
        except Exception:
            session.rollback()
            raise
