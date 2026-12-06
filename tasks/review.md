# Review reports

## Sub-niches per niche, 6 Dec 2026

Scope:
- packs/sub-niches.json: 33 sub-niches, each one exact person;
- /api/niches and /api/sub-niches/meta;
- the picker in wizard step 1, with the prefill of step 2;
- the prototype mirror (generated prototype/sub-niches.js, checked by check_parity);
- the sticky sidebar and the card redesign the user asked for during the work.

Reviewers: ui-ux-designer, niche-compliance-reviewer and arabic-content-reviewer, plus my own diff pass. Reviewers changed no files (git status compared before and after).

Confirmed and fixed:
- MAJOR (own pass): changing the sub-niche after going back left the old prefilled segment in place, and "General" did not clear it. Now tracked with `prefilledFrom`, and covered by a test.
- MAJOR (ui): about six full cards made step 1 very long on phones. The problem, opening and sources now sit in `<details>`, and each card shows only who and the positioning line.
- MAJOR (ui): the prototype's "not live" alert sat above the list, far from Next. Moved next to the buttons, as in React. `.wiz-alert` was added to prototype.css.
- MAJOR (compliance and Arabic): over-40 promised "من غير إصابات", in Arabic only. Rewritten as gradual training, after a check-up, and the two languages now match.
- MAJOR (compliance): hair-transplant leaned on before-and-after photos. Removed. Every medical sub-niche now carries `legal_review` and shows a "محتاج مراجعة قانونية" badge.
- MAJOR (compliance): hybrid-coaching, maternity and chronic-care claimed sources that do not cover the claim. All three now read "مالقيناش مصدر".
- MAJOR (compliance and Arabic): expert-courses promised a course sold in 90 days. Now a content plan only, with no source.
- MAJOR (Arabic): the prefilled segment used an Arabic comma in English. Now `sub.sep` per language.
- Minors fixed:
  - kids-coding, red-sea and pilates lines rephrased without outcome promises;
  - women-only claim limited to the Gulf;
  - the notice now says the lines are not checked against rules or the law;
  - "مشكلته" became "المشكلة";
  - 11 Arabic wording fixes;
  - the whole card is clickable with a focus ring;
  - source link targets are at least 24 px, with a hidden "opens in a new tab";
  - each radio is described by its tags, who and positioning line;
  - niches that are not live yet have dashed cards;
  - the "General" option is now a small light chip.
- User feedback during the work: "تقدير مننا" was unclear, so the badge is now "مالقيناش مصدر".

Not fixed (minor), with reasons:
- No announcement when the sub-niche group appears. The group follows the cards directly. Revisit with the slice 3 accessibility pass.
- The meta notice has no loading placeholder. It is one line, and the badges still say "مالقيناش مصدر" without it.
- The pilates `.md` URL and the handmade tag-page URL are what the search returned. Replacing them needs the real article pages, which I have not read, so I did not guess.

## Goal and reference-accounts steps, 3 Dec 2026

Scope: wizard steps 3 (goal for the whole strategy) and 6 (three lists of reference accounts), the prototype copy of both, and page classes copied from prototype.css. Reviewers: ui-ux-designer, arabic-content-reviewer, security-engineer. git status unchanged by reviewers.

| Severity | Where | Finding | Verdict | Action |
|---|---|---|---|---|
| MAJOR | index.css | .client-row copied without its 860 px rule | Confirmed | Rule added |
| MINOR | clients/references.ts | Raw typed string stored; credentials and IP hosts passed | Confirmed | Store u.href; reject user:pass and IP literals (tests). Server must repeat the checks before any fetch (slice 3) |
| MINOR | prototype/app.js | Sample links not escaped | Confirmed | esc() |
| MINOR | ClientInputs.tsx | Error stayed while typing; no invalid border | Confirmed | Cleared on change; stop-colour border |
| MINOR | index.css | Focus ring fallback; :has() support | Confirmed / accepted | Fallback removed; :has() kept (current browsers) |
| MINOR | NewClient.tsx | Done steps shown by colour only; inline px | Confirmed | Hidden "done" label; token class |
| MINOR | messages.ts, prototype | "موجود قبل كده", "الحد الأقصى", audience note missing in prototype | Confirmed | Copy fixed; note added |

