# ADR 0003: Host on Vercel with a hosted Postgres; no Docker

Date: 3 Dec 2026. Status: accepted by the user ("Yes, switch"). Replaces the database and Docker parts of ADR 0002; the rest of 0002 stands.

## Context
Docker was blocked on this machine and the user asked why it was needed. They want the code on GitHub and the app on Vercel.

## Decision
1. **Code** goes in a private GitHub repo that the user creates. I push only to that remote, and never merge into main without the user's word.
2. **Hosting** is one Vercel project:
   - The frontend is a static Vite build (`frontend/dist`). All non-API paths fall back to `index.html`.
   - The backend is the same FastAPI app, served as a Python function at `api/index.py`. It handles every `/api/*` path.
3. **Database** is a hosted Postgres from Vercel Storage (Neon). It has three separate databases or branches:
   - `production`, used only by Vercel production;
   - `dev`, for the user's local runs and preview deployments;
   - `test`, for the test suite only.

   The user puts the connection strings in `backend/.env` (`DATABASE_URL`, `TEST_DATABASE_URL`) and in Vercel's environment variables. They never go in code or chat.
4. **Safety in tests:**
   - The test suite refuses a `TEST_DATABASE_URL` that has no database name, a name without "test", or the same database as `DATABASE_URL` (a Neon "-pooler" host counts as the same).
   - Migration tests are skipped with a visible reason when no test database is set.
   - `TEST_DATABASE_URL` is never set in Vercel.
5. **Previews:**
   - Turn on Vercel Deployment Protection for preview deployments. That's the user's setting.
   - The API docs (/api/docs) are off unless `CONTENTOS_API_DOCS` is set, which only happens locally.
   - A Content-Security-Policy for the frontend comes with the first screen that renders client or AI text.
6. **Docker** is dropped: docker-compose.yml and the init script are deleted.

## Consequences
- Running the database tests needs internet and the test database string.
- **Function time limit:** a Vercel function has a maximum time per request, which depends on the plan. Slice 5 (AI generation) must stream or run as a background job. This must be decided before slice 5.
- **Plan terms:** Vercel's Hobby plan is for non-commercial use. A paid pilot likely needs a paid plan, and that is the user's decision and cost. Check Vercel's current terms; they were not verified here.
- **Deploys:** every push to main deploys to production. Work stays on feature branches, which get preview URLs only.
- **Not yet tested:** I can't test the Vercel build here, because there is no account or CLI. The first preview deploy is the real test.
