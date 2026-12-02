# ADR 0002: Stack for the MVP build

Date: 3 Dec 2026. Status: proposed, waiting for the user's OK on the build plan.

## Context
On 3 Dec 2026 the user asked for a real web system with a frontend and a backend, not a prototype and not a mobile app. They chose to start Stage 5 now, with Gate 4 (interviews and blind-test scores) running in parallel, and to build only the MVP decided at Gate 1: a script and planning layer that exports to the agency's existing tool.

Constraints:
- Arabic RTL first, English second.
- Niche Packs are versioned data that the Core reads.
- The rules engine already exists in Python (tools/check_pack.py, 76 rule tests).
- AI output and client text are untrusted.
- Reviewers approve through an expiring link, without logging in.
- Everything runs locally until the user says otherwise. Nothing is deployed and no accounts are created.

## Decision
1. **Frontend:** React with TypeScript, built with Vite, and React Router.
   - It reuses design-system/tokens.css and components.css as they are.
   - i18n uses a typed message catalogue with `ar` and `en` for every key, and a check fails the build when a key is missing.
   - Layout uses CSS logical properties only (ADR 0001).
   - AI and client text are rendered as React text nodes. `dangerouslySetInnerHTML` is banned by a lint rule.
2. **Backend:** Python 3.12 with FastAPI, Pydantic v2, SQLAlchemy 2 and Alembic migrations.
   - The rules engine moves from tools/check_pack.py into the backend package, keeping its tests.
   - tools/check_pack.py then imports from there, so there is one matcher.
3. **Database:** PostgreSQL 17 in Docker for development. The tests use a throwaway Postgres too, not SQLite, so JSON columns and constraints behave the same everywhere.
4. **Auth:**
   - Agency users log in with an email and password: argon2id hashes, and server-side sessions in an httpOnly, SameSite=Lax cookie with CSRF protection. There is no third-party identity provider in the MVP.
   - Reviewer links are random 32-byte tokens. Only a hash is stored. Each link is scoped to one script version and expires after 7 days by default.
5. **LLM:**
   - Calls sit behind one provider interface. The real provider is the Anthropic API (default model `claude-sonnet-5-5`, set in config).
   - Its key comes from the `ANTHROPIC_API_KEY` environment variable in `backend/.env`, which the user fills in themself. The file is gitignored.
   - A fake provider returns fixed JSON, so the app and the tests run with no key and no cost.
   - Prompts follow packs/fitness/prompts/script.md: system and user messages are split, with a random fence, length caps, and exact-key JSON output that is validated.
6. **Export:** copy as text, a WhatsApp-ready text, CSV and a print-friendly PDF page (the browser's print). There are no integrations with other tools in the MVP.
7. **Repo layout:** `frontend/`, `backend/` and `docker-compose.yml` (Postgres only), with one README section of commands that is then copied into CLAUDE.md "Commands".
8. **Tests:**
   - The backend uses pytest.
   - The frontend uses Vitest and Testing Library.
   - End-to-end tests use Playwright, run against the local servers only.

## Alternatives considered
- **Next.js with Postgres:** one language, but the tested Python rules engine would have to be ported, and the user asked for a clearly separate backend.
- **React with Node/Express:** the same porting cost, for no gain here.
- **SQLite:** simpler to install, but its JSON and constraint behaviour differs from Postgres in production.

## Consequences
- Two languages, TypeScript and Python. The JSON shapes are kept in step by generating TypeScript types from FastAPI's OpenAPI schema.
- **Docker:** Postgres needs the `postgres:17` image from Docker Hub, which needs the user's OK before the download.
- **lean-ctx:** Node, npm and Docker may need `lean-ctx allow` entries; each blocked command is reported to the user.
- **Cost:** real generation costs money per call. Credits in the app are counted from day one, and the fake provider is the default until the user adds a key.
