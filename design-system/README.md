# ContentOS design system: Quiet green

Open preview.html in a browser (no server needed). Use the switch at the top to see every component in Arabic (RTL) and English (LTR). Decisions and sources: docs/adr/0004-design-system-quiet-green.md.

## Files
- tokens.css: CSS variables (color, type, space, radius, elevation, motion, layout). tokens.json mirrors them for tools; keep both in step.
- components.css: all components, logical CSS properties only.
- preview.html: every component in both languages, plus long and mixed-direction text.
- directions.html: the two brand directions shown at the first pick (kept for history; superseded by ADR 0004).
- fonts/: IBM Plex Sans Arabic with its OFL 1.1 license; Readex Pro is kept only for directions.html.
- Check: `python -I -B tools/check_tokens.py` finds undefined tokens and checks 39 WCAG AA colour pairs.

## Rules
- Arabic is the default; set `<html lang="ar" dir="rtl">`. English flips to `lang="en" dir="ltr"`. One stylesheet for both.
- Logical properties only: margin-inline-start, padding-inline, inset-inline, text-align: start, border-inline-start. No left or right.
- One action colour: Granite (--color-accent). Primary buttons, links, current tab, progress. Nothing decorative uses it.
- Celadon (--color-accent-on-dark) only on Charcoal or Pine. It is 1.25:1 on white, so never text or a fill on light surfaces.
- Jungle Teal is not used for text (4.35:1 on white).
- Flat: hairlines and tinted washes (.panel-wash) separate things. Shadows only on floating layers (modal, toast, popover).
- Pill buttons, press state scales to 0.97 (off with reduced motion). Sticky top bar in charcoal, the same as the sidebar (changed 4 Dec 2026 at the user's request; the frosted bar is gone). The language switch lives in Settings, and on the no-login review page.
- Weights 400, 600, 700. No 500.
- Never letter-space Arabic; it breaks joining. Latin tracking and line height apply only under `html:lang(en)`.
- Stats put the label above the figure. Tables and figures use fixed-width Western digits.
- Add `.icon-dir` to arrows, chevrons, back and send icons so they mirror in RTL. Play, check, clock and the video timeline never mirror.
- Wrap names, @handles, hashtags, URLs and numbers in `<bdi>` or `dir="auto"`.
- Rule severity colors: info (blue), warn (amber), needs-approval (red). Every place that shows rules also shows the "not legal advice" line.
- Touch targets at least 44 px for primary actions (--touch-min).

## Components
Page (app shell, sidebar, topbar, page header), Card, Wash panel, Section, Button, Badge, Banner, Toast, Modal, Popover, Tabs, Index table with filters, Empty state, Skeleton, Comment thread, Timestamped video comment (timecode, timeline pins), Approval stepper, Script block editor (hook, body, CTA, flagged spans, dictionary hints), Segment chips, Rule warning (info, warn, needs-approval), Credits meter (normal and low), Stat, Language switch.
