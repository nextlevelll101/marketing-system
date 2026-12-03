# ContentOS plan and checklist

Source of truth for the plan: ContentOS master prompt (Desktop/ContentOS_master_prompt.md, received 2 Dec 2026).

## Stage 1: Research (in progress)
- [x] 7.1 Environment check, research/ and research/raw/ (gitignored), this file
- [x] 7.2 research/pacehaus-reel.md: metadata, structure, takeaways, shot list 0:00-0:58; transcript in research/raw/pacehaus-reel-transcript.md
- [ ] 7.2 Shot list 0:58-3:03 (waiting for permission to download the reel, method A)
- [x] 7.3 research/pacehaus-teardown.md: every page in Appendix F, incl. /ar (blog topic pages not read individually)
- [x] 7.4 Instagram presence section (logged-out view only)
- [x] 7.5 research/gap-analysis.md: table, thinnest MVP, pricing comparison, top 5 risks
- [ ] Gate 1: summary sent 2 Dec 2026, waiting for "approved"

## Stage 1 gate
- [x] Gate 1 approved 2 Dec 2026, with the layer-style MVP (decision 1), transcript kept in research/raw/, git init.

## Stage 2: Workspace (branch stage-2-workspace)
- [x] Skeleton, GLOSSARY.md, CLAUDE.md, review brief
- [ ] Skills and plugins (user types the commands; claude CLI is blocked by lean-ctx for me)
- [x] Six reviewer subagents
- [x] Eval run 1 on branch eval/agents (evals/agents/RESULTS.md): 6 of 6 caught
- [x] Eval run 2 with the real subagents (2 Dec 2026): 6 of 6 caught at the right lines and severity. product-strategist now merges one root cause into one finding (the run 1 fix worked). backend-reviewer and niche-compliance-reviewer again added valid extra findings in their own lens. Record in evals/agents/RESULTS.md on eval/agents at the next commit there.
- [ ] Gate 2

## Stage 3: Design
- [x] design/brief.md, two directions (design-system/directions.html), user picked A "Night shift"
- [x] Design system: tokens.css/json, components.css, preview.html (commit d09260a and f1d724b)
- [x] Prototype S1-S12 in prototype/ (f1d724b). Checked in browser: 12 routes × 2 languages, no JS errors, no overflow at 1280 and 375 px
- [x] design/handoff.md, .claude/agents/customer-usability-tester.md
- [ ] Screenshots in design/screens/ (not saved: the browser tool keeps screenshots in the session; see handoff section 8)
- [x] Design review: ui-ux-designer, customer-usability-tester, arabic-content-reviewer, product-strategist -> tasks/review.md. 4 blockers and 21 majors fixed. The blind A/B view is deferred to Stage 4
- [x] Gate 3 approved 2 Dec 2026, with the recommended answers:
  1. Keep week slots in the month plan for Stage 4 interviews; drop them if agencies keep dates in their own tool.
  2. Credit unit is "كريدت" (GLOSSARY and UI updated; directions.html left as the historical record).
  3. Coach-is-client merge stays on by default for fitness, with the explaining line.
  4. Keep the agency's warning on the S7 reviewer page; test "does it alarm clients" in 3 interviews.
  5. Verify the Meta weight-loss ads source before anyone outside sees the prototype, or label those rules "example, source pending".

## Stage 4: Validation
Branch stage-4-validation.
- [x] Fitness Niche Pack v0.1.0 in packs/fitness/ (pack.json, prompts/, CHANGELOG.md). Check it with `python -I -B tools/check_pack.py packs/fitness/pack.json`
- [x] Review: niche-compliance, arabic-content, security, code-review. All findings fixed (tasks/review.md)
- [x] Interview kit in research/interview-kit/ (discovery script, prototype tasks, log, pilot offer draft, outreach drafts)
- [x] packs/medical/OUTLINE.md, marked "needs legal review". The Oct 2026 syndicate draft is not verified
- [x] Blind test set up (3 Dec 2026): tone profile and month plan in packs/fitness/examples/, 8 pack and 8 baseline scripts, shuffled sheet at research/raw/blind-test/sheet.md (key.json next to it, not to be shown before scoring). Record in research/pilot-blind-test.md
- [ ] Blind test: the user scores the sheet; then reveal the key and fill the Results section
- [ ] Optional: rerun the baseline arm in a fresh chat that has never seen the pack
- [ ] Pack v0.2 candidates from the test: creator vs coach client type (CTAs and metrics), formats for two-coach comparison, bet with the coach, daily challenge; rules for invented quotes, unsourced study claims, vague transformation promises
- [ ] Before any rule leaves draft: read Law 181/2018, Law 151/2020 with Regulations 816/2025, and the EDA FAQs and Decree 590/2021 in full
- [ ] The user sets the pilot price and seat count in pilot-offer.md
- [ ] Gate 4: the user runs the interviews and sends notes, then research/interviews-synthesis.md and a gap-analysis update

## Stage 5: MVP build
3 Dec 2026: the user chose to build now, with Gate 4 in parallel, using React + FastAPI + Postgres, and the Gate 1 MVP scope only.
**Risk logged:** the deck's rule is no MVP before a paid pilot. Interview and blind-test results may cut or change slices below.

