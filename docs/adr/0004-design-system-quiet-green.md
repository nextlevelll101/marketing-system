# ADR 0004: Design system "Quiet green"

Date: 3 Dec 2026. Status: accepted by the user ("Yes, apply it" for the colour kit; "redesign using this design system and save it in this project" for the structure). Replaces the "Night shift" direction (navy and orange) picked under ADR 0001. The rest of ADR 0001 stands: the build path, IBM Plex Sans Arabic, Western digits and logical properties.

## Sources
- design/reference/DESIGN-apple.md: structure and restraint.
- design/reference/DESIGN-REFERENCE.md: rules (one action colour, tinted neutrals, WCAG AA).
- The user's colour kit: Charcoal Brown #212922, Pine Teal #294936, Granite #3E6259, Jungle Teal #5B8266, Celadon #AEF6C7.
- VoltAgent/awesome-design-md (MIT), cloned to .reference/awesome-design-md (gitignored, never imported). Only the Linear and NerdWallet files were used, and only for patterns that confirm or extend the above. No brand colours, fonts, names or layouts were taken from any of them.

## Decision
1. **One action colour: Granite.** It is used for primary buttons, links, the current tab, progress and the focus ring. Pine is its hover. White on Granite is 6.8:1.
2. **Celadon only on dark surfaces** (Charcoal, Pine): the brand mark, the current-page marker (sidebar and mobile bar), the focus ring on dark surfaces, and the toast action. It is 1.25:1 on white, so it is never text or a fill on light surfaces.
3. **Jungle Teal is not used for text** (4.35:1 on white). It stays in the kit for illustration and charts.
4. **Neutrals are tinted with the brand hue**: Parchment canvas, Pearl and Mist fills, Hairline lines. There is no pure black.
5. **Flat UI**: hairlines and tinted washes (`.panel-wash`, from NerdWallet's mint ladder) separate sections. One soft shadow, used only for floating layers (modal, toast, popover).
6. **Apple structure**: pill buttons, a 0.97 press scale (off with reduced motion), a frosted sticky top bar, 17px body, weights 400, 600 and 700 (no 500), and tight Latin headlines.
7. **Data**: a stat puts its label above the figure. Tables and figures use fixed-width Western digits. Table rows are separated by hairlines only, with no vertical dividers.
8. **Semantic colours stay separate from the brand**: info blue, warn amber and stop red for rule severity. OK reuses Pine.

## Deviations from the sources, and why
- **No SF Pro.** Its licence doesn't allow bundling, and it has no Arabic. IBM Plex Sans Arabic stays.
- **No letter-spacing on Arabic.** Tracking breaks letter joining. Latin tracking and line height apply only under `html:lang(en)`.
- **Sidebar navigation, not Apple's top nav.** This is an admin tool used all day, and agency staff expect a sidebar (Jakob's law). On mobile it becomes a scrolling bar.
- **Admin density is kept.** Tables and the script editor keep 14px text and 12px cell padding. Apple's marketing white space doesn't fit work screens.
- **Granite, not Apple blue.** The user's kit was approved first.
- **Linear and NerdWallet use 8px or square buttons; we keep pills** from the Apple file, which the user named.

## Checks
- `python -I -B tools/check_tokens.py` checks that every `var(--x)` used is defined, and that 39 colour pairs meet WCAG AA (4.5:1 for text, 3:1 for focus rings, markers and control borders). It passes.
- Checked in the browser on 3 Dec 2026 at 1280px and 375px, in Arabic and English, for the preview page, the prototype and the React app: no horizontal overflow and no console errors. The UI review then found the mobile marker (Granite on Charcoal, about 2.2:1) and the missing top-bar fallback; both are fixed.
- The frosted top bar is opaque where backdrop-filter is not supported.

## Consequences
- tokens.css and tokens.json are rewritten. Old names (navy, orange, sand) are gone; the checker fails if one comes back.
- directions.html is kept for history only.
- The Medium (500) font file stays only because directions.html loads it; the app no longer does.

## Amendment, 4 Dec 2026
The user asked for the top bar to match the sidebar. It is now opaque charcoal (`--color-surface-inverse`) with inverse text; the frosted bar in point 6 is dropped. The language switch moved from the top bar to Settings (the review page keeps its own, since reviewers have no Settings).
