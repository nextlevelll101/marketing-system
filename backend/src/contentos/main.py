from fastapi import FastAPI, Request
from fastapi.responses import JSONResponse
from starlette.exceptions import HTTPException as StarletteHTTPException

from contentos.config import get_settings
from contentos.packs import load_pack, niches_with_sub_niches, sub_niches_meta

# The API serves JSON only, so the strictest policy fits: nothing may load from it.
SECURITY_HEADERS = {
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "no-referrer",
    "X-Frame-Options": "DENY",
    "Content-Security-Policy": "default-src 'none'; frame-ancestors 'none'",
    "Cache-Control": "no-store",
}


def create_app() -> FastAPI:
    docs = get_settings().api_docs
    app = FastAPI(
        title="ContentOS API",
        version="0.1.0",
        docs_url="/api/docs" if docs else None,
        openapi_url="/api/openapi.json" if docs else None,
        redoc_url=None,
    )

    @app.middleware("http")
    async def security_headers(request: Request, call_next):
        response = await call_next(request)
        for k, v in SECURITY_HEADERS.items():
            response.headers.setdefault(k, v)
        return response

    @app.exception_handler(StarletteHTTPException)
    async def http_error(_: Request, exc: StarletteHTTPException):
        return JSONResponse({"error": exc.detail}, status_code=exc.status_code)

    @app.get("/api/health")
    def health():
        return {"status": "ok"}

    @app.get("/api/niches")
    def niches():
        return niches_with_sub_niches()

    @app.get("/api/sub-niches/meta")
    def sub_niches():
        return sub_niches_meta()

    @app.get("/api/packs/{niche}")
    def pack(niche: str):
        view = load_pack(niche)
        if view is None:
            raise StarletteHTTPException(404, "pack_not_found")
        return view

    def needs_database() -> None:
        """Client, plan, script and review data live in Postgres only; there is no sample data here."""
        if not get_settings().database_url:
            raise StarletteHTTPException(503, "database_not_connected")
        raise StarletteHTTPException(501, "not_built_yet")

    for path, methods in (
        ("/api/agency", ["GET"]),
        ("/api/clients", ["GET", "POST"]),
        ("/api/review/{token}", ["GET"]),
    ):
        app.add_api_route(path, needs_database, methods=methods, include_in_schema=False)

    return app


app = create_app()