Checks: 396 frontend tests, lint, build, check_parity, check_tokens; browser walk of both steps in the real system and the prototype.

## Prototype port and tone word counts, 3 Dec 2026

Scope: the real system takes the prototype's MVP screens (real data only), the prototype demo banner, /api/niches and /api/packs/{niche}, and the wizard step 4 word and phrase counts. Branch `stage-5-build`, uncommitted. Reviewers: code-review (low), ui-ux-designer, arabic-content-reviewer, security-engineer. git status was the same before and after; no reviewer changed files.

| Severity | Where | Finding | Verdict | Action |
|---|---|---|---|---|
| MAJOR | pages/ToneCount.tsx | Removing a word dropped keyboard focus | Confirmed | Focus moves to the next chip or the heading; a polite status says what was removed (test) |
| MAJOR | pages/Pack.tsx | Tabs had no roving tabindex or arrow keys | Confirmed | One tab stop; arrow keys follow reading direction, Home and End (test) |
| MAJOR | tone/countTone.ts | Stop words missed يا، ليا، أي، بقى، خالص and others | Confirmed | Added 30 words (test) |
| MINOR | tone/countTone.ts | والجيم and الجيم counted apart | Confirmed | Only و before the article is folded, so وجبة and وزن stay (test) |
| MINOR | tone/countTone.ts | Shadda removed from the shown word | Confirmed | Kept in the shown form, removed in the key (test) |
| MINOR | messages.ts | روابط and اللينكات on one step; "10" in the title when fewer show; "بشكل طبيعي"; English "repeated twice"; "كابشنز 10" | Confirmed | Copy fixed in the system and prototype |
| MINOR | pages/Pack.tsx | Source href not scheme-checked; all links named "Source" | Confirmed | safeHttpsUrl; aria-label with the rule id |
| MINOR | ui.tsx, Review.tsx | Skeleton not announced; no h1 while loading | Confirmed | role=status with hidden text; hidden h1 |
| MINOR | main.py | Placeholder routes have no auth | Plausible later | Auth and scoping land with the real handlers (slice 1 and 6) |
| MINOR | vercel.json | No CSP on the SPA and /prototype | Plausible | Deferred to slice 1 with the login work |
| MINOR | inline px spacing, wizard error focus | Token drift; error not focused | Confirmed | Deferred; tone card uses a token |

Checks after fixes: 308 frontend tests, lint clean, build, backend pytest, check_parity (8 screens), check_tokens.

## Stage 3 design review, 2 Dec 2026

Scope: design-system/ and prototype/ on branch `stage-3-design` (commit f1d724b plus the uncommitted handoff).

Reviewers: ui-ux-designer, customer-usability-tester (run as general-purpose following its agent file, because the new agent type was not loaded yet), arabic-content-reviewer and product-strategist. `git status --porcelain` was the same before and after: no reviewer changed a file.

Every verdict was request-changes. Each BLOCKER and MAJOR below was opened and checked by the main session. Statuses: **fixed** (confirmed and fixed), **confirmed, deferred** (real but outside Stage 3, or a choice for the user) and **rejected**. When reviewers found the same thing, it is merged into one row.

### Blockers

