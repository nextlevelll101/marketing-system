# ADR 0001: Design path, fonts and numerals

Date: 2 Dec 2026. Status: accepted for the path and fonts; brand direction pending the user's pick.

## Context
Section 9.4 of the master prompt offers three paths: Claude Design (claude.ai/design), `/design` inside Claude Code, or a hand-built static prototype. The prototype must run with one command, work offline, show real Egyptian Arabic copy and cover S1 to S12 in Arabic and English.

## Decision
1. Path 3, the hand-built static prototype in prototype/ (HTML, CSS and a little JavaScript, fake data in JSON, no backend).
   - Path 1 needs the user to drive Claude Design in the browser and a GitHub-hosted repo for design-system import; the repo is local only and must not be pushed yet.
   - Path 2: I cannot run slash commands from this session and could not confirm `/design` exists in this version.
   - Path 3 keeps everything in the repo, offline, reviewable by our reviewer agents, and easy to hand to a CTO.
   - A self-contained design/claude-design-prompt.md can still be written later if the user wants to try Claude Design.
2. Fonts, both SIL Open Font License 1.1 (checked 2 Dec 2026, license files bundled in design-system/fonts/):
   - IBM Plex Sans Arabic (Arabic and Latin), source https://github.com/google/fonts/tree/main/ofl/ibmplexsansarabic
   - Readex Pro (Arabic and Latin, variable weight), source https://github.com/google/fonts/tree/main/ofl/readexpro
   The chosen direction keeps one of them.
3. Numerals: Western digits (0-9) in both Arabic and English UI and content. Egyptian social media writes prices, kilos and dates this way, it keeps one digit system across the product, and it simplifies the rules engine (which still matches Arabic-Indic digits in user content).
4. Layout: CSS logical properties only; one stylesheet for both directions.

## Consequences
- No Figma or Claude Design file exists; screenshots go in design/screens/.
- Reviewer agents can review the prototype like code.
- If the user later picks Claude Design, the tokens in design-system/ are the import source.
