# Review reports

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