| # | Finding (reviewers) | Check | Status |
|---|---|---|---|
| B1 | Export never appears. The MVP's handoff to the agency's tool is invisible (product, usability) | Confirmed: export is only a meta line in wizard step 3 | **Fixed.** S6 has an export card (copy, WhatsApp text, CSV, PDF) with a tracking code. It unlocks after the last approval. S1 has an "Approved, not exported yet" stat |
| B2 | Script text can't be edited in Studio (usability) | Confirmed: plain `<p>` | **Fixed.** Hook, body and CTA are editable (`contenteditable`, role textbox). Edits are saved per variant, re-check the warning and flow through to S7 and the export |
| B3 | Re-render destroys focus and drops typed text (ui-ux) | Confirmed: `render()` replaces `#root` | **Fixed.** Focus is restored by data key after each render. After a decision, focus goes to the confirmation. The textarea gets focus when it opens, and line notes are kept in state |
| B4 | The rewrite suggestion's bidi breaks when the UI language and the dialect differ (arabic) | Confirmed: the label sat inside the dialect's `dir` | **Fixed.** Label in UI direction, quote in `<bdi dir>` |

### Majors

| # | Finding | Check | Status |
|---|---|---|---|
| M1 | S7 shows a video block, though video review is Later (product, usability) | Confirmed | **Fixed.** Removed. S7 is script only |
| M2 | S7 always shows beginners/Egyptian, whatever was sent (usability) | Confirmed | **Fixed.** Send records the variant. S6, S7 and the export show it, and the send modal names it |
| M3 | Line note is lost, and Request changes goes out empty (usability) | Confirmed | **Fixed.** Notes are stored and sent with the decision. Request changes needs at least one note. The confirmation lists the notes |
| M4 | Warning on S7 doesn't explain itself or offer a choice (usability, product) | Confirmed | **Fixed.** Shows the reason, the suggestion, "Options: approve as it is, or ask for the suggestion" and a button that adds that note |
| M5 | Reviewer addressed as "كـكوتش", masculine, with jargon labels (usability, arabic) | Confirmed | **Fixed.** Neutral wording ("بعتت سكريبت للمراجعة", "طلب تعديل", "موافقة", "تغيير القرار"), plain labels ("أول جملة (الهوك)", "الكلام", "آخر جملة: المطلوب من المتابع"), role stated as a step |
| M6 | No "what happens next" after approval (usability) | Confirmed | **Fixed.** Says the agency exports and starts filming |
| M7 | Consent checkbox ticked by default (usability) | Confirmed | **Fixed.** Unticked. Without it there is no tone preview and a line says it can be added later |
| M8 | Step 5 ignores the niche: a medical client would merge the doctor step (usability) | Confirmed for medical | **Fixed** with M9: medical can't be picked. The fitness merge stays on by default (the pack's approval path, per product's recommendation), with a line that says what it skips |
| M9 | Medical marked live although it is out of the MVP (product) | Confirmed: gap-analysis.md:41 | **Fixed.** "Pilot only", not selectable. The S1 banner now uses a fitness consent case |
| M10 | S8/S9 sit with the MVP screens; S9 is "skip", not "later"; S10 is not marked (product) | Confirmed: gap-analysis.md:25, :29 | **Fixed.** Separate nav group "Not in the MVP". S9 "not planned", S8 and S10 "later" with notes |
| M11 | Modal: no focus trap, no inert background, no focus restore (ui-ux) | Confirmed | **Fixed.** Trap, `inert`, restore, close on backdrop click |
| M12 | `--color-text-3` 4.46:1 on bg and 3.45:1 on navy; focus ring 2.71:1 on navy (ui-ux) | Confirmed by measurement | **Fixed.** text-3 #5B6573 (5.26:1 on bg, 4.85:1 on surface-2). New `--color-text-inverse-2` for sidebar tags (9.6:1). New `--color-focus-inverse` on navy surfaces. tokens.json updated too |
| M13 | S7 decision bar not really sticky; the phone frame wastes width on a real phone (ui-ux) | Confirmed: `.phone` overflow hidden | **Fixed.** At 480px or less the frame is dropped. Checked at 375px: both buttons visible |
| M14 | "Comment on this line" tap target about 20px (ui-ux) | Confirmed | **Fixed.** `min-block-size: var(--touch-min)` |
| M15 | `contenteditable` focus has no visible outline (ui-ux) | Confirmed | **Fixed.** 2px focus outline |
| M16 | Arabic counts don't agree with the noun ("4 فكرة", "2 تنبيه", "1 warnings") (arabic) | Confirmed | **Fixed.** Plural helper (1, 2, 3 to 10, 11 and up) on S1 rows, badges and the S7 note count |
| M17 | "نسخة" means both version and variant (arabic, usability) | Confirmed | **Fixed.** Version = "إصدار" (history "الإصدارات"); variant = "نسخة الشريحة" (GLOSSARY). Button: "اكتب نسخة تانية للشريحة دي" |
| M18 | "مسار الموافقة" vs GLOSSARY "مسار الموافقات" (arabic) | Confirmed | **Fixed** |
| M19 | Awareness labels in masculine singular for plural segments (arabic) | Confirmed | **Fixed.** "لسه بيكتشفوا / بيقارنوا / جاهزين يشتروا" |
| M20 | "2 رصيد" treats a balance as a countable unit; the cost line is unclear (arabic) | The cost line was unclear: confirmed. The unit: GLOSSARY defines "رصيد الذكاء الاصطناعي" as the unit | **Partly fixed.** Cost line rewritten ("لو التوليد وقف، مش هنخصم حاجة"). The unit word is kept per GLOSSARY. **Open question for the user:** keep "رصيد" or switch to "كريدت" in GLOSSARY |
| M21 | English-only rule source and aria-labels in the Arabic UI (arabic, ui-ux minor) | Confirmed | **Fixed.** Source is `{ar, en}`; aria-labels go through `T()` |
| M22 | Nothing tests "pack script beats a plain prompt" (product) | Confirmed: it is the core hypothesis | **Confirmed, deferred to Stage 4.** The blind test is a Stage 4 deliverable; build a blind A/B view there with real outputs, not mock text |

