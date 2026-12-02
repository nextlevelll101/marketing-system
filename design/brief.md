# ContentOS design brief

Version 1, 2 Dec 2026. Input for the prototype (prototype/) and for Claude Design if we use it later.

## Product summary
ContentOS is a script and planning layer for social media agencies. For each client it loads a Niche Pack (Fitness first), takes the client's audience segments into account, and helps the team write scripts in the right dialect and grammatical gender, with warnings on risky claims, then gets them approved by link and exports them to the agency's existing tool. Arabic RTL is the default; English LTR is second. It is not a calendar, publisher or video tool (see research/gap-analysis.md).

## Users and their jobs
| User | Job | Where they work |
|---|---|---|
| Agency account manager | Set up a client (niche, segments, tone, approvers); see what is stuck across clients | Desktop |
| Scriptwriter | Plan the month's ideas against pillar targets; write scripts per segment and dialect; clear rule warnings before sending | Desktop |
| Video editor | Read the approved script and its notes | Desktop, sometimes phone |
| Expert reviewer (coach, doctor) | Check field accuracy and approve or ask for changes, often from WhatsApp | Phone, by link, no login |
| Client approver | Give the final yes on scripts | Phone, by link, no login |

## Screens
S1 Agency home, S2 New client wizard, S3 Niche Pack view and editor, S4 Month plan, S5 Script Studio, S6 Approval path, S7 Reviewer by link (phone), S8 Video review (desktop, light), S9 Client portal (light), S10 Month report, S11 Settings, S12 Empty, loading, error and long-text states for S1, S4, S5, S7.
Gate 1 narrowed the MVP: S8 and S9 are shown as "later" placeholders in the prototype so the flow is complete, but they get the least design time. S5 and S7 get the most.

## States every screen needs
Empty, loading (skeleton), error with a retry, partial data, very long Arabic text, mixed Arabic and English text (names, @handles, hashtags, URLs, numbers).

## Design system reference
design-system/: tokens as CSS variables and JSON, a preview page with every component in Arabic and English, a README. Components: Page, Card, Section, Button, Badge, Banner, Toast, Modal, Popover, Tabs, Index table with filters, Empty state, Skeleton, Comment thread, Timestamped video comment, Approval stepper, Script block editor (hook, body, CTA), Segment chips, Rule warning, Credits meter, Language switch.

## RTL rules
- Arabic is the default and direction is RTL. One stylesheet for both directions: CSS logical properties only (margin-inline-start, never margin-left).
- Mirror directional icons (arrows, chevrons, back, send). Don't mirror play, check, clock, or the video timeline.
- Isolate mixed-direction text with dir="auto" or <bdi>: names, @handles, hashtags, URLs, numbers.
- Numerals: Western 0-9 in both languages (proposed; see the ADR). Egyptian social media and agencies write prices, kilos and dates with Western digits, and mixing systems causes errors in rule checks.
- Copy in Egyptian Arabic for the product UI where it reads naturally, short and plain, using GLOSSARY.md terms.

## What we learn from PaceHaus, without copying
- Learn: approval by link with no login, phone-first approve and request-changes always in reach, team notes never visible to the client, showing the AI cost before a job runs, failed runs free.
- Don't copy: their names, copy, demo clients, the bottom workflow progress bar, the off-white grid with olive accents and serif titles, or their layouts. Full list in research/pacehaus-teardown.md section 10.
- Differ visibly: the niche and the segment are always on screen. Every script shows which segment, dialect and gender it is written for, and its rule warnings.

## Success criteria
- A coach approves a script on a phone, through a link, in under 1 minute.
- An account manager sets up a new client in under 10 minutes.
- A scriptwriter sees every rule warning before sending a script for approval.

## Sample data
Client: the owner's own fitness channel (a gym-beginner journey plus interviews with experienced lifters, Egyptian Arabic, Cairo). Segments: gym beginners (mixed, Egyptian) and busy people who want results (mixed, Egyptian); a third, postpartum women (feminine, Egyptian), to show gender agreement. At least one rule warning (a numeric weight-loss promise). No lorem ipsum.
