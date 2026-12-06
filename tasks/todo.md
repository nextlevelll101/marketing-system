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
- [x] GitHub repo (public by the user's choice, 3 Dec 2026): https://github.com/nextlevelll101/marketing-system; all feature branches pushed, default branch stage-5-build
- [ ] User: create the Vercel project from it; add Postgres in Vercel Storage (dev, test and production databases); put DATABASE_URL and TEST_DATABASE_URL in backend/.env and in the Vercel env vars
- [x] Me: remote added, feature branches pushed (3 Dec 2026). Vercel project import started; waiting on the user's email verification code
- [ ] Decide before slice 5: streaming or a background job for AI generation (Vercel function time limit)

### Plan (proposed 3 Dec 2026, waiting for the user's OK): real system takes the prototype's screens
User: "Change the real system to the prototype and make sure the prototype is the same as the real system and put fake data in the prototype while the real data keep it in the system."

What changes:
1. **UI port (slice 0.5).** Every MVP screen in prototype/app.js becomes a React route in frontend/: Home (S1), Clients and the new-client wizard (S2), Pack view, Month plan (S4), Script Studio (S5), Approval path and export (S6), Review by link (S7, /r/:token), Settings. Same markup classes from design-system/components.css, the same Arabic and English copy (moved into messages.ts), and every state (loading, empty, error, long Arabic).
2. **Data rule.** The prototype keeps its fake data (prototype/data.js) and gets a visible "Demo, sample data" banner. The real system never imports data.js: each screen reads from the API through frontend/src/api/client.ts. A test fails if anything under frontend/src imports from prototype/.
3. **Until the database exists** the API answers 503 "database not connected" for client, plan and script routes, and each screen shows an empty state that says so. The only real data shown before then is the Fitness pack (pillars, formats, rules), served read-only from packs/fitness/pack.json by a new GET /api/packs/fitness.
4. **Parity check.** tools/check_parity.py lists the prototype's routes and the React routes and fails if a screen exists in one and not the other. Both keep loading the same tokens.css and components.css.
5. **Prototype online.** Vercel also serves the prototype at /prototype so people can click the full flow with fake data.

Order after that is unchanged: slice 1 (accounts and login) comes before any real client data, because the site is public. Slices 2 to 7 then fill each ported screen with real data.

Tests first: route render tests in ar and en, the no-prototype-import test, the pack endpoint test, the 503 test, and the parity check. Reviewers: code-review skill, ui-ux-designer, arabic-content-reviewer, security-engineer (new public endpoint).
Status: approved ("Yes, go ahead"), built, browser-checked in ar (9 routes, no overflow). Reviews and commit pending.

### Plan (proposed 3 Dec 2026, waiting for the user's OK): coach's top words and phrases in the tone step
User: "انا عايزك هنا تكتب اكتر عشر كلمات و اكتر جمل بيقولها عشان تستخدمهم في كتابة الاسكربتات" (in the tone step).
1. **Real system (wizard step 4).** When consent is ticked and captions are pasted, count them in the browser, no AI and no credits: the 10 most used words (Arabic normalised: alef forms, taa marbuta, tashkeel and tatweel removed; a short Egyptian stop-word list; numbers and links dropped) and the 5 most repeated phrases (2 to 4 words, said at least twice). Shown as "أكتر 10 كلمات بيقولها" and "جمل بيكررها", each with its count. Links are not fetched (no scraping, no Instagram login); the screen says only pasted text is counted.
2. **Saved with the client.** The tone payload sends topWords and topPhrases; the agency can remove any word before saving. Script Studio (slice 5) puts them in the generation prompt as "use these naturally, do not force them".
3. **Prototype.** The tone preview card gets the same two lists with sample words from data.js, under the demo banner.
4. **Without consent** nothing is counted or shown.
Tests first: the counter (normalisation, stop words, ties, empty text, English mixed in, links ignored) and the wizard showing both lists only after consent. Reviewers: code-review, arabic-content-reviewer, ui-ux-designer.

Status: approved ("أيوه، نفّذ"), built test-first, browser-checked in the real system (ar, 1280 and 375 px) and the prototype. Reviews running.

### Plan (proposed 3 Dec 2026, waiting for the user's OK and the account list): pillar shares from competitor accounts
User: "انا عايز النسب دي تبقا بناء علي حسابات لمنافسين انا هديهملك تدرسهم و تحلل محتواهم و علي أساس كدا تطلعلي النتايج دي" (the Fitness pack's suggested pillar shares: 35, 25, 20, 20, which today are my estimate, not data).
1. **Input from the user.** 5 to 10 competitor coach accounts (links), the platform for each, and which one is closest to the client.
2. **Collect, public pages only.** No login to Instagram or any account. Instagram hides most posts without a login, so for Instagram the user either sends screenshots or exports of the last 30 posts, or I read only what the public page shows. TikTok and YouTube public pages are read in the built-in browser. Raw captions, numbers and screenshots go to research/raw/competitors/ (gitignored); nothing of theirs is copied into the product.
3. **Classify.** Each post gets one pillar (technique, journey, myths, interviews, or "other"), its format, hook type, and its views, likes and comments where shown. A pillar that shows up often in "other" becomes a proposal for a new pillar, not an automatic one.
4. **Two numbers per pillar.** What competitors post (share of posts) and what works (share of engagement per post, compared with the account's own median so a big account doesn't dominate). The suggested share is the second one, rounded to 5, with no pillar under 10.
5. **Write it down.** research/competitor-content.md: accounts, dates, method, per-account table, limits. packs/fitness/pack.json gets the new shares, a `shares_basis` (accounts counted, posts counted, date checked) and version 0.2.0. The pack screen shows "based on N accounts, M posts, checked <date>" in both languages, in the real system and the prototype.
Limits to say out loud: engagement is not inquiries or sales; 30 posts per account is a small sample; the classification is my judgement and the user should spot-check 10 posts.
Reviewers: product-strategist, niche-compliance-reviewer, arabic-content-reviewer.

### Plan (proposed 3 Dec 2026, waiting for the user's OK): three kinds of reference accounts per client
User: "عايزك تقسم و تحط حسابات المنافسين اللي هتاخدم طريقة كلامهم ... و تعمل مكان تاني لحسابات اللي شغالين في نفس المجال بس مش منافسين ... عشان ناخد منهم طريقتهم في كتابة الاسكربت و الهوكات و تكنيك الmarketing ... بس مش هناخد طريقتهم في الكلام ... و ندمج كل ده عشان نعمل اسكربت قوي"
Per client, three separate lists, each with a different job:
1. **The client's own account** (with consent): voice. Their words, phrases, sentence length, how they address the follower. Strongest weight.
2. **Local competitors** (same niche, same market and dialect): voice too, plus the shared audience vocabulary and the pillar shares (the plan above). Weaker than the client's own voice; never copied word for word.
3. **Inspiration accounts** (foreign accounts in the same niche, or Egyptian accounts in other niches): structure only. Hook types, script shape (hook, problem, proof, CTA), length, pacing, marketing techniques (open loops, objection handling, social proof, offer framing). Their words and tone are never used.
The script generator then merges them: structure and hook from list 3, the client's voice from list 1 (topped up from list 2), the pillar and rules from the pack, and the segment's dialect and gender. Every script shows which reference it leaned on ("hook pattern: question + number, from inspiration"). Nothing from list 3 reaches the text as wording.
Where it lives: a "Reference accounts" step in the new-client wizard and a tab on the client, three sections with an explanation for each. Analysis of lists 2 and 3 is research I run now on public pages (results to research/, raw to research/raw/), and later an in-app job.
**Approved 3 Dec 2026** ("بالظبط"), with an addition: "كل ده لازم يكون متماشي مع الtarget audience اللي هيتبعتلك و كمان الهدف اللي العميل شغال عليه طول الاستراتيجية بتاعته في الوقت الحالي".
So every client also gets a **current goal** (one of: inquiries and leads, selling a program or offer, follower growth, trust and awareness, a launch; plus a free-text detail, the period, and an optional target number). The merge uses the goal to pick the CTA, hook types and which pillars lead the month, and uses the segments (audience) for dialect, gender, awareness stage and motivation. A reference pattern that does not fit the goal or the segment is dropped, and the script says why it was chosen.
Build now (no account data needed): two new wizard steps, "الهدف" and "الحسابات المرجعية" (three lists, links only, up to 10 each, https and the platform read from the link), saved with the client; same steps in the prototype with sample data. Analysis of the accounts waits for the user's lists.
Ethics and limits: public content only, no logins; no copying of scripts, captions or names into outputs (a test checks generated text against stored reference captions for long matching runs); copyrighted text is summarised into patterns, not stored in the product.

### Plan (proposed 6 Dec 2026, waiting for the user's OK): every niche changes everything
User: "Each of these specializations, you should alter all of the strategy, content, everything related to this type of audience."
Today only Fitness has a pack, and some fitness logic sits in code (the motivations list, the goal list, `/packs/fitness` hard-coded in the wizard, nav and Pack screen).
1. **Code becomes niche-agnostic.** Everything that differs by niche moves into the pack: pillars and shares, script formats, hook and CTA types, goals, audience dimensions (life stages, motivations, objections), default platforms, the dictionary, review rules, approval path, success metrics, and what to take from competitor and inspiration accounts. The wizard loads the chosen niche's pack at step 1 and every later step, the Pack screen (`/packs/:niche`), the plan and the studio read from it. A test fails if a screen names a niche in code.
2. **Draft packs for four niches:** restaurants and cafes, real estate, e-commerce, education and courses. Each gets strategy and content parts written for Egyptian audiences. Review rules only where I can cite a source I have read (Consumer Protection Law 181/2018 and Data Protection Law 151/2020 apply to all; plus each sector's own rules and Meta/TikTok policies). Each pack ships as "draft", not selectable for real clients until the user reviews it and turns it on.
3. **Medical stays pilot-only.** packs/medical/OUTLINE.md says no rules without an Egyptian lawyer; that gate stands. Its strategy and content parts can be drafted, its rules cannot.
4. **Prototype:** sample data per niche, so switching niche in the demo shows a different strategy.
Risks: Gate 1 chose Fitness first, so this widens scope (product-strategist review); rules for new sectors need research time and the user's review; packs without rules must say so on screen.
Reviewers: product-strategist, niche-compliance-reviewer, arabic-content-reviewer, ui-ux-designer.

### Sub-niches inside each niche (asked and built 6 Dec 2026)
User: "add a niche inside each of these specializations ... based on your research ... pick all of the type of niche that haven't been applied yet, and show all of this to me after choosing any of these specializations." They then asked for each one to be an exact audience, not vague, and for the prototype to match the system with sample data.
- [x] Research is in research/sub-niches.md. There are 33 sub-niches, each one exact person, with evidence marked "has a source" or "our estimate". The data is in packs/sub-niches.json.
- [x] Backend: `/api/niches` carries `subniches`, and `/api/sub-niches/meta` carries the notice and check date. Tests check both languages, an age range of 15 years or less, and https sources.
- [x] Wizard step 1: every niche card can be picked so its sub-niches can be viewed, but only a live niche lets you go on. Picking a sub-niche is optional. Picking one fills the first segment on step 2, and the POST includes `subniche`.
- [x] Prototype: the same picker, fed from the generated prototype/sub-niches.js. check_parity fails on drift, and the deploy copies the file. The sample segments are now exact people too.
- [x] Reviews: ui-ux-designer, niche-compliance-reviewer, arabic-content-reviewer and my own pass; all majors fixed (tasks/review.md). The user then asked for a card redesign and a fixed sidebar; both done.
- Next: platform logos from Simple Icons (user sent the repo, 6 Dec).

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