### Minors

| Finding | Status |
|---|---|
| Inert controls (platform chips, copy, revoke, new segment) (usability) | **Fixed.** Chips toggle, copy shows a toast, the rest say "prototype only" |
| Tabs on S8, S9, S11 inert; no arrow keys on tabs (ui-ux) | Deferred to the build (roving tabindex in handoff section 5) |
| Raw colours and inline spacing in components and app.js (ui-ux) | Partly fixed (`.nav-section` uses a token). The rest is deferred to the build |
| Sidebar on mobile is a sideways-scrolling strip (ui-ux) | Deferred. The agency app is desktop-first; the phone flow (S7) has no sidebar |
| Week slots look like a calendar (product) | Deferred. A **user decision** at Gate 3 |
| Pack content hard-coded in app.js (product) | Deferred to the build. The build reads packs/ data (CLAUDE.md product rule) |
| Idea cards don't open a script; Enter on a placed idea returns it to the bank (usability) | Deferred |
| Rewrite keyed by dialect only, not gender (arabic) | Deferred to pack design (Stage 4): rewrites are keyed by segment gender. No feminine variant carries the flag today |
| "وخدي نفسك كويس" is too literal; "يوم الرجل" is ambiguous (arabic) | **Fixed** ("واتنفسي براحة مع كل مرة", "يوم الرجلين") |

### Verification after fixes
- `node --check prototype/app.js` passes.
- Browser: all 12 routes in both languages, with no JS errors and no horizontal overflow at desktop width.
- The flow was walked end to end: edit the hook, send the postpartum variant, review it on S7 with the same text, Request changes without a note (blocked, focus moves to the note), with a note (the confirmation lists it), approve, then export on S6.
- Modal: Tab is trapped, the page behind it is inert, and Esc returns focus to "Send for review".
- S7 at 375px: no frame, both decision buttons visible.

## Stage 4 pack review, 3 Dec 2026

Scope: commit 0685c60 on `stage-4-validation`, covering packs/fitness/, packs/medical/OUTLINE.md, tools/check_pack.py and research/interview-kit/.

