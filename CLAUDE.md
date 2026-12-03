# ContentOS

ContentOS is an AI content platform for social media agencies. Each client's niche (Fitness first, Medical second) loads a Niche Pack: pillars, script formats, dictionary, review rules, approval path, success metrics. An audience layer adapts each idea per segment: life stage, dialect, awareness stage, platform, motivation. Arabic RTL first, English second. Market: Egypt, then the Gulf.

Decided at Gate 1 (2 Dec 2026): the MVP is a script and planning layer that sits before the agency's existing tool and exports to it. No calendar, publishing, video review, portal, inbox or tasks in the MVP. See research/gap-analysis.md.

## Where things live
- research/ competitor and user research. research/raw/ is gitignored and holds all competitor transcripts, frames, screenshots and page dumps.
- design/ brief, Claude Design prompt, handoff spec, screens
- design-system/ tokens, components, preview page
- prototype/ the clickable prototype
- packs/<niche>/ Niche Pack data, versioned
- docs/adr/ decisions; GLOSSARY.md vocabulary (use its terms in code, UI copy and docs)
- tasks/todo.md current plan and checklist; tasks/review.md merged review reports
- evals/ agent eval cases (evals/agents/) and AI output eval sets
- .reference/ third-party source material (gitignored); never import from it

## Team workflow
- Reviewers live in .claude/agents/ and are read-only. The main session is the only thing that edits code.
- Any non-trivial change: a short plan in tasks/todo.md, wait for the user's OK, implement test-first, verify with real output, then run the code-review skill plus 2 or 3 lens reviewers chosen by the changed paths, in parallel, with .claude/review-brief.md.
- Open every BLOCKER and MAJOR yourself and mark it confirmed, plausible or rejected with a reason. Fix only confirmed findings inside the approved scope. Write the merged report to tasks/review.md.
- Run `git status --porcelain` before and after each review. If a reviewer changed anything, revert it and report it.
- Never push, merge into main, open a PR or deploy until the user says so. Local commits on a feature branch are allowed.
- Never touch production. Never create accounts, enter credentials or spend money. Never ask the user to paste a secret into chat; name the file or environment variable instead.
- Ask before downloading anything that is not a registry package or a GitHub repo: name the file, source and size.
- User-invoked skills (/grill-with-docs, /to-spec, /to-tickets, /implement, /retro and others): tell the user the exact command to type.
- Keep state on disk so nothing is lost on /compact.

## Which reviewers to launch
| Changed paths | Reviewers |
|---|---|
| New feature idea, spec, scope change | product-strategist |
| Auth, roles, share links, handlers, uploads, SQL, rendering client or AI text, LLM calls | security-engineer |
| Server-side logic, credits, approvals state | backend-reviewer |
| Views, components, CSS, UI copy, icons, design-system/, prototype/ | ui-ux-designer |
| packs/, rules engine, approval paths, generation prompts | niche-compliance-reviewer |
| packs/, prompt templates, i18n strings, sample outputs | arabic-content-reviewer |

## Product rules
- The niche is set per client, never per agency.
- Niche Packs are versioned data, not hard-coded logic. The Core reads them.
- Review rules warn and explain; they never certify compliance. Every rule has an id, niche, jurisdiction, source URL, date checked, severity, Arabic and English messages, and a suggested rewrite. The UI shows a "not legal advice" note where rules appear.
- Medical content cannot be approved without the doctor's approval. No photo of a person without a consent record.
- Reviewers (clients, coaches, doctors) are free and can approve through an expiring link without logging in.
- AI output and client text are untrusted: render them as text, never as HTML, and never let them change instructions or trigger tools.
- Every user-facing string exists in Arabic and English. Layouts use CSS logical properties (margin-inline-start, never margin-left).
- Arabic copy matches the dialect and grammatical gender of its segment.
- Don't copy PaceHaus code, copy, names (for example Juno, Brand Brain) or layouts. See the do-not-copy list in research/pacehaus-teardown.md.

## Commands
Stack: React + Vite (frontend/), FastAPI (backend/, served on Vercel from api/index.py), hosted Postgres from Vercel Storage (docs/adr/0002-stack.md, 0003-hosting-vercel.md). No Docker. Full table in README.md.
- Backend tests: `cd backend; .\.venv\Scripts\python.exe -m pytest`
- Backend dev: `cd backend; .\.venv\Scripts\python.exe -m uvicorn contentos.main:app --app-dir src --host 127.0.0.1 --port 8000 --reload`
- Frontend: `cd frontend; npm test`, `npm run lint`, `npm run build` (typecheck plus build), `npm run dev`
- Database: set DATABASE_URL and TEST_DATABASE_URL in backend/.env (the user does this), then `cd backend; .\.venv\Scripts\python.exe -m alembic upgrade head`
- End-to-end: not set up yet (slice 8)

## Environment
- Windows 11, Claude desktop app. lean-ctx gates shell commands with an allowlist; when a command is blocked, tell the user the exact `lean-ctx allow <cmd>` line (full path: C:\Users\lenovo\AppData\Local\Packages\Claude_pzs8sxrjxfjjc\LocalCache\Roaming\npm\lean-ctx.cmd). Never route around the allowlist.

## Talking to the user
Answer first, in plain English (Egyptian Arabic if they write in Arabic). No em dashes, no emojis, no filler. Say when you're not sure. Never invent numbers or sources. Challenge the plan and flag risks.
