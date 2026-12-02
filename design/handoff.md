# ContentOS design handoff (Stage 3)

Date: 2 Dec 2026. Direction A "Night shift". Path 3, a hand-built prototype (docs/adr/0001-design-path.md).

- Prototype: `prototype/index.html`. To serve it, run `python -m http.server 8765 --bind 127.0.0.1` from the repo root, then open `http://localhost:8765/prototype/index.html`. The "static" config in `.claude/launch.json` does the same.
- Design system: `design-system/tokens.css`, `tokens.json`, `components.css`. Live sheet: `design-system/preview.html`.
- Prototype data: `prototype/data.js`. All copy is sample data, not final UX copy.

The prototype has no backend. State is in memory, and a reload resets everything except the language choice.

## 1. Global rules

| Topic | Rule |
|---|---|
| Direction | Arabic RTL is the default (`<html lang="ar" dir="rtl">`). The language switch sets `lang` and `dir` on `<html>`, and each person's choice is stored. |
| Layout | CSS logical properties only (`margin-inline-start`, `inset-inline-start`, `inline-size`). A grep of `design-system/` and `prototype/` finds no physical left/right. |
| Icons | Directional icons carry `.icon-dir`, which mirrors them in RTL. Play, video and timeline do not mirror. |
| Bidi | Handles, URLs, codes, hashtags, timecodes and time ranges go in `<bdi>`. Script text gets its own `dir` and `lang` (English variants are `dir="ltr" lang="en"`). |
| Digits | Western 0-9 in both languages (ADR 0001). |
| Fonts | IBM Plex Sans Arabic (400/500/600/700) and Readex Pro, both bundled locally under OFL. No CDN. |
| Untrusted text | Every client, AI or data string goes through `esc()` before it reaches the DOM. Modals use `textContent`. The real build must keep this: AI output and client text are rendered as text, never as HTML. |
| Touch | Minimum target `--touch-min` 44px. |
| Rule warnings | Every place a warning appears also shows the "not legal advice" note (`.not-legal`). |

## 2. Tokens used

- Colour: `--color-navy-900` #0F1B2D (sidebar, inverse surfaces), `--color-sand-100` #F6F1E9 (page), `--color-orange-500` #F26A1B (accent, primary button; text on it is navy, never white).
- Semantic pairs (text/background): info #1F5FAD/#E6EEF8, warn #8A5A00/#FFF1D6, stop #B42318/#FDE7E4, ok #1E7B4B/#E3F4EA.
- Plus the spacing, radius, shadow, motion and type scales in `tokens.css`, and `--sidebar-width` 248px.
- `tokens.json` mirrors `tokens.css` for the build. Rule: if a value changes, change both.

## 3. Screens

Each row lists the screen, its route, the components it uses, its states and its edge cases.

| # | Screen | Route | Key components | States shown | Edge cases |
|---|---|---|---|---|---|
| S1 | Agency home | `#/home` | `.stat`, `.client-row`, `.progress`, `.badge-*`, `.banner-warn` | full, empty, loading, error (S12) | Medical client blocked on the doctor; very long client name (S12) |
| S2 | New client wizard | `#/new-client` | `.wizard-steps`, `.niche-card`, `.dims`, `.chips` | 5 steps; Back/Next | Niches not yet available are disabled and marked "Coming soon"; consent checkbox before tone learning; coach-is-client merge |
| S3 | Fitness Niche Pack | `#/pack` | `.tabs`, `table.index`, `.stepper-vertical` | 6 tabs | Pack version pinned per client; agency formats sit beside pack formats; each rule shows id, severity, jurisdiction and date checked |
| S4 | Month plan | `#/plan` | `.pillar-bar`, `.idea`, `.week` | full, empty, loading, error | Drag an idea into a week, or press Enter on it to place it in the emptiest week (keyboard path); pillar mix recalculates |
| S5 | Script Studio | `#/studio` | `.script`, `.chip[aria-pressed]`, `.rule`, `mark.flag`, `.dict-hint`, `.side-by-side`, modal | full, empty, loading, error | 3 segments × 4 dialects; "Use suggestion" clears the flag; sending with an open warning opens a confirm modal and the send is recorded |
| S6 | Approval path | `#/approval` | `.stepper`, `.thread`, audit list, link card, export card | before and after approval | Skipped client step (merged with coach); who saw which warning; link scoped to one script, expires, revocable. **Export** (copy, WhatsApp text, CSV, PDF) unlocks after the last approval and carries the tracking code |
| S7 | Reviewer by link (phone) | `#/review` | `.phone`, `.phone-sticky`, `.script-line`, `.rule` | full, decided, empty, loading, expired link | No sidebar, no login, no video (script only). Shows exactly the variant that was sent. Plain block labels. Line notes go with the decision; Request changes needs at least one note. The warning explains itself and offers "ask for the suggestion". The decision can be changed. At 480px or less the phone frame is dropped |
| S8 | Video review | `#/video` | `.video-desk`, `.timeline`, `.comment-internal` | one state, marked "Later" | Internal comments are hidden from the client |
| S9 | Client portal | `#/portal` | `.portal-head`, `.tabs` | one state, marked "Later" | Light version only |
| S10 | Month report | `#/report` | `.stat`, `table.index` | before and after "send to next month" | Every metric says how it is measured; tracking codes are wrapped in `<bdi>` |
| S11 | Settings | `#/settings` | `table.index`, `.credits` | one state | Reviewers are free (no seat); UI language is set per person |
| S12 | States | `#/states` | picker | S1/S4/S5/S7 × empty/loading/error/long text | Long Arabic, mixed Arabic/English, URL and unbroken string |