Reviewers: niche-compliance-reviewer, arabic-content-reviewer, security-engineer, and the code-review skill (low effort, on the validator). `git status --porcelain` was the same before and after the reviews, apart from `tools/__pycache__/`, which my own probe script created (now ignored). All four verdicts were request-changes.

Each BLOCKER and MAJOR was checked. Every claim that a rule missed a phrasing was run through the real matcher; all 22 sample misses were confirmed.

| # | Finding (reviewer) | Status |
|---|---|---|
| B1 | Consent rule fires only on text keywords; no consent gate (compliance) | **Fixed.** A person media tag fires the rule on its own. A named record clears it. `approval_gate` blocks final approval while any needs-approval rule is open. The validator tests media and records |
| B2 | Numeric promise misses "في الأسبوع", the shadda, "ظرف/بعد", فقد/نحف, number words, "just", Arabic-Indic digits in English, "ك" (compliance) | **Fixed.** Arabic is normalised before matching, and the number words, prepositions, verbs and units were added. All 10 misses are now tests |
| B3 | Supplement rule misses weight-loss claims and slimming tea, pills and capsules (compliance) | **Fixed**, with 4 new tests |
| M1 | Disease rule misses "ينزل/يظبط/يخفض/lowers/fixes" (compliance) | **Fixed**, with 4 new tests and 2 pass tests against false positives |
| M2 | Guarantee rule misses ضمان/نضمن/money-back/"100% هت" (compliance) | **Fixed** |
| M3 | Before-and-after misses "قبل/بعد", "vs", تحول (compliance) | **Fixed** |
| M4 | Meta 18+ trigger misses hyphens, تنشيف and weight gain (compliance) | **Fixed** |
| M5 | Supplement message states EDA approval as fact from a search summary (compliance) | **Fixed.** Now reads "may need approval or notice (our reading)". The minors message was softened in the same way (minor) |
| M6 | Rules have no `niche` field (compliance) | **Fixed.** The field is added and the validator requires it |
| M7 | Instruction-type rewrites change gender with the segment (arabic) | **Fixed.** Rewrites for 002, 003 and 006 are gender-neutral. Rule 007 follows the viewer's gender correctly |
| M8 | The prompt always feeds the masculine Arabic example (arabic) | **Fixed.** The prompt says to convert gender and dialect, and uses the English example for English segments |
| M9 | "جولات" means rounds, not sets (arabic) | **Fixed.** Now "سِتات" |
| M10 | Arabic inside an LTR URL; "متصدّر" is ambiguous (arabic) | **Fixed** |
| M11 | "قولي" reads as feminine; "وجربه التمرين الجاي" is a literal copy (arabic) | **Fixed** |
| M12 | Client data can close the delimiter (security) | **Fixed.** Random fence per request, `<` and `>` stripped, single-pass fill |
| M13 | Untrusted client name sits in the system text (security) | **Fixed.** System and user messages are split, and every untrusted value is in the fenced user block |
| Minors | Second-order injection through the tone profile; output schema; ReDoS in the English time pattern; validator crashing on bad input; baseline delimiting; empty match block (code-review); Arabic say-words, format `{n}`, outreach gender slots and wording; minors and body-shaming patterns | **Fixed** |

Verification: `python -I -B tools/check_pack.py packs/fitness/pack.json` reports OK with 8 rules and 76 rule tests. I planted three errors in a copy (a wrong niche, a promise put in a pass test, a missing consent record) and the validator reported all three.

## Stage 5 slice 0 review, 3 Dec 2026

Scope: the staged skeleton on `stage-5-build` (backend/, frontend/, docker-compose.yml, and the mobile rule in design-system/components.css).

Reviewers:
- the code-review skill (low effort);
- ui-ux-designer.

`git status --porcelain` was the same before and after: no reviewer changed a file. Verdicts: code-review had 1 finding; ui-ux-designer approved with 6 minors.