- [x] docs/adr/0002-stack.md (proposed)
- [x] User's OK on this plan (3 Dec 2026)
- [x] Slice 0 skeleton (commit 19f4318). Reviewed; findings fixed (tasks/review.md). Still open: Postgres. Docker is blocked by lean-ctx, and the `postgres:17` download needs the user's OK. Until then the migration test is skipped
- [x] Hosting switch (3 Dec 2026, user: "Yes, switch"): Docker dropped; Vercel plus hosted Postgres (docs/adr/0003-hosting-vercel.md), with vercel.json, api/index.py and requirements.txt
- [ ] User: create a private GitHub repo and send the URL; create the Vercel project from it; add Postgres in Vercel Storage (dev, test and production databases); put DATABASE_URL and TEST_DATABASE_URL in backend/.env and in the Vercel env vars
- [ ] Me: add the remote and push the feature branches only (never main without the user's word); check the first preview deploy
- [ ] Decide before slice 5: streaming or a background job for AI generation (Vercel function time limit)
- [ ] Slice 1 agency accounts (needs the dev and test databases)

Branch `stage-5-build`, cut from `stage-4-validation`. Each slice works end to end in the browser, is written test-first, and ends with the code-review skill plus 2 or 3 lens reviewers, with the report in tasks/review.md.

| # | Slice | Done when | Reviewers |
|---|---|---|---|
| 0 | Skeleton: frontend/, backend/, docker-compose (Postgres), migrations, the i18n catalogue with a missing-key check, design tokens wired in, the README commands | `docker compose up` starts the database, the backend health check passes, the app shell renders in ar and en, and the test suites run | code-review, ui-ux-designer |
| 1 | Agency accounts: sign-up of the first agency (local), login, logout, sessions, CSRF, roles (owner, writer) | A writer cannot see another agency's data (test); login is rate limited | security-engineer, backend-reviewer |
| 2 | Packs: load packs/<niche>/pack.json into versioned rows; the rules engine moves into backend/ with its 76 tests; a client pins a pack version | Moving a client to a new version is explicit; the old warnings stay on old scripts | niche-compliance-reviewer, backend-reviewer |
| 3 | Clients and segments: the new-client wizard (niche per client, consent record for tone samples), segments with fixed-list dimensions, the tone profile from samples | Medical is not selectable; a tone profile needs a consent record | ui-ux-designer, security-engineer, arabic-content-reviewer |
| 4 | Month plan: pillar mix from the pack, an idea bank, week slots (no calendar) | The mix matches the pack shares; ideas move between weeks | product-strategist, ui-ux-designer |
| 5 | Script studio: generate per segment (the fake provider by default, Anthropic when a key is set), editable hook, body and CTA, versions and segment variants, warnings with rewrites and the "not legal advice" note, credits counted, nothing charged when generation fails | Output that is not JSON is retried once then fails with 0 credits; AI text never renders as HTML (test) | security-engineer, niche-compliance-reviewer, arabic-content-reviewer |
| 6 | Review link: send a variant, open it without login on a phone, approve or request changes with line notes, link expiry and revoke, the approval path (team, coach, client) and approval_gate | An expired or revoked link shows nothing; no final approval while a needs-approval rule is open (test) | security-engineer, backend-reviewer, customer-usability-tester |
| 7 | Export: copy, WhatsApp text, CSV, print-to-PDF, tracking code, the "approved, not exported" count on the dashboard | The export unlocks only after the last approval | backend-reviewer, ui-ux-designer |
| 8 | End-to-end: Playwright walk of the prototype's main flow in ar and en at 1280 and 375 px | It passes locally | code-review, customer-usability-tester |

Not in the MVP (Gate 1): calendar, publishing, video review, client portal, inbox, tasks.

Needs the user:
- the GitHub, Vercel and database steps above (superseded the Docker plan);
- `lean-ctx allow` lines for any blocked commands;
- the Anthropic key in `backend/.env` only when they want real generation.

- [x] Redesign "Quiet green" (3 Dec 2026): user kit plus design/reference/DESIGN-apple.md and DESIGN-REFERENCE.md; Granite is the one action colour. ADR 0004. Check: `python -I -B tools/check_tokens.py`. Reviewed; see tasks/review.md.
- [x] awesome-design-md cloned to .reference/ (gitignored) as a pattern library; only Linear and NerdWallet patterns used.

## Open questions for the next gate
- The full reel transcript sits in research/raw/pacehaus-reel-transcript.md, not in research/pacehaus-reel.md, because hard rule 3 keeps competitor transcripts in the gitignored folder. 7.2 asked for it in the main file. Recommend keeping it in raw/.
- Folder is not a git repo yet. Recommend `git init` here (the folder is empty and dedicated to ContentOS).
- No Whisper model is downloaded for whisper.cpp; transcription of the reel audio needs one (about 1.5 GB for large-v3, or 466 MB for small).

## Status 2 Dec 2026
- User approved downloading the reel and the Whisper small model. Model saved to C:\Users\lenovo\AppData\Local\whisper-cpp\models\ggml-small.bin (488 MB).
- Reel download, audio extraction and transcription are blocked by the lean-ctx allowlist (yt-dlp, ffmpeg, whisper-cli). Waiting for the user to allow them.
- User wrote "build approved" while Stage 1 was still open. Asked whether that means skipping gates 1 to 4. If yes, log the risk here: the deck's rule is no MVP before a paid pilot.

## Environment notes
- lean-ctx shell allowlist blocks some commands (claude, nvidia-smi, inline python). The user adds them with `lean-ctx allow <cmd>`.
