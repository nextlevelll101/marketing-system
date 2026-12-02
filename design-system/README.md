# ContentOS design system: Night shift

Open preview.html in a browser (no server needed). Use the switch at the top to see every component in Arabic (RTL) and English (LTR).

## Files
- tokens.css: CSS variables (color, type, space, radius, elevation, motion, layout). tokens.json mirrors them for tools; keep both in step.
- components.css: all components, logical CSS properties only.
- preview.html: every component in both languages, plus long and mixed-direction text.
- directions.html: the two brand directions shown at the pick (A was chosen on 2 Dec 2026).
- fonts/: IBM Plex Sans Arabic (Regular, Medium, SemiBold, Bold) with its OFL 1.1 license; Readex Pro is kept only for directions.html.

## Rules
- Arabic is the default; set `<html lang="ar" dir="rtl">`. English flips to `lang="en" dir="ltr"`. One stylesheet for both.
- Logical properties only: margin-inline-start, padding-inline, inset-inline, text-align: start, border-inline-start. No left or right.
- Add `.icon-dir` to arrows, chevrons, back and send icons so they mirror in RTL. Play, check, clock and the video timeline never mirror.
- Wrap names, @handles, hashtags, URLs and numbers in `<bdi>` or `dir="auto"`.
- Western digits (0-9) everywhere. See docs/adr/0001-design-path.md.
- Accent orange is a fill. Text on it is navy (--color-on-accent), never white.
- Rule severity colors: info (blue), warn (amber), needs-approval (red). Every place that shows rules also shows the "not legal advice" line.
- Touch targets at least 44 px for primary actions (--touch-min).

## Components
Page (app shell, sidebar, topbar, page header), Card, Section, Button, Badge, Banner, Toast, Modal, Popover, Tabs, Index table with filters, Empty state, Skeleton, Comment thread, Timestamped video comment (timecode, timeline pins), Approval stepper, Script block editor (hook, body, CTA, flagged spans, dictionary hints), Segment chips, Rule warning (info, warn, needs-approval), Credits meter (normal and low), Language switch.