| # | Finding (reviewer) | Check | Status |
|---|---|---|---|
| 1 | `env_file=".env"` resolves against the working folder. From the repo root, backend/.env is ignored, and the provider and database fall back to defaults silently (code-review, important) | Confirmed: the launch config starts uvicorn from the root | **Fixed.** The path now resolves from config.py, with a test that changes folder |
| 2 | The "still being built" pages have no h1 (ui-ux, minor) | Confirmed | **Fixed.** h1 with the section name, then h2 |
| 3 | `.empty h1` has no spacing (ui-ux, minor) | Confirmed | **Fixed.** Not-found uses page-header; `.empty h2` styled |
| 4 | No per-page title, and focus doesn't move on route change (ui-ux, minor) | Confirmed | **Fixed.** Title "page · ContentOS" in the active language; main is focused after in-app navigation (test) |
| 5 | Focus ring around the whole main after the skip link (ui-ux, minor) | Confirmed | **Fixed.** `#main:focus { outline: none }` |
| 6 | Vertical active bar on the horizontal phone nav (ui-ux, minor, pre-existing) | Confirmed in the browser | **Fixed.** Bottom bar at 860px and below |
| 7 | Latin "ContentOS" inside the Arabic title is not isolated (ui-ux, minor) | It renders correctly mid-sentence | **Rejected for now.** Revisit if the word moves to the edge of a sentence |

Verification:
- Backend: 6 passed, and 1 migration test skipped (no Postgres yet).
- Frontend: 43 tests pass; lint and build are clean.
- Browser: ar and en at desktop and 375px, with no overflow; the frontend reaches the backend through the proxy.

## Hosting switch review (Vercel and hosted Postgres), 3 Dec 2026

Reviewers:
- the code-review skill (low effort): no findings;
- security-engineer: approved with 5 minors.

`git status --porcelain` was the same before and after the reviews.

| # | Finding | Check | Status |
|---|---|---|---|
| 1 | The test-database guard misses Neon's "-pooler" host for the same database | Confirmed | **Fixed.** The host is normalised before comparing (test) |
| 2 | Only one file is guarded; a dev database put in TEST_DATABASE_URL by mistake would be wiped | Confirmed | **Fixed.** The test database name must contain "test" (test). The ADR says TEST_DATABASE_URL is never set in Vercel |
| 3 | `.vercelignore` matches only `backend/.env` | Confirmed | **Fixed.** Now `backend/.env*` |
| 4 | API docs are public on preview URLs | Confirmed | **Fixed.** Off unless CONTENTOS_API_DOCS is set (test). The ADR asks the user to turn on Deployment Protection |
| 5 | No CSP or HSTS on frontend routes | Confirmed, nothing to exploit yet | **Deferred** to the first screen that renders client or AI text (ADR 0003) |

The reviewer's scan of all commits found no secrets. The only credential-like string is the local placeholder `contentos:contentos` from the old Docker setup, which is now gone from .env.example and config.py.
**Before the first push:** check research/interview-kit/ and research/pilot-blind-test.md for real names. The reviewer did not read them in full.

## Review: design system "Quiet green" (3 Dec 2026)
Reviewers: code-review skill (low), ui-ux-designer. git status matched before and after; no reviewer edits.

| Sev | Finding | Status |
|---|---|---|
| MAJOR | Mobile current-page marker used Granite on Charcoal (about 2.2:1, below 3:1) | Confirmed, fixed: uses accent-on-dark (Celadon) |
| MAJOR | Frosted top bar had no opaque fallback without backdrop-filter | Confirmed, fixed: opaque base, blur inside @supports |
| MINOR | Raw #FFFFFF and #000 in .btn-approve and .video | Fixed with tokens |
| MINOR | Press transition only on .btn | Fixed for chip, tab, language switch |
| MINOR | Swatch labels in preview.html without bdi | Fixed |
| MINOR | ADR 0004 understated Celadon uses and the check claim | Fixed |
| - | code-review: no findings | - |
