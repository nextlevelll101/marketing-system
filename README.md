# ContentOS

An AI content platform for social media agencies that adapts to each client's niche (Fitness first, Medical second) and audience segments. Arabic first, English second; Egypt first, then the Gulf.
Status: Stage 5 (MVP build), with Stage 4 validation running in parallel. Plan and checklist: tasks/todo.md. Research: research/. Decisions: docs/adr/ (stack: docs/adr/0002-stack.md).
Vocabulary: GLOSSARY.md. Rules for working in this repo: CLAUDE.md.
Nothing here is deployed. Competitor material lives only in research/raw/, which is not committed.

## Run it locally

You need Python 3.12, Node 22 or later, and a hosted Postgres from Vercel Storage (Neon) with separate dev and test databases (docs/adr/0003-hosting-vercel.md). No Docker. All commands run from the repo root unless a folder is named.

### First time
```powershell
cd backend; python -m venv .venv; .\.venv\Scripts\python.exe -m pip install -e ".[dev]"; copy .env.example .env
```
```powershell
cd frontend; npm install
```
`backend/.env` is yours to fill in: `DATABASE_URL` (dev database) and `TEST_DATABASE_URL` (test database). The app runs without an Anthropic key, using a fake generator that costs nothing.

### Every day
| What | Command (folder) |
|---|---|
| Migrate | `.\.venv\Scripts\python.exe -m alembic upgrade head` (backend) |
| Backend | `.\.venv\Scripts\python.exe -m uvicorn contentos.main:app --app-dir src --host 127.0.0.1 --port 8000 --reload` (backend) |
| Frontend | `npm run dev` (frontend), then open http://127.0.0.1:5173 |
| Backend tests | `.\.venv\Scripts\python.exe -m pytest` (backend). Migration tests need `TEST_DATABASE_URL` set, otherwise they are skipped with a reason |
| Frontend tests | `npm test` (frontend) |
| Lint | `npm run lint` (frontend) |
| Typecheck and build | `npm run build` (frontend) |
| Deploy | Vercel builds from GitHub. Feature branches get preview URLs; main is production and is merged only when the owner says so |
| Pack check | `python -I -B tools/check_pack.py packs/fitness/pack.json` (root) |