S8, S9 and S10 are outside the MVP (Gate 1 and research/gap-analysis.md). They sit in a separate "Not in the MVP" nav group, each with a note. S9 is "not planned" (skip), S8 and S10 are "later". Medical is shown as "pilot only", not live.

## 4. Breakpoints

| Width | Behaviour |
|---|---|
| ≥ 1100px | Studio has two columns (editor plus a 300px side panel). |
| 861 to 1099px | Studio becomes one column. Other grids stay. |
| ≤ 860px | The sidebar becomes a top strip that scrolls horizontally. The topbar wraps. Client rows, the segment dimensions, the side-by-side view and the video desk stack. Weeks go 2 by 2. |
| 375px (phone) | Checked for S2, S5 and S7: no horizontal overflow. S7 is designed for this width first. |

## 5. Accessibility

- A skip link leads to `#main`, and `main` takes focus after every route change.
- Toggles use `aria-pressed`, tabs use `role="tab"` with `aria-selected`, and steppers use `aria-current="step"`. The credits meter uses `role="meter"`.
- The modal has `role="dialog"` and `aria-modal`, focuses the confirm button, traps Tab, makes the page behind it `inert`, closes on Esc or a backdrop click, and returns focus to the trigger.
- Every re-render puts focus back on the control that had it. After a decision in S7, focus moves to the confirmation.
- `--color-text-3` is #5B6573 (5.3:1 on the page background). On navy, focus rings use `--color-focus-inverse`.
- Ideas in S4 can be placed from the keyboard. **Gap:** the drop targets are not announced to screen readers yet.
- Pack tabs, settings tabs and portal tabs do not yet handle arrow keys. The build needs the roving tabindex pattern.
- Warning colours are always paired with a text label, never colour alone.

## 6. Interactions that matter for validation

1. In S5, the open warning, then "Use suggestion", then sending without the modal. Also the send-with-warning path.
2. In S5, switching segment and dialect shows that the same idea adapts (gender agreement: the postpartum segment is feminine).
3. In S7 on a phone, from opening the link to an approval in under 1 minute.
4. In S2, setting up a client in under 10 minutes (this is the target; it has not been measured).
5. From S5 to export: write, send, approve on the phone, export from S6. The S1 stat "Approved, not exported yet" counts the gap. Ask in interviews where the text gets pasted next.

## 7. Open questions

1. When the coach is also the client, the client step merges into the coach step. Do agencies want that automatic, or a checkbox (as now)?
2. S7 shows the agency's warning to the coach. Is that useful, or alarming to a client approver?
3. Credit cost is shown as "about 2, at most 6". Do agencies want exact numbers before generation?
4. The dialect switch sits per script. Should the dialect be fixed per segment instead (it already is in the data) with the switch only for previews?
5. The rule sources are placeholders until they are verified in Stage 4. The Meta weight-loss ads policy URL in particular is not verified yet.

## 8. Not done in Stage 3

- Screenshots of every screen in `design/screens/` were not saved. The browser tool keeps its screenshots inside the session, not in the repo. To review, run the prototype itself, or take screenshots by hand.
- No real generation, persistence or link expiry: all of it is simulated.
