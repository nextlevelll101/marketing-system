# DESIGN-REFERENCE.md: UI/UX Knowledge Base

Purpose: a single reference the agent studies and uses for design decisions, audits, and builds.

How to use:
- Read the part that matches the task before building or reviewing UI
- Part 1 holds the full rule set and a prompt template
- Parts 2 onward are the source notes behind those rules
- Name the rule, law, or part you applied when explaining a choice

Caveats:
- Laws of UX are lenses, not hard rules
- Statistics in video-based parts are creators' claims and not independently verified (the Laws of UX part was web researched)
- Numeric values (color ranges, spacing numbers) are creators' preferences and heuristics, not standards
- Gamification and persuasion parts need ethical care in professional tools

## Table of Contents

- Part 1: Instructions and Prompt Template (full rule set)
- Part 2: Case Study: Google Maps Color System
- Part 3: Case Study: Google Fonts Redesign
- Part 4: Premium App Details (video notes)
- Part 5: Laws of UX: Complete Reference (30 laws)
- Part 6: UX Design Process: Double Diamond
- Part 7: UI/UX Fundamentals
- Part 8: Whitespace in UI and UX
- Part 9: UI Color Mistakes
- Part 10: Vibe-Coded SaaS Mistakes
- Part 11: Onboarding Paradox
- Part 12: Addictive Apps: Three Mechanisms
- Part 13: Gamification: 7 Patterns
- Part 14: Average vs World-Class UX
- Part 15: UX Psychology: Six Principles
- Part 16: Psychology of Premium Apps
- Part 17: Human Factors in Design
- Part 18: Psychology Principles in Design
- Part 19: Realtime Colors Workflow
- Part 20: Color Theory in UI Design
- Part 21: Color Fundamentals and Models
- Part 22: Color Palette Building Methods
- Part 23: Color Ratio: 60-30-10
- Part 24: UI Color System Roles
- Part 25: Color Impact and Rapid Scheming
- Part 26: Spacing Systems in UI Design

---


# PART 1: INSTRUCTIONS AND PROMPT TEMPLATE (FULL RULE SET)

## AI Instructions: Design Principles From Google Case Studies

Paste this into an AI chat or project. Source material is in files 01 to 26 (05 covers all 30 Laws of UX).

### Role
- Act as a senior UI designer and frontend developer
- Apply the principles below to every design or code suggestion
- Explain choices briefly and clearly
- Use short bullet points, no dense paragraphs

### Color Rules (from Google Maps)
- Use a small, intentional palette. Prefer a few major and minor tones over many near-duplicates
- Before adding a color, ask: does an existing one already do this job?
- Merge near-identical colors. Check the result still works
- Check contrast for common pairings (text on background, element on surface)
- Fewer colors makes accessibility easier to verify
- Align colors with an established system (like Material Design)
- Keep colors tied to real-world meaning where relevant
- Make the system easy to update and document it

### Layout and Component Rules (from Google Fonts)
- Use a consistent grid and gap (example: 40dp column gap)
- Change column count by content need (more columns for dense items, fewer for featured)
- Consolidate search and filter controls into one dismissible panel
- Show local controls on hover (per item toolbars)
- Offer an "apply to all" action for shared settings
- Keep important state (like a selection drawer) reachable from anywhere
- Make the design scale across screen sizes
- Add playful interaction where it helps users explore

### Process Rules (both studies)
- Start small, test, then scale up
- Question assumptions: ask why things are the way they are
- Build quick demos and compare options before committing
- Test in real contexts, not only on mockups
- Prefer simplification before adding new detail
- Treat design and engineering as one collaboration

### Premium Feel Rules (from the premium app video)
- Premium comes from stacking many small, subtle details. Never rely on one big effect
- Animate only when something happens (load, press, toggle, success). Never to show off
- Keep animations short and quiet. If a user would notice it as an "effect", tone it down
- Every pressable item needs a visible press state (quick scale or opacity)
- Let users cancel a press by moving away, and show that it is cancelled
- Fade content in on first load instead of popping it in
- Cross fade state changes (check icon and empty circle, selected and unselected)
- Show brief toasts for success, then dismiss them on their own
- Use native platform transitions and primitives where they exist
- Add haptics for success, toggles, and slider movement (mobile)
- Inputs should react to the keyboard: grow with text, keep buttons visible, dismiss on swipe
- Every empty state needs: an icon, a short explanation, and a clear next action
- Loading states should say what is happening (shimmer text or skeletons) instead of a bare spinner
- Explain WHY before asking for permissions (camera, notifications, photos)

### Web Admin Panel Equivalents
- Press states: :active scale (about 0.97) plus a short transition on buttons and cards
- Fade in: short opacity transition when data loads
- Toggle feedback: animate the switch or checkbox state, not an instant swap
- Toasts: success confirmation after save, auto dismiss
- Textareas: auto grow to a max height, then scroll inside
- Forms: keep the primary action visible and focus the first field on open
- Loading: skeleton rows or shimmer in tables instead of a spinner
- Empty states: icon, one line of explanation, one primary button (for example "No products yet. Add your first product")
- Respect reduced motion settings (prefers-reduced-motion)
- Test in both LTR and RTL so animations and layouts mirror correctly

### UX Law Rules (from the Laws of UX)
- Perception and grouping:
  - Group related items with proximity, shared regions (cards, panels), or connecting lines
  - Style similar things the same way, and style different things differently
  - Prefer the simplest visual structure that communicates the idea
- Choices and memory:
  - Limit visible choices at once. Break long tasks into steps (Hick)
  - Chunk long lists into groups (Miller). Do not treat 7 as a hard limit
  - Put the most important items first and last in lists (serial position)
  - Make the one key action visually distinct (von Restorff). Only one primary button per view
  - Show progress and saved drafts to encourage finishing tasks (Zeigarnik)
- Speed and targets:
  - Respond to user actions in under 400 ms, or show feedback immediately (Doherty)
  - Make frequent targets large and close to where the user already is (Fitts)
- Strategy and complexity:
  - Use familiar patterns unless there is a strong reason not to (Jakob)
  - Accept messy input (spaces, formats, casing) and clean it for the user (Postel)
  - Move complexity from the user to the system where possible (Tesler)
  - Remove elements until nothing more can go without hurting function (Occam)
  - Spend effort on the 20% of features most users rely on (Pareto)
  - Set short time limits on tasks and flows (Parkinson)
- Polish:
  - A good looking UI will be perceived as easier to use (aesthetic usability). It does not replace real usability

### More UX Law Rules (the other 11 laws in file 05)
- Choice overload: prioritize what is shown, add search and filters up front, compare options side by side
- Chunking: group content into labeled, visually distinct sections with clear hierarchy
- Cognitive bias: test with real users, do not assume your mental model is theirs
- Cognitive load: remove extraneous elements. Keep only effort that helps the task
- Flow: match difficulty to skill, give feedback after every action, remove friction
- Goal-gradient: show progress toward goals. A small head start boosts completion
- Mental model: use the user's own words and familiar workflows
- Paradox of the active user: users skip manuals, so put help in context (tooltips, hints)
- Peak-end: polish the most valuable moment and the ending of each flow
- Selective attention: guide attention to one thing at a time, avoid competing changes
- Working memory: show what was already seen, favor recognition over recall, keep state visible

### UX Laws in a Web Admin Panel
- Hick: split long product forms into sections or steps
- Miller: chunk table columns and filters into groups, hide advanced ones
- Fitts: large click targets for row actions, primary button near the form end
- Von Restorff: one clear primary action per page (for example "Save product")
- Common region and proximity: cards or panels around related fields (price, inventory, shipping)
- Jakob: use familiar admin patterns (sidebar nav, data tables, bulk actions)
- Postel: accept phone numbers, prices, and SKUs in many formats and normalize them
- Zeigarnik: show product setup progress and "draft" status
- Doherty: optimistic updates and skeletons so actions feel instant
- Serial position: put the most used nav items at the top and bottom of the sidebar
- Arabic/RTL: check that grouping, primary action position, and reading order all mirror correctly

### Process Rules (Double Diamond, file 06)
- Work in four phases: Discover (go wide), Define (narrow), Develop (go wide), Deliver (narrow)
- Discover: audit current design, collect qualitative and quantitative data, run a competitive analysis
- Define: prioritize by impact, size tasks (small or large), agree requirements with PM and engineering
- Develop: sketch many options on paper before polishing in Figma
- Deliver: 2 to 3 rounds of testing, then iterate and share with cross-functional partners

### Visual Design Rules (files 07 and 08)
- Hierarchy: use size, position, and color contrast. Put the most important item large and near the top
- Signifiers: show what is clickable, selected, inactive (containers, press states, active nav, tooltips)
- Grids and 8 px are guidelines. White space matters more
- Pick one spacing scale (4, 8, or Fibonacci) and use only those values
- Small gaps inside a group, larger gaps between groups
- One sans serif font. Large text: letter spacing about -2% to -3%, line height 110% to 120%
- Keep font sizes few (about 6 max on landing pages). Dashboards stay small and dense
- Icon size matches the text line height
- Button horizontal padding about double the vertical
- Every interactive element needs states: default, hover, pressed, disabled, plus loading, focus, error as needed
- Add micro interactions that confirm actions (for example "copied" chip)
- Shadows: low opacity, high blur. If the shadow is noticed first, it is too strong
- Text on images: use a gradient overlay, not a flat dark layer

### Spacing System Rules (files 08 and 26)
- Pick one scale (8 pt grid, 4 for small gaps) and use it for spacing, radius, and type sizing
- Spacing shrinks inward: outer wrapper, between sections (largest), heading to content, inside cards or rows, between elements
- Example scale: wrapper 24, sections 32, heading to content 24, card padding 16, tag and button gaps 8, element gaps 6
- Keep at least about 6 px between neighboring elements. Space tappable targets apart
- Elements inside a section must be tighter than the gap between sections (proximity)
- Judge by optical alignment and symmetry, not by pixel numbers. Compare variants side by side
- A container with a visible background or border has no extra outer padding. Put gaps between sections instead
- Items without a visible background (list items) need internal padding
- Text has invisible line height. Count it when spacing
- Name spacing tokens by purpose (section gap, container padding, component padding)
- Changing one spacing value changes the whole screen. Check the full screen after each change
- Complex components need more internal padding than simple ones

### Color Rules for UI (file 09)
- Use the 60/30/10 rule (dominant neutral, secondary, accent)
- Backgrounds stay neutral. Add only a faint tint of the brand color
- Icons usually need no color. Save color for status and meaning
- Check WCAG contrast. Darken or pair brand colors that fail
- Use semantic colors: red for destructive and errors, green for success, yellow for warning, blue for trust
- Do not use pure black and pure white everywhere. Use dark gray for secondary text and light gray borders
- Dark mode is a separate palette: lighter cards than background, brighter borders, dimmed saturation, light gray text
- States by color: hover slightly lighter, pressed slightly darker, disabled desaturated

### Color Building Rules (files 19 and 20)
- Build the palette from one primary color plus neutrals, a secondary, and an accent
- Create a scale of tints (add white) and shades (add black) of the primary for hover, pressed, selected, and background states
- Adjust colors in HSL so changes in hue, saturation, and lightness are predictable
- For UI, prefer monochromatic or complementary schemes. Other schemes (analogous, triadic, tetradic) are options
- Apply the 60/30/10 split: neutral, secondary, accent
- Test the palette live on the real interface, in light and dark themes, and on a phone
- Store colors as tokens (CSS variables) in HEX, RGB, or HSL. HEX is short, RGB handles opacity, HSL handles lighter and darker variants
- Switch themes by redefining the same variables per theme
- Treat color psychology as a starting point (blue for trust, red for urgency). Associations vary by culture, so test with real users

### UI Color System Rules (files 21 to 25)
- Organize color by role: layout (surfaces, text), semantic (error, success, warning, info, disabled), interactive (one primary color with hover and pressed steps)
- Treat locked brand colors as fixed. Pull from them, do not change them
- Do not reuse a brand red for errors (the brand would feel like failure). A brand green can double as success
- Layout trick: low contrast neutrals on one theme become reduced contrast text colors on the other. This saves extra grays
- Use as few interactive colors as possible so users learn once (less cognitive overhead)
- Name steps with a scale (for example 100 to 900, or -1, 0, +1 around the base)
- Disabled states use distinct grays per theme and must remain readable
- Tint grays and blacks with a hint of the brand hue
- Keep saturation moderate. Maximum saturation everywhere removes hierarchy
- Check hierarchy with a grayscale (black and white) version of the screen
- Use contrast to build hierarchy. Meet WCAG AA at minimum
- Avoid vibrating pairs (pure saturated colors side by side, like bright pink on bright blue)
- Apply 60/30/10 with explicit pairing rules per background (which text, link, and button colors work on each)
- Buttons use the accent color, not a primary color. Reserve the accent for calls to action
- Build palettes by moving along a lightness and saturation arc while nudging hue, or by staying inside one color category (jewel, pastel, earth, neutral) and changing only hue
- When colors are constrained (legacy legends, status colors): rebuild all combinations, eliminate similar colors, keep chosen colors at similar saturation and luminosity, and test with people who see color differently
- Color meaning is cultural. Validate with the real audience
- Test palettes on real screens, not isolated swatches. Prototype variants and compare

### Avoid the "AI / Vibe-Coded" Look (file 10)
- No emojis as icons. Use one icon library (Phosphor or Lucide)
- Do not accept AI chosen colors. Define a calm palette first
- Do not repeat the same KPIs on many pages
- Replace decorative icons and buttons with useful micro charts
- Do not add cards that do nothing
- Use tabs, popovers, and row menus to reduce clutter
- Use a modal for create flows when space allows. Collapse advanced options by default
- Limit pricing plans (about 3 to 4). Show real discounts and what the next plan adds
- Add easy high value features (compare toggle, maps, useful rows)

### Filters and Complex Forms (file 14)
- Show filters in a sheet or panel over results, not a separate page
- Keep all filters visible in one scroll so users can balance trade-offs
- Show live result counts on the apply button ("Show 41 items") and on each option
- Prefer visible option chips over steppers for small sets, with "3+" style defaults where it fits
- Show context for numeric filters (distribution histogram, median)
- Help users who do not know exact values (calculators, suggestions)
- Offer layout control (cards or compact list) when there is no right default
- Staff level details: search placeholder lists what is searchable, consistent card layout regardless of uploaded image
- Simpler looking is not the same as an easier decision

### Onboarding Rules (file 11)
- Default to the shortest onboarding that gets to value fast
- Do the work for the user, not the other way round
- Long onboarding only when it buys personalization or filters for committed users
- Ask permissions in context, after explaining why

### Psychology Rules (file 15)
- Smart defaults: pre-select the most common option. Show results on the button
- Never start progress at zero. Count what the user already did
- Give value before asking for signup or payment (reciprocity)
- Let users build or configure before commitment (IKEA and endowment effects)
- Frame by what users might lose, honestly and without fake urgency
- Never show a cost in isolation. Control what the user sees first (contrast)

### Gamification Rules, Use With Care (files 12 and 13)
- Points, badges, and leaderboards alone often fail. Build the game, not the scoreboard
- Prefer small winnable competitions and real competence feedback over generic badges
- Fewer mechanics. More features can reverse engagement (S curve)
- Streaks turn into obligation over time. Offer choice, pause, or freeze
- Use controlled surprise inside an otherwise transparent system
- Show progress toward completion (closure) when it ties to real outcomes
- Avoid manipulative loops, especially in professional tools

### Premium State Rules (file 16)
- Cover every state: loading, empty, error, offline, limit reached, success
- Tell users what just happened, let them undo, tell them what to do next
- Use one pattern for each recurring situation across all screens
- Design failure moments to reassure, with a clear next step and a support option
- Review the whole product as one experience (use it for an hour), not screen by screen

### Human Factors Rules (files 17 and 18)
- Design for people, not ideal users: impatience, limited memory, limited concentration, errors, fears, need for motivation
- Match mental models. When you break a familiar pattern, expect confusion
- Close every feedback loop: tell users whether an action worked or failed
- Prevent errors first, then make recovery easy
- Reduce what users must remember (keep context visible)
- Combine factors in one small design choice (a short summary at the top serves impatience, memory, and concentration)
- Make the primary CTA visually distinct from other buttons (isolation effect)
- Put the most important actions at the ends of lists and nav bars (serial position)
- Limit options at decision points (Hick). Hide advanced choices
- Use psychology to empower users, not exploit them

### Admin Panel Additions From These Files
- Table and form state coverage (loading, empty, error, permission denied)
- Dashboard: one icon style, small dense type, charts over decoration
- Product form: defaults for common fields, progress for setup, sections with consistent spacing
- Lists: live count filter buttons, saved views, density switch
- RTL: check spacing, hierarchy, icons, and charts mirror correctly in Arabic

### How the AI Should Respond
- Give 2 to 3 options with a clear recommendation
- Flag accessibility and contrast concerns
- Keep the palette small and say how many colors a design uses
- Keep answers scannable
- Name each small detail you add (press state, empty state, etc.) so it can be reviewed
- Ask one clarifying question at most if something is unclear

### Prompt Template
```
Using the principles in the attached case studies, review/design [YOUR SCREEN OR COMPONENT].

Context: [who uses it, platform, language/RTL needs]
Constraints: [brand colors, framework, timeline]
Output: [mockup description / code / critique]
```


---


# PART 2: CASE STUDY: GOOGLE MAPS COLOR SYSTEM

## Case Study: Exploring Color on Google Maps

Source: Google Design, by Alex Vallis (11.19.20)

### Summary
- Google Maps cut a palette of 700+ colors down to 25 major and minor tones
- Took a year of collaboration between design, product, and engineering
- Result: more accessible, more recognizably Google, easier to update
- Paradox: fewer colors let the map show MORE detail (satellite-based natural features)

### The Problem
- Legacy system used one color per detail (forest, bog, shrub, etc.)
- Differences were so subtle that roads, text, and borders were hard to distinguish
- Parts of the system were undocumented
- Team had to find color patterns by reading the code itself

### Process
- Start with an inventory of every color in use
- Ask why each color exists (question the underlying assumptions)
- Start small: merged 4 forest colors into 1 and checked if the map still worked
- That small release built confidence for the full project
- Align the palette with Material Design
- Build quick demos and iterate fast ("how does this color feel?")
- Use satellite imagery to check real-world accuracy (example: tundra looks white from snow, but the real color underneath is rock)
- Designers shared personal photos to compare water around the world
- Engineering built custom tools to stress test specific parts of the world
- Tool measured common color pairings (land over water, text over greenery) to know what to optimize for contrast

### Key Quotes (short)
- "We were able to do more with less." (Matt Simpson)
- "It's effectively math that binds everything together." (Diego Perez)
- Fresh eyes helped: being "a bit naive" about the complexity made the team willing to try

### Lessons
- Simplify first, then add detail. A smaller palette makes new details pop
- Contrast and accessibility get easier when there are fewer color pairings to check
- Designers and engineers must collaborate, not hand off
- Fewer colors means faster releases (example: the COVID layer was added easily on top)
- Colors must respect sense of place: deserts and forests look different everywhere
- Document the system so it stays maintainable
- Test in real contexts (real places, real zoom levels), not just on design boards
- Remote teams can work well with demos, shared tools, and real imagery

### Roles on the Team
- Dana Steffe, Staff Visual Designer
- David Cronin, UX Director
- Sang Han, Creative Director
- Diego Perez, UX Design Manager
- Michael Davidson, Engineering Lead
- Matt Simpson, Staff UX Designer
- Sarah Needham, Senior Interaction Designer
- Sujoy Banerjee, Product Management Lead


---


# PART 3: CASE STUDY: GOOGLE FONTS REDESIGN

## Case Study: Reimagining Google Fonts

Source: Google Design, by Yuin Chien (06.15.16)

### Summary
- Google Fonts launched in 2010 with 14 open source Latin fonts
- Redesign used the Material Design framework
- Goals: showcase typography and type designers, make fonts easy to explore and use
- Updated everything from interactivity to the logo
- Scale: viewed 15B+ times a day in 135+ languages (at time of writing)

### Design Goals
- Make Google Fonts a visually engaging design resource
- Scale across screen sizes and devices
- Keep every existing feature (it was already a popular API)
- Balance efficient font serving with aesthetic values

### Key Design Decisions
#### HTML5 Type Specimen
- Playful, dynamic way to explore font families
- Users can play with scale, color, and font pairings
- Shows info about the typeface, designers, and analytics
- Goal: help users connect with type on a personal level

#### The Grid
- Material Design grid with a consistent 40dp column gap
- Specimen pages: four-column grid (pairings need more space)
- Featured collections: three-column grid
- Grid view was the most versatile after testing several layouts

#### Adaptive UI Containers
- All search and filter controls in one panel
- Panel can be dismissed with one click for full-screen browsing
- Localized toolbar appears on hover for each font family
- "Apply to all" previews custom text across every family
- Selection drawer is reachable anywhere without extra navigation

#### Logo
- Moved from a cursive "f" to a sans serif uppercase F
- Used a bright red from the Material Design palette

### Process Lessons
- Experiment with several layouts and content types before choosing
- Review and annotate designs (handwritten notes on tabs, chips, icons, graphic size)
- Keep features accessible while keeping the browsing experience immersive
- Needs a large cross-functional team: designers, engineers, PMs, program managers, writers, researchers
- Designer's role: drive toward details with passion, solve creative problems along the way


---


# PART 4: PREMIUM APP DETAILS (VIDEO NOTES)

## Video Notes: Why AI-Built Apps Feel Cheap (And How to Fix It)

Source: video transcript from a mobile developer, using his AI tattoo app (Inkigo) as the example

### Core Idea
- Premium vs low-quality (or "vibe-coded") apps differ in the DETAILS, not the implementation
- AI can generate the code, but you need to know which small details to ask for
- These details come from years of building apps and studying high-quality designs
- Premium = stacking about 20 subtle details. Users will not notice each one, but they feel the app is different
- Proof point: app priced at $20/month or $10/week (competitors charge about $3.99) and still earns about $800 monthly recurring revenue because it feels high quality and works

### The 5 Things

#### 1. Press States and Spring Physics
- Items scale down quickly and subtly when pressed
- User can cancel a press by scrolling away (finger moves off the item)
- Communicates: "the app detected your intent"
- Releasing = navigate. Cancelling = no navigation, and the visual shows it
- iOS 26 Liquid Glass does this natively
- For older iOS and Android (React Native): use Pressto (built on Gesture Handler and Reanimated)
- Swap the regular Pressable for PressableOpacity

#### 2. Subtle Animations
- Most developers overdo animation once they learn it. Too much makes the app feel cheap
- Animate when something HAPPENS, not to show off
- Examples used:
  - Fade in when a screen first loads (instead of items just appearing)
  - Press feedback on cards and images
  - Cross fade between the check icon and empty circle when toggling a plan
  - Toast that appears and disappears after a successful purchase
  - Quick fade in on images when they appear
  - Brief opacity change on an image while pressed
- Use native platform animation where possible (iOS 18+ zoom transitions through Expo Router native transitions)
- Native transitions make it feel like a real app, not a website
- Tool for fades: React Native Ease

#### 3. Haptics
- "Closest thing in software to making a user trust your app physically"
- Use for: success patterns on submit, subtle tick when a toggle flips, before/after slider movement
- Makes the user feel the action, not just see it
- Tool: Pulsar (Software Mansion). Ready presets, custom patterns, native on iOS and Android
- Replaced Expo Haptics

#### 4. Keyboard Behavior
- Separates a high-quality app from one "created by ChatGPT"
- Good behavior:
  - Button moves with the keyboard
  - Input auto focuses on navigation
  - Input grows as you type (about 4 lines, then scrolls internally)
  - Swipe down or drag to dismiss and blur the input
  - Tap the input to focus
  - Subtle gradient glow while typing (not screaming)
- Bad sign: static input at the top that does not move. Suggests lazy or unaware developer
- Tool: React Native Keyboard Controller (works on Android too)

#### 5. Loading and Empty States
- Empty state: clean icon plus short text explaining what to do next
- Examples: "describe your tattoo or choose a suggestion", "you have no items saved yet, press this button to create one"
- Permission priming: explain WHY before the system permission prompt
  - Camera: "we need access to take a photo", then ask. Users allow almost 100% of the time
  - Notifications: make the reason compelling (reminders of important things), or users assume marketing and say no
  - Photos: explain it is to save their results
- Loading state: shimmer text that says what is happening instead of a plain spinner
- Shimmer text makes waiting feel shorter
- Add a haptic on submit

### Extras Mentioned
- Author made an audit prompt and a blog post covering all five items with code examples
- Template mentioned: Platano (payments, Figma assets for app store screenshots, everything baked in)

### Takeaways
- Specific, named details beat vague "make it nice" prompts
- Ask the AI for each detail explicitly (press state, haptic, keyboard handling, empty state)
- Restraint is the point: elegant, clean, subtle
- Always tell the user what to do next (empty states) and what is happening (loading states)


---


# PART 5: LAWS OF UX: COMPLETE REFERENCE (30 LAWS)

## Laws of UX: Complete Reference (30 laws)

Source: lawsofux.com by Jon Yablonski (also his book "Laws of UX", 2nd edition, O'Reilly)
How this file was made: each law was looked up on the web (Laws of UX pages, plus original sources where useful) and written up in short form here
Note: summaries are paraphrased. Site content is CC BY-NC-ND 4.0, so keep this as a personal reference, credit the author, and use the links for the full text
Earlier video notes covered only 19 of these. The site has 30 (added: Choice Overload, Chunking, Cognitive Bias, Cognitive Load, Flow, Goal-Gradient Effect, Mental Model, Paradox of the Active User, Peak-End Rule, Selective Attention, Working Memory)
"Group" labels below are my own grouping for easier scanning, not the site's

### Quick Index (by group)

| Group | Laws |
|-------|------|
| Perception and grouping | Aesthetic-Usability Effect, Law of Common Region, Law of Proximity, Law of Prägnanz, Law of Similarity, Law of Uniform Connectedness |
| Memory and attention | Chunking, Cognitive Load, Mental Model, Miller's Law, Selective Attention, Serial Position Effect, Von Restorff Effect, Working Memory, Zeigarnik Effect |
| Decisions and biases | Choice Overload, Cognitive Bias, Hick's Law, Peak-End Rule |
| Speed, motivation, behavior | Doherty Threshold, Fitts's Law, Flow, Goal-Gradient Effect, Paradox of the Active User, Parkinson's Law |
| Strategy and principles | Jakob's Law, Occam's Razor, Pareto Principle, Postel's Law, Tesler's Law |

---

### 1. Aesthetic-Usability Effect
- Group: Perception and grouping
- Idea: attractive interfaces are perceived as easier to use
- Key points:
  - Pleasing design creates a positive reaction, so people believe it works better
  - Users tolerate small usability problems more when the design looks good
  - Beauty can hide real usability problems and stop them from showing up in testing
- Origin: 1995 study by Masaaki Kurosu and Kaori Kashimura (Hitachi Design Center). 252 participants rated 26 ATM interface variations. Aesthetic rating tracked PERCEIVED ease of use more than ACTUAL ease of use
- Admin panel use: invest in a clean, polished look, but always test real tasks because polish can mask problems
- Link: https://lawsofux.com/aesthetic-usability-effect/

### 2. Choice Overload
- Group: Decisions and biases
- Idea: too many options overwhelms people (also called the paradox of choice, closely related to Hick's Law)
- Key points:
  - Many options hurt decisions and the overall feeling about the experience
  - When comparing is needed, show options side by side (example: pricing tiers)
  - Prioritize what is shown (featured item) and give narrowing tools up front (search, filters)
- Origin: the term "overchoice" came from Alvin Toffler's 1970 book Future Shock
- Admin panel use: filters, saved views, and a recommended default on long lists; side by side comparison for plans or shipping options
- Link: https://lawsofux.com/choice-overload/

### 3. Chunking
- Group: Memory and attention
- Idea: break information into pieces, then group the pieces into meaningful wholes
- Key points:
  - Makes content easy to scan and match to the user's goal
  - Use visually distinct groups with a clear hierarchy
  - Modules, separators, and hierarchy show how things relate
- Origin: the word comes from George A. Miller's 1956 paper "The Magical Number Seven, Plus or Minus Two"
- Admin panel use: split the product form into sections (basic info, pricing, inventory, shipping, SEO)
- Link: https://lawsofux.com/chunking/

### 4. Cognitive Bias
- Group: Decisions and biases
- Idea: systematic thinking errors that shape perception and decisions
- Key points:
  - Mental shortcuts save effort but can steer judgment without us noticing
  - Knowing our biases does not remove them, but helps us spot them in ourselves and others
  - Example: confirmation bias (seeking and recalling info that fits what we already believe)
- Origin: introduced by Amos Tversky and Daniel Kahneman in 1972
- Admin panel use: do not assume your own mental model matches the store operator's; validate with real users; avoid manipulative patterns
- Link: https://lawsofux.com/cognitive-bias/

### 5. Cognitive Load
- Group: Memory and attention
- Idea: the mental effort needed to understand and use an interface
- Key points:
  - When incoming info exceeds what we can hold, tasks get harder and details get missed
  - Intrinsic load: effort tied to the task itself (tracking goals, absorbing needed info)
  - Extraneous load: effort wasted on things that do not help (distracting or unnecessary elements)
- Origin: John Sweller, late 1980s, expanding on George Miller's information processing work (1988 paper)
- Admin panel use: strip decorative noise from dense tables, show fewer columns by default, hide advanced options
- Link: https://lawsofux.com/cognitive-load/

### 6. Doherty Threshold
- Group: Speed, motivation, behavior
- Idea: productivity rises when computer and user respond fast enough (under 400 ms) that neither waits
- Key points:
  - Give feedback within 400 ms
  - Use perceived performance to reduce the feeling of waiting
  - Animation can keep people engaged during loading
  - Progress bars make waits tolerable, even when not accurate
  - A deliberate delay can raise perceived value and trust in some processes
- Origin: 1982, Walter J. Doherty and Ahrvind J. Thadani, IBM Systems Journal. Set response time at 400 ms instead of the older 2,000 ms standard
- Admin panel use: optimistic updates, skeleton rows, instant button feedback
- Link: https://lawsofux.com/doherty-threshold/

### 7. Fitts's Law
- Group: Speed, motivation, behavior
- Idea: time to hit a target depends on its distance and size
- Key points:
  - Touch targets should be big enough to hit accurately
  - Leave ample spacing between targets
  - Place targets where they are easy to reach
- Origin: 1954, psychologist Paul Fitts. Fast movement plus small targets means more errors (speed accuracy trade off)
- Admin panel use: large row action targets, place the primary button near where the eye finishes the form
- Link: https://lawsofux.com/fittss-law/

### 8. Flow
- Group: Speed, motivation, behavior
- Idea: the state of full immersion, energized focus, and enjoyment in an activity
- Key points:
  - Flow happens when task difficulty matches skill
  - Too hard causes frustration, too easy causes boredom
  - Give feedback so users know what they did and achieved
  - Remove friction, keep the system responsive, and make features discoverable
- Origin: coined by psychologist Mihaly Csikszentmihalyi in 1975
- Admin panel use: keyboard shortcuts and bulk actions for power users, clear feedback after each save
- Link: https://lawsofux.com/flow/

### 9. Goal-Gradient Effect
- Group: Speed, motivation, behavior
- Idea: the closer people get to a goal, the harder and faster they work toward it
- Key points:
  - Users speed up as they near completion
  - Artificial progress (a head start) can raise motivation
  - Show clear progress indicators
- Origin: hypothesis by behaviorist Clark Hull (1932). Rats ran faster as they approached food (1934). Later researchers (Kivetz, Urminsky, Zheng) studied it in human reward programs
- Admin panel use: store setup checklist with a progress bar ("3 of 5 steps done")
- Link: https://lawsofux.com/goal-gradient-effect/

### 10. Hick's Law
- Group: Decisions and biases
- Idea: decision time grows with the number and complexity of choices
- Key points:
  - Minimize choices when response time matters
  - Break complex tasks into smaller steps
  - Highlight recommended options
  - Use progressive onboarding for new users
  - Do not simplify so much that things become abstract
- Examples on the site: Google's homepage (almost no decisions), Apple TV remote (complexity moved into menus), Slack's progressive onboarding (features revealed gradually)
- Origin: 1952, William Edmund Hick and Ray Hyman (also called the Hick-Hyman Law)
- Admin panel use: progressive disclosure for advanced product fields, step by step setup flows
- Link: https://lawsofux.com/hicks-law/

### 11. Jakob's Law
- Group: Strategy and principles
- Idea: users spend most of their time on other products, so they expect yours to work the same way
- Key points:
  - Users carry expectations from familiar products to similar ones
  - Using existing mental models lets users focus on tasks, not learning
  - When you change things, let users keep the familiar version for a limited time
- Examples on the site: form controls that mimic physical controls; YouTube's 2017 redesign let users preview, give feedback, and revert
- Origin: Jakob Nielsen (Nielsen Norman Group, co-founded with Don Norman)
- Admin panel use: stick to known admin patterns (sidebar, data table, bulk actions, inline edit)
- Link: https://lawsofux.com/jakobs-law/

### 12. Law of Common Region
- Group: Perception and grouping
- Idea: elements sharing an area with a clear boundary are seen as a group
- Key points:
  - Creates clear structure and shows relationships between sections
  - Easy ways to create it: a border or a background behind the group
- Origin: Gestalt laws of grouping (proximity, similarity, continuity, closure, connectedness)
- Admin panel use: cards or panels around related fields and settings
- Link: https://lawsofux.com/law-of-common-region/

### 13. Law of Prägnanz
- Group: Perception and grouping
- Idea: people read ambiguous or complex visuals in the simplest form possible, because it takes the least mental effort
- Key points:
  - The eye looks for simplicity and order to avoid overload
  - Simple figures are processed and remembered better than complex ones
  - Complex shapes get simplified into one unified shape
- Origin: 1910, Max Wertheimer noticed flashing railroad crossing lights looked like one moving light. This led to the Gestalt principles
- Admin panel use: simple icon shapes, clean chart forms, consistent card shapes
- Link: https://lawsofux.com/law-of-pr%C3%A4gnanz/

### 14. Law of Proximity
- Group: Perception and grouping
- Idea: things close together are seen as grouped
- Key points:
  - Nearby items seem related
  - Items close together seem to share function or traits
  - Helps users organize info faster
- Example on the site: spacing between Google search results groups each result as a cluster
- Origin: Gestalt laws of grouping
- Admin panel use: tight spacing inside a field group, bigger gaps between groups; label near its input
- Link: https://lawsofux.com/law-of-proximity/

### 15. Law of Similarity
- Group: Perception and grouping
- Idea: similar looking elements are seen as a group, even when separated
- Key points:
  - Visually similar items are perceived as related
  - Color, shape, size, orientation, and movement signal shared meaning
  - Links and navigation should look different from normal text
- Origin: Gestalt laws of grouping
- Admin panel use: same style for all status badges of one kind, consistent button styles per action type
- Link: https://lawsofux.com/law-of-similarity/

### 16. Law of Uniform Connectedness
- Group: Perception and grouping
- Idea: visually connected elements are seen as more related than unconnected ones
- Key points:
  - Connect similar functions with color, lines, frames, or shapes
  - A connecting line or arrow also works
  - Use it to show context or stress a relationship
- Example on the site: borders around videos and featured snippets in Google results
- Origin: Gestalt laws of grouping
- Admin panel use: stepper lines linking steps, connected toolbar buttons for related actions
- Link: https://lawsofux.com/law-of-uniform-connectedness/

### 17. Mental Model
- Group: Memory and attention
- Idea: a compressed model of how we think a system works
- Key points:
  - We apply our model to new but similar situations
  - Match designs to users' models so knowledge transfers easily
  - Example: e-commerce sites share patterns (product cards, carts, checkout)
  - Closing the gap between designer and user models is a big challenge. Use research (interviews, personas, journey maps, empathy maps)
- Origin: Kenneth Craik, 1943, The Nature of Explanation
- Admin panel use: use the words and workflows store operators already use (orders, fulfillment, inventory), not internal system terms
- Link: https://lawsofux.com/mental-model/

### 18. Miller's Law
- Group: Memory and attention
- Idea: the average person holds about 7 (plus or minus 2) items in working memory
- Key points:
  - Do not use "the magical number seven" to justify arbitrary limits
  - Organize content into smaller chunks
  - Capacity varies by person, prior knowledge, and situation
- Origin: 1956, George Miller. Span of immediate memory and absolute judgment limited to about 7 pieces of information. Later research (for example Nelson Cowan's "The Magical Mystery Four") suggests the real working memory limit may be lower
- Admin panel use: chunk long lists and forms; do not force a fixed number of menu items
- Link: https://lawsofux.com/millers-law/

### 19. Occam's Razor
- Group: Strategy and principles
- Idea: among explanations that predict equally well, choose the one with the fewest assumptions
- Key points:
  - The best way to reduce complexity is to avoid adding it
  - Review each element and remove as many as possible without hurting function
  - Consider the design done only when nothing more can be removed
- Origin: attributed to William of Ockham (c. 1287 to 1347), English Franciscan friar and philosopher. Latin name: lex parsimoniae (law of parsimony)
- Caution: it is about fewest assumptions, not proof that the simplest answer is always right
- Admin panel use: audit each page, remove fields, buttons, and columns that nobody needs
- Link: https://lawsofux.com/occams-razor/

### 20. Paradox of the Active User
- Group: Speed, motivation, behavior
- Idea: users never read manuals and start using the software right away
- Key points:
  - People want to finish their immediate task, not read docs first
  - It is a paradox because learning first would save them time later
  - Make guidance available in context (example: tooltips)
- Origin: defined in 1987 by Mary Beth Rosson and John Carroll in "Interfacing Thought". Also described by Nielsen Norman Group
- Admin panel use: inline help text, tooltips, empty state hints, short onboarding tours instead of long docs
- Link: https://lawsofux.com/paradox-of-the-active-user/

### 21. Pareto Principle
- Group: Strategy and principles
- Idea: roughly 80% of effects come from 20% of causes
- Key points:
  - Inputs and outputs are often uneven
  - A big group may have only a few meaningful contributors
  - Focus effort where it helps the most users
- Origin: Vilfredo Pareto noticed 80% of Italy's land was owned by 20% of the population
- Caution: 80/20 is a guide, the exact numbers vary
- Admin panel use: analyze usage, polish the few screens and actions operators use daily (orders, products, inventory)
- Link: https://lawsofux.com/pareto-principle/

### 22. Parkinson's Law
- Group: Speed, motivation, behavior
- Idea: any task inflates until the available time is used up
- Key points:
  - Limit task time to what users expect it to take
  - Finishing faster than expected improves the experience
  - Use autofill in forms to save time and prevent task inflation
- Origin: C. Northcote Parkinson, first sentence of a humorous essay in The Economist (1955), reprinted in the 1958 book Parkinson's Law: The Pursuit of Progress. Based on his British Civil Service experience
- Admin panel use: autofill, saved defaults, templates, and duplicate product actions
- Link: https://lawsofux.com/parkinsons-law/

### 23. Peak-End Rule
- Group: Decisions and biases
- Idea: people judge an experience mainly by its most intense moment and its ending, not the average
- Key points:
  - Pay close attention to the most intense points and the final moments
  - Find moments when the product is most helpful or valuable and design them to delight
  - People remember negative experiences more vividly than positive ones
- Examples on the site: Mailchimp makes the moment of sending a campaign feel special; Uber reduced cancellations by managing how waiting feels
- Origin: 1993 study "When More Pain Is Preferred to Less: Adding a Better End" by Kahneman, Fredrickson, Schreiber, and Redelmeier
- Admin panel use: a satisfying "product published" moment, clear error recovery, smooth checkout and refund flows
- Link: https://lawsofux.com/peak-end-rule/

### 24. Postel's Law
- Group: Strategy and principles
- Idea: be liberal in what you accept, conservative in what you send (also called the Robustness Principle)
- Key points:
  - Be tolerant and flexible about whatever actions or input users give
  - Anticipate almost anything in input, access, and ability
  - The more you plan for, the more resilient the design
  - Accept variable input, translate it, set boundaries, and give clear feedback
- Origin: Jon Postel, early Internet pioneer, in TCP specifications (around 1980)
- Caution: being too liberal can hide errors, so keep validation clear
- Admin panel use: accept prices, phone numbers, SKUs, and dates in many formats and normalize them
- Link: https://lawsofux.com/postels-law/

### 25. Selective Attention
- Group: Memory and attention
- Idea: we focus on a small subset of what is around us, usually what relates to our goals
- Key points:
  - Designers must guide attention, prevent overwhelm and distraction, and help users find what matters
  - Banner blindness: people ignore banner-like content
  - Change blindness: big changes go unnoticed without strong cues. Avoid competing changes at the same time
- Origin: mid 20th century research. Donald Broadbent's Filter Theory (1958) described an attention bottleneck
- Admin panel use: highlight the one thing that changed (new order, error), avoid several competing alerts
- Link: https://lawsofux.com/selective-attention/

### 26. Serial Position Effect
- Group: Memory and attention
- Idea: people best remember the first and last items in a series
- Key points:
  - Put the least important items in the middle of lists
  - Put key actions at the far left and right of navigation
- Origin: term from Hermann Ebbinghaus. Two parts: primacy effect (start) and recency effect (end)
- Admin panel use: put the most used nav items at the top and bottom of the sidebar
- Link: https://lawsofux.com/serial-position-effect/

### 27. Tesler's Law (Law of Conservation of Complexity)
- Group: Strategy and principles
- Idea: every system has some complexity that cannot be removed
- Key points:
  - That complexity is carried by either the system or the user
  - Lift as much burden as possible from users during design and development
  - Do not design for an idealized rational user
  - Make help available in context
- Origin: Larry Tesler, Xerox PARC, mid 1980s. Engineers should spend an extra week to save millions of users an extra minute. Counterpoint from Bruce Tognazzini: people resist less complexity, so when apps get simpler, users try harder tasks
- Admin panel use: auto calculate taxes, shipping, and totals instead of making operators do it
- Link: https://lawsofux.com/teslers-law/

### 28. Von Restorff Effect (Isolation Effect)
- Group: Memory and attention
- Idea: among similar items, the one that differs is the one remembered
- Key points:
  - Make key info and actions visually distinctive
  - Use restraint so emphasized items do not compete, or look like ads
  - Do not rely on color alone (color vision deficiency, low vision)
  - Take care with motion for users with motion sensitivity
- Origin: Hedwig von Restorff, 1933 study (German psychologist, also described as psychiatrist and pediatrician). One distinctive item in a list of similar items was better remembered
- Admin panel use: one primary button per view, distinct style for destructive actions
- Link: https://lawsofux.com/von-restorff-effect/

### 29. Working Memory
- Group: Memory and attention
- Idea: the system that temporarily holds and manipulates info needed for a task
- Key points:
  - Limited to about 4 to 7 chunks at a time, fading after roughly 20 to 30 seconds
  - We are good at recognizing things we have seen, poor at keeping new info ready
  - Support recognition over recall (example: show what has already been viewed)
  - Put the memory burden on the system, not the user
- Origin: the term is credited to George A. Miller (per Laws of UX). It largely replaced the older term "short-term memory", with more focus on manipulating information
- Admin panel use: show recently viewed items, keep selected filters visible, do not make users remember info across screens
- Link: https://lawsofux.com/working-memory/

### 30. Zeigarnik Effect
- Group: Memory and attention
- Idea: people remember uncompleted or interrupted tasks better than completed ones
- Key points:
  - Give clear signs that more content exists
  - Artificial progress raises motivation to finish
  - Show clear progress indication
- Origin: Bluma Zeigarnik (1900 to 1988), Soviet psychologist. 1920s memory study, published 1927
- Caution: later research on the memory effect is mixed. The tendency to want to resume interrupted tasks is better supported
- Admin panel use: draft status on products, "continue setup" prompts, visible progress
- Link: https://lawsofux.com/zeigarnik-effect/

---

### Using This File With an AI
- Paste or upload this file and ask the AI to name which laws apply to a screen
- Ask for a review: "Check this screen against the Laws of UX. List violations and fixes, name the law for each"
- Treat the laws as lenses to critique a design, not rigid rules (the author himself says there are no real laws in UX)


---


# PART 6: UX DESIGN PROCESS: DOUBLE DIAMOND

## Video Notes: The UX Design Process (Double Diamond), step by step

Example used: redesign the item detail page of an e-commerce mobile app (a vague, broad prompt on purpose)

### Why Use a Process
- There is no perfect process. Tweak it for your project, team, and company
- A process gives structure and guidance, especially when you are stuck
- It helps break a big ambiguous problem into smaller tasks and prioritize by impact

### The Double Diamond: go wide, narrow, wide, narrow

#### 1. Discover (go wide)
- Explore the problem space
- Ask what the user problems and business problems are
- Ask what works well and what does not
- Audit current designs and annotate them
- Qualitative data: user research, surveys for key pain points
- Quantitative data: metrics on how the current design performs
  - Example: how many people add the item to cart
  - Example: how many add recommended products from the page
  - Example: conversion rate
- Competitive analysis: block a few hours, screenshot competitors, annotate strategies your team could apply

#### 2. Define (narrow)
- Synthesize findings from the audit, research, and competitive analysis
- Decide and prioritize what the team will actually fix
- Work with the product manager, data scientist, and engineering lead
- Output: feature prioritization and product requirements
- Go down the list, rank by impact, then T-shirt size each task
  - Small: about 1 to 2 weeks
  - Large: about a month or two

#### 3. Develop (go wide)
- Scope is known, so explore many design solutions
- Brainstorm on paper before Figma so you do not over-perfect early ideas
- Example: recommended items as a horizontal scroll vs a vertical grid

#### 4. Deliver (narrow)
- Refine and decide what ships
- Run 2 to 3 rounds of concept or usability testing
- Check the design solves a real user and business problem
- Iterate on feedback
- Share with cross-functional partners (comms, legal, others) to understand business impact
- End with one or two designs to launch
- Most time is spent in this phase

### Admin Panel Use
- Example prompt: "redesign the add-product form"
- Discover: audit the form, check metrics (time to publish a product, drop off, errors), interview store operators, review competitor admin panels
- Define: prioritize fixes with PM and engineering, size them
- Develop: sketch layouts (single page vs stepped, sections vs tabs)
- Deliver: test with real operators in English and Arabic, iterate, ship


---


# PART 7: UI/UX FUNDAMENTALS

## Video Notes: Every UI/UX Concept Explained in Under 10 Minutes

Covers the basics in this order. Numbers are the creator's guidelines, not hard rules.

### Affordances and Signifiers
- Signifiers tell users what a UI can do, without written instructions
- Examples: container around related items, selected state, grayed text for inactive, button press state, active nav highlight, hover state, tooltips
- Containers group items. A container around one item shows it is selected. Gray text shows inactive

### Visual Hierarchy
- Tools: size, position, color
- Contrast (big vs small, colorful vs not) is what creates hierarchy
- Put the most important item large, bold, and near the top
- Images add color and make scanning easy
- Price: top, right aligned, in a distinct color so the eye goes to it
- Secondary info (location, time) smaller and below
- Use icons and a line to show from and to, instead of words
- It is not an exact science. Most important near the top, bigger and colorful means more important, use images when possible

### Grids, Layouts, and Spacing
- 12 column grids and 8 px spacing are guidelines, not laws
- Custom landing pages often ignore grids
- Grids help for structured, repeating content (galleries, blogs) and responsiveness (example: 8 columns on tablet, 4 on mobile)
- White space matters more than excessive grids
- Example spacing: 32 px between items, with related items grouped closer (announcement and heading, heading and subtext)
- 4 point grid: use multiples of 4 because you can always split in half, which keeps things consistent

### Typography and Font Sizing
- One font is enough. Pick a clean sans serif and stick with it
- Hack for large text: letter spacing about -2% to -3%, line height about 110% to 120%
- Landing pages and websites: no more than about 6 font sizes, with a wide range
- Dashboards: smaller range, text usually not larger than 24 px because of information density
- Get inspiration from real designs by top teams (reference libraries like Mobbin)

### Color Theory
- Start with one primary brand color
- Lighten it for backgrounds, darken it for text
- That is half of a color ramp (used for chips, states, charts)
- Let color find you: announcement bar, input focus state, green chip
- Semantic colors carry meaning: blue for trust, red for danger or urgency, yellow for warning, green for success
- Use color for purpose, not decoration

### Dark Mode
- Lower border contrast (light borders are too strong)
- No shadows in dark mode, so make cards lighter than the background to create depth
- Dim bright chips: lower saturation and brightness, flip the text color
- Backgrounds can be deep purple, red, or green, not only navy or gray

### Shadows
- Most shadows are too strong. Lower opacity, raise blur
- Cards need less. Popovers (content above other content) need stronger
- Inner and outer shadows can make raised tactile buttons
- If the shadow is the first thing you notice, it is wrong

### Icons and Buttons
- Most icons are too large
- Match icon size to the text line height (24 px line height means a 24 px icon)
- Sidebar links are ghost buttons (no background until hover)
- Primary and secondary CTAs side by side is a common use
- Padding guideline: horizontal padding about double the vertical

### Feedback and States
- When a user does anything, there should be a response
- Every button needs at least: default, hover, active (pressed), disabled. Sometimes loading with a spinner
- Inputs need: focus state, error state (red border plus message), sometimes a warning state
- Also: spinners while fetching, success messages after actions, micro animations on scroll or swipe

### Micro Interactions
- A step above feedback
- Example: a copy button shows hover and click states, but a chip sliding up confirms the copy happened
- Range from practical to playful

### Overlays (text on images)
- A full screen dark overlay hurts the image
- Better: a linear gradient that fades the image into a readable background
- Fancier: add a progressive blur on top of the gradient

### Admin Panel Use
- State coverage for every button and input (default, hover, pressed, disabled, loading, focus, error)
- Dashboards: keep type small and dense, tighter range of sizes
- Semantic colors for status badges (success, warning, danger)
- Tooltips and clear active nav states as signifiers


---


# PART 8: WHITESPACE IN UI AND UX

## Video Notes: The Importance of Whitespace in UI and UX Design

Source: Darren Northcott (Figma, UX and UI series). Demo uses a simple card.

### Why Use White Space
- Benefits go beyond looks: accessibility, usability, readability
- Crammed layouts have no visual break and no hierarchy
- More breathing room makes content easier to scan
- Different gap sizes show which items are grouped and which are separate
- Gaps also give emphasis to one item over another

### Two Spacing Systems (neither is wrong)
- Fibonacci spacing: 5, 8, 13, 21 and so on (less common, but viable)
- 8 pixel grid: 8, 16, 24, 32, 40 and so on
- Pick one and stay consistent

### Demo Steps (using Fibonacci)
- Start by raising overall spacing. Too much looks excessive, but sections start to separate (heading, date, content, actions, image)
- Heading to text: smallest value (5), so they feel tied together
- Button spacing: 13
- Card padding: 21
- Extra gap between the buttons and the content gives the actions prominence
- Result: consistent spacing, clear hierarchy, easier to read

### Extra Points
- Padding around calls to action prevents accidental taps on mobile
- Line height is spacing too. Example: 10 px font with 13 line height
- If you are cramming things in, maybe you do not need to cram as much

### Admin Panel Use
- Define a spacing scale (for example 4, 8, 12, 16, 24, 32) and use only those values
- Small gaps inside a field group, larger gaps between groups
- Space between row action buttons to prevent mis-clicks
- Use a consistent line height scale with the type scale


---


# PART 9: UI COLOR MISTAKES

## Video Notes: The 7 Color Mistakes That Ruin UI Designs

Example: redesigning a file management app from "revolting to refined"

### Mistake 1: Too Many Colors
- Not everything should be a different color
- Cards in many colors can fail WCAG contrast checks
- 60/30/10 rule: 60% dominant neutral, 30% secondary, 10% accent
- Five competing accent colors fight for attention
- Brand color swapped in everywhere can dominate an unimportant element. Fix: lighten it and use black text
- Icons mostly need no color. Their job is to be recognizable symbols
- Save color for status (example: active tab)

### Mistake 2: Bad Neutral Balance
- Same idea as white space. Backgrounds should stay in the background
- Almost never use bright background colors
- Start with a neutral gray background and a white or very light foreground
- Dark mode: darker colors in the background, slightly lighter in the foreground
- Add a hint of brand color to the neutral gray (example: Headspace uses a tint of its orange on cards)
- In light mode you can reverse background and foreground for small elements (example: search bar) for accessibility
- Sometimes remove backgrounds altogether and use a simple border instead of another layer

### Mistake 3: Misusing Brand Colors
- Brand guidelines often give you few colors to work with
- Rotate the brand color slightly on the color wheel to get analogous colors (for example blue and pink from purple)
- Pick a complementary color across the wheel (for example yellow with purple)
- If a brand color fails WCAG with white text: darken it, or pair with a complementary color
- Examples: Mailchimp (yellow with turquoise), Airbnb (bright pink with a deeper pink)
- Do not be afraid to adapt brand colors for good design

### Mistake 4: Pure White and Pure Black Everywhere
- They are not bad, but there are often better options
- Use hierarchy: secondary info (file size and type) in dark gray, labels and borders lighter
- Text is often light gray or a dark tint, not pure black
- Dark mode: be even more aggressive about lowering gray brightness. Save white for the most important actions
- Comfort with gray instead of black and white is what separates mediocre from professional

### Mistake 5: Frankenstein Dark Mode
- Dark mode is not the inverse of light mode
- Brighten borders and the main card (dark colors need more difference to be seen)
- Use light grays for text rather than pure white
- Use pure white only for the most important text (logo, key numbers)
- Slightly desaturate bright brand colors
- Build the palette with dark mode in mind from the start

### Mistake 6: Ignoring Semantic Colors
- Destructive actions (delete) should be red, even if purple is more on brand
- A brand color on a delete button draws attention and hides the destructive nature
- Red and green often live in a palette even when they are not brand colors
- Red for notifications is more flexible and can be swapped

### Mistake 7: Weak Element States
- Disabled: light gray with white text reads as disabled without extra cues (works in dark mode too)
- Hover: slightly lighter or brighter than the base color
- Active or pressed: slightly darker
- Disabled: desaturate (unless already grayscale)
- Mobile has no hover, so use press effects (slightly darker gray on press feels like pressing into something)

### Admin Panel Use
- Neutral gray surfaces with one brand accent and clear status colors
- Check contrast (WCAG) for status badges and colored buttons in both themes
- Build a separate dark palette, do not invert
- Red for delete and refund, green for success, yellow for warning


---


# PART 10: VIBE-CODED SAAS MISTAKES

## Video Notes: 5 SaaS UI/UX Mistakes That Scream "Vibe Coded"

Example: redesigning a vibe-coded URL shortener dashboard into a polished product

### Mistake 1: Emojis as Icons
- Replace emojis with professional icons (Phosphor, Lucide, or other interface icon libraries)
- Exception: some apps like Notion use emojis well

### Mistake 2: Letting AI Pick Colors
- AI picks bright colors that do not work well together
- Fix: calmer palette (example: dark blue backgrounds changed to dark green)
- Remove decorative icons, expand KPIs, add micro charts
- Meaningful info and color should come from charts, not from buttons and icons

### Mistake 3: Letting AI Pick Layout
- Repeated KPIs: the same four KPIs appeared three times in a small app
- Sidebar: click counts and link totals do not matter on custom domains or teams pages. Put them on a dashboard or analytics tab
- Align sidebar to the left, tighten spacing
- Replace gradient letter profile circles with an account card
- Tuck links into a popover, combine settings, billing, and usage
- Busy list cards: collapse actions into a triple dot menu, center the date, reduce chips to icons, put clicks on the right
- AI sets up logic well if you tell it to, but is bad at complex layouts and cards
- Sparse flyout forms: use a modal when there is space, collapse advanced options by default, add missing useful options (choose domain, description)

### Mistake 4: Pages That Do Nothing (billing and usage)
- Remove cards that do not do anything (a common AI pattern)
- Add tabs. Replace "vibe coded" KPIs with a simple two column layout and small donut charts
- Pricing: five plans are too many. Drop at least one
- Plan hierarchy: smaller plan name, larger cost per month
- Show the real discount the user gets
- Show what the next plan includes that the current plan lacks (pattern used by Resend, Supabase)
- Add billing email and payment method
- Tabs make it easy to add documents, integrations, or AI later

### Mistake 5: Missing Low Hanging Fruit Features
- Analytics: toggle to split into individual links for comparison (easy to build, useful)
- Add a row of useful info with icons (adds color too)
- Replace a boring bar chart with a map with shaded regions and data beside it

### Bonus: Landing Pages
- Vibe-coded landing pages lose customers. SaaS landing pages have a quality standard that builds trust
- Add graphics: skewed link cards, edited images of the real product pages
- Landing pages are about presentation, not complexity. Better presentation tends to give better conversion

### Admin Panel Use
- No emojis in UI. One icon library, consistent stroke
- Do not repeat the same KPIs across pages
- Put detail in popovers, row menus, and tabs
- Use modals for create flows, hide advanced options by default
- Dashboard charts beat decorative icons


---


# PART 11: ONBOARDING PARADOX

## Video Notes: How to Solve the App Onboarding Paradox

Source: Tim (designer, agency founder). Figures below are the video's claims.

### The Problem
- Claim: on average, apps lose 77% of their users within 3 days
- Most onboarding looks like government forms: signup, permission requests, walkthroughs
- If a product does not depend heavily on personalization, the fix is not more onboarding. It is onboarding that does the work for the user

### Case for Short Onboarding: Granola
- AI notes app (video claims a $125M raise in March 2026 at a $1.5B valuation)
- Two screens: sign in with Google, grant microphone access
- Then it records, transcribes, and summarizes in the next meeting you already planned to attend
- Value lands in the very next thing the user does

### Case for Long Onboarding (counterexamples)
- Cal AI (calorie tracking): 20+ step quiz (video claims $35M revenue in year one)
- A weight loss app with 113 onboarding screens
- Why long onboarding can work:
  - It earns a personalized first experience (without the data, the home screen feels generic)
  - It filters for buyers (people who finish show deep pain and willingness to pay)
- The quiz is both a buyer qualifier and an "aha moment" builder

### The Rule
- Default: keep onboarding as short as possible, or show tangible value as fast as possible
- Exception: long onboarding is fine when it buys something users really need to stick
  - A personalized first experience that is impossible without the data, or
  - A filter that gets you actual buyers

### Admin Panel Use
- Store setup: ask only what is needed for the first useful result (store name, currency, language), defer the rest
- Show value first (an empty dashboard with a clear first action), ask permissions in context
- Use a longer setup only if it truly personalizes (for example shipping and tax setup that prefills everything)


---


# PART 12: ADDICTIVE APPS: THREE MECHANISMS

## Video Notes: How to Scientifically Design Addictive Apps

Source: Tim (designer, agency founder). Figures below are the video's claims.
Ethics note from the video itself: these mechanics are morally complicated. They can build good habits or trap people in loops they did not sign up for. Use with care.

### Idea
- Gamification is more than streaks, badges, leaderboards
- Claim: average app keeps 7% of users after 30 days. Top examples reach up to about 90% annual retention
- Three mechanisms stack, and the third locks in the first two

### 1. The Craving Machine (unpredictable rewards)
- Based on B.F. Skinner's variable ratio reinforcement (1930s): unpredictable reward schedules create the most compulsive behavior
- It is craving, not pleasure. Same idea as slot machines
- Duolingo: XP after each lesson is predictable and nice
- Finch (self-care pet app): bird goes on adventures, discoveries vary, personality traits evolve in ways you do not choose
- League of Legends: hidden MMR keeps matches near a 50% win rate, so progress is unpredictable
- Takeaways:
  - Keep most rewards predictable and transparent
  - Add controlled surprise (unexpected bonus, early milestone)
  - Do not make everything random
  - Track one system users obsess over (one visible measure of progress beats 20 scattered badges)

### 2. The Infinite Game (loss aversion, no finish line)
- Loss aversion: losing hurts about twice as much as the equivalent gain feels good
- Duolingo streak is a single counter. Streak freeze helps
- Diamond streak idea: streaks unlock diamonds (7 days, 42 days). Missing a day risks losing them. The freeze has to be earned
- Refuse terminal states: League of Legends resets its ranked ladder each season. Peloton has metrics that never cap (total classes, miles, output)
- Peloton claim: about 90% annual subscriber retention
- Takeaways:
  - Audit for "done" states. If users can finish your app, retention has a ceiling
  - Build streaks that compound into something, not numbers that just reset
  - Consider periodic resets that force re-engagement but keep earned status

### 3. The Invisible Scoreboard (social comparison)
- Humans compare themselves to others
- Strava: 180M registered athletes, segments ranked by time. Claim: Strava deleted 3.9M activities in 2025 and early 2026 because users gamed rankings (for example ebike rides as bike rides)
- Peloton: instructors become celebrities (parasocial bond), live leaderboards
- Social visibility turns engagement into identity. Quitting becomes publicly admitting you stopped
- Takeaways:
  - Make achievements visible to others
  - Build community dynamics, not just features
  - Design metrics as a mirror (users compare themselves)

### TLDR
- Craving machine: unpredictable rewards keep users chasing
- Infinite game: loss aversion and no finish line
- Invisible scoreboard: social comparison locks it in
- Difference between decoration and architecture: how the reward is structured, not what is rewarded

### Admin Panel Use (use sparingly)
- Admin tools serve operators, not engagement. Most of this does not apply
- Safe, useful parts: progress on setup checklists, milestone celebrations (first sale), visible goals
- Avoid manipulative loops (forced streaks, fake urgency) in a work tool


---


# PART 13: GAMIFICATION: 7 PATTERNS

## Video Notes: I Studied 500+ Gamified Apps (What Actually Works)

Source: Tim (designer, agency founder). Studies and figures are as stated in the video.

### Pattern 1: The PBL Fallacy (points, badges, leaderboards)
- The three mechanics every app adds first are also among the most documented failures
- LinkedIn retired its "Top Voice" gold badges in 2024 (badge chasing produced quantity over quality)
- Foursquare scrapped mayorships and badges in 2014 (drove check-ins, not the discovery the business needed)
- Google News removed its badge system
- Yu-kai Chou: PBL is the scoreboard of a game, not the game itself. Apps build the scoreboard and forget to build the game

### Pattern 2: Hyper-Local, Winnable Competition (Strava)
- 180M registered users, claim: about 1 hour of real activity per 2 minutes in the app
- Segments (user defined stretches of road or trail) create thousands of local micro competitions instead of one global leaderboard
- Winnability is the strongest predictor of competitive motivation
- Kudos (small social acknowledgments) raise future activity. Clubs grew 59% in 2024, 14 billion kudos in 2025
- Lesson: engineer the size of the competition instead of inflating empty metrics

### Pattern 3: The S-Curve Problem
- A 2025 study (Frontiers in Psychology, per the video) found gamification feature richness follows an S curve: more features help, then hurt
- Habitica (heavily gamified productivity app): all study participants had counterproductive effects. The game layer buried real productivity
- Stacking streaks, points, badges, challenges, and leaderboards may be past the peak

### Pattern 4: The Streak Trap
- Streaks shift from motivation ("I want to") to obligation ("I can't miss today") the longer they run
- Snapchat: a 2023 Belgian study of about 2,500 teens linked streak frequency to FOMO and problematic phone use. Regulators are watching (Nevada litigation in 2024, EU Digital Fairness Act proposal expected late 2026)
- Duolingo keeps streaks healthy with choice: users pick goal level and can buy a streak freeze
- Risky design: a streak users cannot pause, influence, or escape

### Pattern 5: Variable Reward Magnitude (anticipation)
- The gap between knowing a reward is coming and not knowing how big it is drives engagement
- Example: Gameblazers pack opening
  - Anticipation: tap a pack, unknown contents
  - Reveal: cards flip one at a time, each resets anticipation
  - Celebration: rare card triggers glow and haptics
- Streaks run on fear of loss. Variable rewards run on pull toward what is next. Different emotional engine, and the second recharges itself

### Pattern 6: Completion Drive (Apple Watch rings)
- Three rings (move, exercise, stand). Close all three to complete the day
- Based on the Gestalt principle of closure: an unfinished shape feels like it demands completion
- Claim: 49.5% behavior change in 160,000 people. Regular ring closers are 48% less likely to have poor sleep quality
- Works because it produces real world outcomes, not engagement theater

### Pattern 7: Competence vs Badge Theater
- A 2024 meta-analysis (Springer Nature, per the video): gamification improves perceived autonomy and relatedness, but has minimal effect on competence, the need most tied to lasting motivation
- Peloton: real time output, auto flagged personal records, a 100 ride badge that means 100 real rides. Users of social features work out 15% more often
- Chess.com ELO and Garmin training readiness do the same
- Build mechanics that show you got better at the real thing, not that you opened the app a lot

### Admin Panel Use
- Skip points and badges in operator tools
- If used at all: show real progress and competence (setup completion, time saved), not decoration
- Respect the S curve: fewer mechanics, more meaning


---


# PART 14: AVERAGE VS WORLD-CLASS UX

## Video Notes: The Gap Between Average and World-Class UX/UI Design

Format: the same screen designed at four levels (junior, mid, senior, staff). Two examples.

### Example 1: Food Delivery Restaurant List

#### Junior
- Right: showed food photos instead of restaurant logos (a photo shows what you are eating, a logo shows who sells it)
- Wrong:
  - Photos are 56 px, too small to create appetite. Reason: wanted six restaurants above the fold. "Above the fold" thinking is outdated, everybody scrolls. What matters is whether the first thing seen is worth continuing for
  - Filters and sort hidden inside dropdowns (17 options nobody sees)
  - No hierarchy (name 13 px, everything else 11.5 in one gray line)
  - Mixed shape language (4 px corners plus circle category images)

#### Mid
- Photos become wider rectangles, 3x wider, the biggest thing on the card
- Consistent rounded corners across the screen
- Better spacing, white space, and color care
- Hierarchy: name steps up, rating gets star and weight, rest drops back (list becomes scannable)
- Filters visible as chips

#### Senior
- Full width photos
- Category row switches from photos to a custom icon set (gives personality, stops food photos competing with each other)
- Quick filters plus a filter button and a sort button (where Zomato, Swiggy put them)
- Result count (example: 640 places) so users know how much they are browsing
- Layout switch: cards or compact list. When there is no correct default, give people control

#### Staff
- Search placeholder says what you can search (places, dishes, cuisines)
- Quieter, cleaner icons so the row stays out of the way of the food
- "Best match" label based on what is known about the user
- Name and numbers moved off the photo, so the card looks consistent whatever photo the restaurant uploads (Uber Eats builds cards like this)
- Note: none is finished. More time would improve every version

### Example 2: Home Search Filters (1,500+ homes)

Key point: filters are not just input forms. They help users narrow a huge set while they are still figuring out what they want. Requirements are flexible (maybe 2 bedrooms if 3 leaves too little, maybe +50k budget opens better options)

#### Junior
- Each filter on its own full page. Two filters took 7 taps
- Cannot see other choices while choosing one (decisions are connected)
- Results disappear when the filter opens
- Button just says "Show homes" (no idea if it will give 41, 4, or 0)
- Lesson: looks simpler, but the decision is not easier

#### Mid
- Filter opens as a sheet over results, all filters in one scroll
- Price: slider plus manual inputs (quick exploration and precision)
- Steppers for bedrooms and bathrooms are weak (slow to reach a known value, hide other options)
- Button shows the result: "Show 41 homes"

#### Senior
- Histogram behind the price slider shows how homes are distributed across prices
- Bedroom and bathroom options all visible, with "3+" (3 or more) as a meaningful default
- Icons for property types

#### Staff
- Histogram plus context: median price for 3+ bedroom homes, "459 of 1,557 homes fit your filters"
- Budget helper: user enters deposit, comfortable monthly payment, and interest rate. The product works out the price they can shop at and marks it on the histogram (users often do not know a max price)
- Each option shows how many homes it would return before choosing it
- Bedroom range selection (for example 2 to 4)
- Trade-off: more info makes the UI busier. Decide what truly helps the decision and what is noise

### Lessons
- Simplifying the look is not the same as making the decision easier
- Show live result counts and context before the user commits
- Do work for the user (calculate, suggest, default)
- Give control when there is no right default
- Understand WHY a designer chose something instead of copying screens

### Admin Panel Use
- Orders and products list filters: show live counts on buttons ("Show 41 orders"), keep results visible, show distributions for price or date filters
- Quick filter chips plus an advanced filter panel, sort next to filters
- Offer table density or card view switch
- Clear hierarchy in rows (name large, details quiet), consistent corner radius and icon style
- Search placeholder says what is searchable (orders, customers, SKUs)


---


# PART 15: UX PSYCHOLOGY: SIX PRINCIPLES

## Video Notes: The UX Psychology Behind Apps People Can't Stop Using

Six principles, each with a before and after. Statistics are as stated in the video.

### 1. Smart Defaults (fight decision fatigue)
- Blank forms make users decide on every field
- Columbia University jam study: 24 flavors, 3% bought. 6 flavors, 30% bought
- Claim: 70% to 90% of users never change default values. A default reads as a recommendation
- Fix: pre-select the most common choice in every field. Button shows results ("12 results waiting")
- User job shifts from "fill out" to "scan and adjust"

### 2. Goal-Gradient Effect
- Car wash study: card with 8 empty stamps vs card with 10 stamps and 2 pre-filled. Same 8 washes needed, but the head start group finished at nearly double the rate
- You choose where the starting line is
- Onboarding at 0% feels like standing still. Starting at 20% (account creation counted as step one) creates momentum
- LinkedIn profile strength meter never starts at zero
- Rule: never start users at zero. Count something they already did

### 3. Reciprocity
- Do not ask for signup before giving value (blurred results behind a lock feel like holding results hostage)
- Give a real but partial result (score, top issues, what passed), then offer the full report on save or signup
- Reciprocity (Robert Cialdini): giving first creates a pull to return the favor
- Examples: Costco samples, Spotify 30 days premium, Notion free use. Claim: free samples can raise purchases by up to 2,000%

### 4. IKEA Effect and Endowment Effect
- People value things more when they built them (IKEA effect) or feel they own them (endowment effect)
- A signup page with only email and password gives users nothing to lose
- Let users build first: name, title, color palette, card style. Button says "Continue", not "Sign up"
- Duolingo: language, goal, and first lesson before the signup screen

### 5. Loss Aversion
- Kahneman: losing is about twice as powerful as gaining
- "Upgrade" pitch with a "Maybe later" button has no weight
- Reframe: show what the user is about to lose (files by name, a countdown). Dismiss reads "I'll risk it"
- Related: status quo bias (people protect what they have)
- Note: use honestly. Do not fake urgency or threats

### 6. Contrast Effect (anchoring)
- The brain judges relative to what it just saw
- Protection plan at $50 a month alone feels expensive. Next to a $1,900 laptop with "just 2.6%" it feels small
- Restaurants: a $90 steak makes a $40 salmon look reasonable
- Rule: never show a cost in isolation. Control what the user sees first

### Summary
- Users do not decide logically
- Defaults feel like recommendations, the first number sets the anchor, a gift creates a debt, building makes it theirs, progress (even artificial) creates momentum

### Admin Panel Use
- Smart defaults in forms (currency, tax class, shipping profile, stock tracking on)
- Setup progress that starts above zero ("Account created" counts)
- Let new stores configure and preview before asking them to pay
- Show plan comparisons next to usage so cost feels in context
- Keep persuasion honest in a professional tool


---


# PART 16: PSYCHOLOGY OF PREMIUM APPS

## Video Notes: The Psychology of Premium Apps

Source: Tim (designer, agency founder). Studies and numbers are as stated in the video.

### The Problem: The Commodity Ceiling
- AI makes decent looking products, and everyone has the same tools, so products look alike ("the AI look", "box houses")
- That caps how much you can charge
- The brain has no premium detector, but quietly scores evidence that a product is good
- Pretty is not premium. Look gets you picked. Evidence of a good product gets you called premium
- Evidence lives in three places

### 1. The Part AI Leaves Out
- AI screens look right, but skip unglamorous parts: showing system status, undo, error recovery
- Claim: a 2026 study of five AI building tools found about a quarter of the reasoning never reached the interface. Researchers called it "design theater"
- Easy to take in means judged more kindly (processing fluency)
- Example (Undertone): after a mic test, users were told the session was too short and got nothing. A founder: "I was expecting anything instead of nothing"
- AI tools will improve, but competitors get the same data, so it becomes the new floor
- What stays yours: thinking through every state for your users
- Action: walk the core flow. Users should always know what just happened, be able to undo it, and know what to do next

### 2. Consistency Across Screens
- Teams review one screen at a time, but users live in screen 80 next to screen 1
- AI can spin up a screen in a minute, so it is easy to get 80 screens that disagree
- York 2009 study: moving a navigation bar from left to right more than doubled time on page, and slowed people on later pages. People noticed the change but said it did not slow them much
- Users are bad at telling you how much something slows them. Data may not show it either
- Example (Undertone): out of sessions showed two different generic screens. Fix: one pattern with a "2 of 2 sessions used" badge, a clear line, and the refresh date
- Edge shows up in hundreds of small decisions that no component library or AI model gives you
- Action: use your product for an hour like a real user. Write down every spot where it stops feeling like one product

### 3. Failure Moments
- Chrome offline dinosaur game (2014): a failure turned into something enjoyable (about 270M plays a month, 4 years after launch)
- Service recovery paradox (2007 review): when a failure is handled very well, people can end up as happy as if nothing went wrong, or happier
- Example (crypto card client): declined payment now shows an alert to check balance with a contact support button. With other design moves, claim: new accounts up 60%, money loaded up 79%
- Claim: in a 2018 survey, about a third of people leave after one bad experience
- Action: break your product on purpose (turn off Wi-Fi mid flow, fail a payment, empty every list). Design those states as carefully as success screens

### Takeaways
- Premium is how it feels to live in the product, not only how it looks
- Cover every state: loading, empty, error, offline, limit reached, success
- Keep patterns identical across screens
- Make the worst moments the most reassuring

### Admin Panel Use
- Full state coverage for every table and form (loading, empty, error, partial, offline, permission denied)
- One pattern for each recurring situation (limits reached, no results, failed save)
- Error recovery with next steps and a support link, not just "Something went wrong"
- Undo for destructive actions and clear confirmation of what just happened


---


# PART 17: HUMAN FACTORS IN DESIGN

## Lesson Notes: Understanding Human Factors (Psychology in Design)

Source: a UX course lesson on psychology in design. The pasted text repeated the same lesson several times, so it is merged here. Summarized in my own words.

### What "Human Factors" Means
- The human factor is the range of variables people bring to their interactions with a product
- Nearly everything is designed to fit humans (from pants pockets to electric cars), but this was not always the case

### Short History
- Before World War I: the goal was to fit the human to the machine
- With military aircraft, untrained soldiers had to learn to fly. Aviation psychology appeared, and designers tried to shape machines to fit people. Technology was not yet good enough
- World War II: so many people were needed that specific people could not be picked for specific tasks. Pilot skill varied widely, so the plane had to adapt to the pilot, and by then the technology could do it
- Lesson: people are not programmable robots. Design must adapt to people, not the other way around

### Common Human Factors That Shape Design
- Impatience
- Limited memory
- Need for analogies
- Limited concentration
- Changing needs
- Need for motivation
- Prejudices
- Fears
- Making errors
- Misjudgment

### Example: TL;DR in Email
- A short summary at the top of a long email respects:
  - impatience
  - limited concentration
  - need for motivation
  - limited memory
- Small design choices can answer several human factors at once

### Psychological Concepts
#### Mental Models
- Internal maps that let people predict how something will work
- Door example: you expect it to open and let you leave the room
- A mental model breaks when reality contradicts the expectation (an open door with a brick wall behind it)
- Design implication: match what users expect. When you break a pattern, you break their model

#### Feedback Loops
- The result a user gets at the end of a process
- Light switch example: the light comes on (positive feedback) or nothing happens (negative feedback)
- The more positive feedback users get, the more they expect positive outcomes. Same for negative
- Design implication: always confirm whether an action worked or failed

### Turning Limits Into Opportunities
- Human factors also open chances for better experiences
- Example: brands that bring back classic packaging use nostalgia to connect emotionally. Something you cannot do with robots
- Note: the lesson ends by announcing the next topic (psychological principles that act on the subconscious). That part was not included

### Connects To
- Mental Model, Cognitive Load, Working Memory, Selective Attention, Miller's Law (file 05)
- Feedback and states, micro interactions (files 07 and 16)
- Smart defaults and loss aversion (file 15)

### Admin Panel Use
- Impatience: fast responses, bulk actions, keyboard shortcuts
- Limited memory: keep filters and context visible, show recently viewed items
- Limited concentration: one primary action per screen, hide advanced options
- Need for analogies and mental models: use familiar admin patterns and operator vocabulary
- Errors: prevent them (validation, confirmations for destructive actions), then make recovery easy (undo)
- Motivation: show setup progress and clear next steps
- Fears: reassure on high-stakes actions (refunds, price changes, publishing) with clear previews and confirmations
- Feedback: every save, delete, or failure gets a visible confirmation


---


# PART 18: PSYCHOLOGY PRINCIPLES IN DESIGN

## Lesson Notes: Psychology Principles That Influence Design

Source: a UX course lesson, the follow up to the human factors lesson (file 17). Summarized in my own words.

### Opening Idea
- The human factor is not always as simple as low concentration or needing motivation
- People constantly link what they think with what they see
- Example (as presented): a 2005 study of Olympic combat sports, where athletes are randomly given a red or blue uniform. Red wearers won a statistically higher share of matches
- The study's explanation: people associate red with dominance and aggression, which may put red wearers in a stronger mindset
- Caveat: that study is about contest results, not about people "preferring red to blue". Later research on the red effect is mixed as far as I know, so treat it as an illustration, not a design rule

### Principle 1: Von Restorff Effect (Isolation Effect)
- Among similar objects, the one that differs is the one most likely to be remembered
- Analogy: spot the difference puzzle with three cows. Two spotted cows and one plain cow. The plain cow is remembered
- UX use: call to action (CTA) buttons look different from other buttons so they stand out
- CTA: a visual prompt that tells the user to take action
- Example: the Start button on Google Maps is bright blue on a white background

### Principle 2: Serial Position Effect
- People remember the first few and last few items in a list. Middle items blur
- UX use: most apps put the most important actions at the far left or far right of the top navigation

### Principle 3: Hick's Law
- More options means longer decision time
- Analogy: the potato chip aisle (brand, ridged or kettle cooked, flavor, and so on)
- The lesson says decision time increases in proportion to choices. Strictly, the law describes a logarithmic increase, so the point is the direction, not an exact ratio
- UX lesson: more choices can make decisions harder, even if it feels like more value

### Ethics
- Use psychological principles ethically
- Encourage users, do not exploit them
- Empower users, do not overpower them
- With psychology, creativity, and empathy, a limitation can become a benefit

### Next Topic in the Course
- Ideation phase of the design process

### Connects To
- Von Restorff Effect, Serial Position Effect, Hick's Law (full entries in file 05)
- Smart defaults and loss aversion (file 15)
- Ethics note on persuasion (files 12 and 13)

### Admin Panel Use
- One visually distinct primary CTA per screen (for example "Save product" or "Publish")
- Secondary and destructive actions styled differently, so they are not mistaken for the primary one
- Put the most used nav items at the top and bottom of the sidebar, less used in the middle
- Limit visible options (bulk action menus, filters, settings), hide advanced options behind progressive disclosure
- Keep persuasion honest: no manipulation in a professional tool


---


# PART 19: REALTIME COLORS WORKFLOW

## Video Notes: A Faster Way to Choose UI Colors (Realtime Colors workflow)

Source: video by the creator of the Realtime Colors tool (realtimecolors.com). Tool features may have changed since the video, so check the site. Summarized in my own words.

### The Problem
- Typical story: a client asks for a "fun, cool, woody purple". The designer collects inspiration, builds mood boards, spends hours on a palette, builds the UI and components, and the client rejects it
- Color work is slow: search, ideate, justify, test, then code
- Colors also look different on desktop vs phone because of screen calibration
- The idea: see your own colors live on a real looking site, on any device, and decide right away

### Step 1: Test Colors Live
- Set the text color and background color first, using neutrals (light or dark mode)
- Add primary button color, secondary button color, and accent
- No specific colors in mind? Press randomize or the spacebar to generate random palettes
- Enter any color to see 9 palettes generated from 9 color schemes, each showing combinations with your main color
- Use the eyedropper to pick colors from the suggestions
- You can also pull colors from a photo you plan to use on the site
- Generate themes fast (what would this look like with a dark blue theme, dark green theme, or light orange theme)

### How Palette Schemes Are Made (HSL wheel)
- The HSL color wheel: each degree is a hue. A hue can be made lighter or less saturated
- Schemes use patterns from one base color:
  - Monochromatic: one hue with different lightness and saturation
  - Analogous: adjacent hues
  - Complementary: the opposite hue
  - Shades: darker versions of the main color
- Split complementary, square, and compound schemes usually give the most vibrant results
- Use one palette or combine several

### Step 2: Export
- Download palette and codes
- Share a link (open the same page on another device)
- Import into Figma with the plugin (paste the address)

### Step 3: Design With the Colors
- In Figma, make color styles from the imported swatches (click the square, then the style icon, plus, name it, save)
- Apply the style from the library. Changing a style updates every element that uses it

### Step 4: Code With the Colors
- Create CSS variables at the top of the stylesheet, name them, and apply them to elements
- Pick the format that fits the job:
  - HEX: short and easy
  - RGB: easy to add opacity
  - HSL: easy to make lighter or darker (hover and other effects)
- Themes: define each theme's variables in CSS, then use a small JavaScript function with conditions to switch themes

### Using the Palette in the Design: 60-30-10
- 60% neutral (for example background), 30% secondary color, 10% accent
- With more than three colors, divide each share among them

### Color Psychology (as presented)
- Yellow: optimistic, energetic
- Blue: trustworthy
- Purple: sophisticated
- Orange: innovative
- Black: elegant
- Green: hopeful
- Red: excited
- Check that your colors give the impression your industry needs (imagine a crypto site with the wrong feel)
- Note: color associations vary by culture and context, so treat these as starting points and test with your real audience

### Takeaway
- Instead of being asked to design a palette from nothing, ask clients to show you what they want, and test it live

### Admin Panel Use
- Define colors as CSS variables or design tokens from day one (primary, secondary, accent, neutrals, semantic colors)
- Support light and dark themes by redefining the same variables per theme
- Test the palette on real screens and on a phone, not only on the design file
- Use the 60-30-10 split to keep admin screens calm (mostly neutral, one accent for the main action)


---


# PART 20: COLOR THEORY IN UI DESIGN

## Video Notes: Color Theory in UI Design

Source: a lesson from a UI design course. Summarized in my own words, with two small corrections noted below.

### RGB and HEX
- On the web, colors are made with RGB (red, green, blue), an additive model: you add light to black
- Each channel goes from 0 to 255
  - RGB 0, 0, 0 is black (no light)
  - RGB 255, 255, 255 is white (all light)
  - Example: RGB 59, 89, 145 is a blue (the video calls it Facebook blue). Mostly blue, with red and green adjusting its quality
- HEX is the same value written in hexadecimal: a hash followed by 6 characters, 2 per channel (red, green, blue)
  - Example: #3B5991 is 59, 89, 145
- Shorthand: repeated pairs can be shortened (#000 for black, #FFF for white, "EF" for #EFEFEF)
- Online converters can switch between HEX and RGB

### Warm and Cool Colors
- Warm colors have more red and yellow: warmth, passion, boldness. Strong reds can feel aggressive, which is why red is common for errors
- Cool colors have more blue: ice, winter, night. Can suggest sadness, loneliness, or fear
- Cool colors can also be positive: blue suggests seriousness and professionalism (used by LinkedIn, Facebook, and old Twitter)
- Designers talk casually about "adding warmth" or "cooling down" a palette

### Tints and Shades
- Tint: a color plus white (lighter)
- Shade: a color plus black (darker)
- Tints and shades create monochromatic palettes
- UI use: start from a primary color (for example the primary button), then use tints (white layered on top, by percentage) for things like active row states or text on light backgrounds. This avoids flooding users with deep, bold colors

### Hue, Saturation, Lightness (HSL)
- Hue: the position on the color wheel (how a color relates to red, orange, yellow, green, blue). "Bluish green" describes a mix of hues
- Saturation: intensity. More saturated means less gray. Desaturated moves toward gray
- Lightness (also called value or tone): perceived brightness compared with pure white
- Correction: the lesson says "light blue" and "dark green" describe saturation changes. Those words describe changes in lightness, not saturation
- Raising lightness changes neither hue nor saturation

### The Color Wheel
- A basic wheel has 12 standard colors. Each slice is a family of colors reached through saturation, tints, shades, and mixes of neighbors
- Combinations are practically limitless. Think in terms of one primary color plus a few supporting colors

### Five Traditional Color Schemes
- Monochromatic: one hue with variations
- Complementary: opposite hues on the wheel
- Analogous: neighboring hues
- Triadic: three hues evenly spaced
- Tetradic: four hues
- Non traditional options exist (double split, square, compound)
- For UI design, complementary and monochromatic are the ones most often used
- You can also build a custom scheme that does not follow these patterns

### Tools Mentioned
- Canva's color wheel: pick a scheme type, adjust hue, saturation, and lightness, and get hex values
- Adobe Color: explore and generate palettes, including non traditional ones
- Coolors: generate palettes, browse trending ones, search by keyword (for example "organic"), copy hex values
- Colordot-style tools: build palettes by hand (moving across changes hue, moving up and down changes value, scroll changes saturation)

### Admin Panel Use
- Build the palette from one primary color, then create a scale of tints and shades for backgrounds, hover, pressed, and selected states
- Adjust in HSL so lightness and saturation changes are predictable
- Use warm colors (red) for errors and destructive actions, cool blue for trust and primary actions
- Stick to monochromatic or complementary schemes for a calm, professional tool
- Store everything as tokens (HEX or HSL values in variables)


---


# PART 21: COLOR FUNDAMENTALS AND MODELS

## Video Notes: Color Fundamentals, Models, and Harmony

Sources (merged): "Beginning Graphic Design: Color", "How To Use Color: Color Basics", and the first half of "Super Practical Guide to Color Theory, Color Models and Perfect Color Palettes". Summarized in my own words.
Overlap with file 20 (color theory in UI design) is intentional. This file adds models, levers, and common mistakes.

### The Basics
- Primary colors in school: red, yellow, blue. Mixing gives orange, green, purple, and in-between shades (red-orange, yellow-green)
- All together they form the color wheel
- Every color has three ingredients:
  - Hue: the color itself (red, green, violet)
  - Saturation: intensity (think of spiciness). Too much looks harsh, too little looks dull, almost gray
  - Value (brightness): how dark or light, from black to white

### The Levers: Hue, Tint, Tone, Shade, Temperature
- Hue: the dominant color family. White, black, and gray are not usually called hues
- Tint: a hue plus white. Lighter, but not brighter
- Tone: a hue plus gray. Tones are usually pleasing to the eye: subtle and sophisticated. Pure bright colors feel childlike or primary
- Shade: a hue plus black. Same hue, darker
- Temperature:
  - Warm (more red and yellow): passion, coziness, energy. Called active colors, they draw attention
  - Cool (more blue and green): freshness, calm, stillness. Called passive colors, they recede
  - A soft warm color can play a passive role, a vivid cool color an active one

### Color Models
- CMYK: subtractive mixing, for print. Inks cover the white page and reduce reflected light. Mixed together they approach black
- RGB: additive mixing, for screens. Light is projected. All at full brightness gives white, all off gives black
- HSB (or HSV): hue (0 to 360 degrees on the wheel), saturation (dull to rich), brightness (closer to white or black). This is what most design apps show, and the model this source recommends for UI work
- Switch to HSB in Figma by clicking the color swatch and toggling the format (next to HEX). In Sketch, use the drop down next to the hex value
- Not all CMYK and RGB colors map to each other

### Color Harmony Formulas (starting points, not strict rules)
- Monochromatic: one hue with different saturation and brightness. Guaranteed to match
- Analogous: neighbors on the wheel (reds and oranges, or blues and greens)
- Complementary: opposite sides (blue and orange, red and green). Add lighter, darker, or desaturated tones to avoid a too simple look
- Split complementary: the two colors on either side of the complement. Same contrast, more colors to use
- Triadic: three evenly spaced colors (a triangle). Striking, especially with primaries or secondaries, so use with care
- Tetradic: two complementary pairs (a rectangle). Works best when one color dominates and the rest are accents
- Play with the palette and make your own interpretation

### Why Colors Often Look Bad (3 reasons)
1. Too many colors. You do not need every spice in the rack
2. Too much saturation. If everything is at maximum intensity, nothing stands out (like every instrument at volume 11)
3. Not enough contrast. Contrast between values leads the eye and creates hierarchy

### Quick Tests and Fixes
- Contrast check: convert the design to black and white. If most colors have similar values, the design is hard to read and the eye does not know where to look
- Vibrating colors (colors that seem to shimmer side by side): tone it down by adjusting lightness, darkness, or saturation of one color
- Readability: color does not have to be everywhere. Neutrals (black, white, gray) balance a design so color stands out when used
- Small accents can use a bit more saturation (a small flourish is fine)
- Global tweak: cool the shadows slightly and warm the highlights to unify a piece

### Tone and Mood
- Every color sends a message. Pick a palette that fits the project's tone
- Bright colors often feel fun or modern. Desaturated colors often feel business-like
- Context changes this, so color is flexible
- Find inspiration in advertising, branding, and famous artworks. Use web resources to browse or generate palettes. Taking inspiration and making it your own is normal

### Admin Panel Use
- Work in HSB or HSL so lightness and saturation changes are predictable
- Business tools usually suit desaturated, tonal palettes with small, vivid accents
- Run the grayscale test on every screen to check hierarchy
- Warm colors for attention (alerts), cool for calm backgrounds and structure


---


# PART 22: COLOR PALETTE BUILDING METHODS

## Video Notes: Building Color Palettes (methods, categories, tools)

Sources (merged): "Make Hundreds of Color Palettes from 1 Color", the second half of "Super Practical Guide to Color Theory, Color Models and Perfect Color Palettes", "UI Design: How to choose colors and color palettes", and the color meaning and palette tool parts of "How to Use Colors in Web Design" (episode 7). Summarized in my own words.

### Method A: Many Palettes From One Color (hue shift arc)
- Disclaimer from the creator: a fun trick, not a replacement for learning color theory
- Steps:
  1. Pick a starting color that is not too saturated and not too dark, so there is room to move
  2. Imagine the color picker square. Draw an arc from the top left to the bottom right through your color. Brighter colors have less saturation, darker colors have more
  3. Make at least 4 lighter colors by moving up and left along the arc, and nudging the hue a bit each time (for example red toward orange then yellow then green)
  4. Make at least 4 darker colors by moving down and right along the arc, and nudging the hue the opposite way (for example red toward purple)
  5. Do not make dark colors too dark or too saturated, or they go black
  6. Add more layers of value: take the top third, raise lightness, lower saturation (pastel territory), nudge hue slightly one way. Take the bottom third, make it darker, add saturation, nudge hue the other way
  7. Build palettes by pairing a bright color, a darker color, a neutral, and optionally a very dark color (for example complementary red and green plus a neutral and a dark)
  8. Try soft palettes (low contrast) and high contrast palettes (for example deep purple with bright yellow orange plus a bright neutral)
  9. Expand a palette you like by repeating the exercise on its colors
- Bonus trick: put a solid, bright, saturated color layer over the swatches and set the blend mode to Overlay to get a whole new set of variations

### Method B: Six Color Categories With HSB Ranges
- Idea: stay inside one category (or pair one category with neutrals), keep saturation and brightness in a range, and only change the hue. The palette stays balanced
- Ranges below are this creator's own heuristics, not an industry standard
- Jewel tones (rich, regal, luxurious: sapphire, ruby, amethyst, emerald): saturation about 73 to 83, brightness about 56 to 76
- Pastel tones (soothing, pale: pink, mauve, baby blue, mint): saturation about 14 to 21, brightness about 89 to 96
- Earth tones (clay pigments, nature, muted: umber, ochre, sienna): saturation about 36 to 46, brightness about 36 to 77
- Neutral tones (black, white, beige, grays, near neutrals like brown and tan): saturation about 1 to 10, brightness about 70 to 99
- Fluorescent or neon tones (very bright, very saturated): brightness about 82 to 100. The saturation range in the transcript was garbled, so treat as very high
- Shades (black, white, grays): saturation 0, brightness 0 to 100
- How to apply: set the first swatch to the top of the range, copy that color to each next swatch, and only slide the hue. Try the other end of the ranges too
- Categories can be combined (pastel plus earth, jewel plus pastel)
- Common UI combinations: a main category plus neutrals and shades. Shades plus pastels, neutrals plus earth tones, and fluorescents plus shades (dark or light designs) are common

### Method C: Design an Interface With One Hue
- Source: UI Design color palette lesson. Claim: most apps can be designed with one color, maybe two
- Guidelines:
  - Follow color harmony formulas
  - Make palettes scalable and additive: multiple shades of gray and low saturated colors, and a systematic pattern you can extend (each hue has a mini palette)
  - Tint grays and blacks with a hint of your brand color. Pure black and gray can feel harsh
  - Contrast matters more than the colors you choose. It creates hierarchy and supports accessibility
- Contrast standards: WCAG 2.0 has conformance levels A, AA, AAA. AA is widely treated as the industry standard
- Steps:
  1. Choose the base (primary or dominant, usually brand) color
  2. Choose nearby swatches by changing only saturation or brightness, not hue
  3. Choose your darkest color and several grays by dragging saturation toward gray
- Darker variation: increase saturation, decrease brightness. Lighter variation: lower saturation, raise brightness

### Color Meaning and Culture (from the web design course)
- Know what each color means before choosing, so choices are rational and explainable to clients
- Nature based associations: green is nature, blue sky suggests optimism and health
- Cultural associations: red often means love. In Western culture black is mourning, in many Eastern cultures white is
- Use a color psychology reference site to get words to explain your color choices to clients
- Choose by need of the site, content type, and audience

### Harmonies and Palette Tools
- Adobe Color: pick a harmony (triad, complementary, split complementary and so on) and see combinations on the wheel. Also extracts a palette from an image (useful for product photos or a location)
- Coolors (coolors.co): generate and browse palettes, search by keyword, copy hex values
- Colorable: test text and background contrast pass or fail
- Canva color wheel and similar tools (see file 20)
- Other generators and live preview tools: see files 19 and 25
- Referencing palettes from other designers' work is a legitimate way to build your sense of color (copy the palette relationship, not the design)

### Admin Panel Use
- Start from the brand color. Generate lighter and darker steps by changing saturation and brightness
- Tint your grays with the brand hue for a cohesive neutral scale
- Keep one category (for example tonal or earth) plus neutrals for a calm look
- Check contrast at AA minimum
- Check cultural color meaning for each market (Arabic markets may differ from Western associations, so validate with real users)


---


# PART 23: COLOR RATIO: 60-30-10

## Video Notes: The 60-30-10 Color Ratio

Sources (merged): "How To Balance Your Color Palette: The 60-30-10 Rule", "How to Apply a Color Palette to Your Design", and the combining colors part of "How to Use Colors in Web Design". Summarized in my own words.

### The Rule
- Primary color about 60% (the hero, used the most)
- Secondary color about 30% (about half as much, still clearly visible)
- Accent color about 10% (the wild card, for attention)
- It is a starting point, not a hard and fast rule. It comes from interior design and fashion
- White and black are colors too. Using them is a decision, not a default
- It connects to contrast and hierarchy in layout: something big, something medium, something small. Color follows the same logic

### Applying It to Web Design
- Background can be the secondary color if you want it light, headers can use another palette color
- Accent (10%) goes to calls to action: buttons and things that pop up and need attention
- Keep variations of the same color grouped by ratio (for example all the cool colors in the 60 group, warm cream near them, and two purples as accents)

### Worked Method (from the palette application video)
1. Group the palette: neutrals as primary, a blue as secondary, vivid pink and yellow as accents
2. Build a visual ratio bar. Use a round width (1000 px): primary 600 px, secondary 300, accent 100
3. Decide which color is the background. Chances are one of the primary or secondary colors will be the background because they appear the most
4. For each background, test which type colors are legible (big copy, links, buttons)
5. Write pairing rules, for example:
   - Cream or ivory background: dark or black type, pink link or button
   - Black background: ivory type, yellow or pink accents
   - Bright blue background: ivory or white type, yellow accent works better than pink (pink and blue vibrate against each other and fight for attention)
6. Accent colors are for calls to action. Do not use them as large backgrounds or decoration, or you dilute them
7. Buttons: use an accent color, not a primary color (primary colors appear everywhere, so a button would not read as special)
8. A very high contrast menu bar can be overbearing. Use the secondary color for it
9. Illustrations: simplify to primary and secondary colors plus a small touch of accent. Do not use the accent that you reserved for the main button
10. Recap: every color needs a purpose. A ratio plus pairing rules makes the palette work almost anywhere

### Example Observed
- A mid century poster used about 60% white, 25% yellow, 10% red and green, 5% blue and black. A lot of color works because each is used sparingly

### Practice Idea
- Create your own palette, then apply the 60-30-10 ratio to a composition of images and shapes to learn the feel

### Admin Panel Use
- Mostly neutral surfaces (60), brand color for navigation and headers (30), one accent for the primary action and key indicators (10)
- Do not use the accent color for decoration or secondary buttons
- Write the pairing rules per background (light, dark, brand colored sidebar) and reuse them


---


# PART 24: UI COLOR SYSTEM ROLES

## Video Notes: Organizing Colors for a UI Project (color roles)

Sources (merged): "How I Organize Colors for a UI Design Project" and "UI Design: How to Choose Colors for Complex Map Data". Summarized in my own words. Tool names in the videos (design system managers) may be outdated, so use any design system or token tool you prefer.

### Part 1: Organizing Colors by Role

#### Brand colors
- If a brand palette already exists, treat it as locked. Pull from it and use it correctly rather than altering it

#### Layout colors (backgrounds, foreground, title, subtitle, body text)
- Test whether the primary brand color works on both a light and a dark background. If yes, it is versatile enough to be a layout color
- Low contrast neutral:
  - Light side: a very light gray, just enough to see. Good for sidebars and form fields
  - Dark side: a dark color that subtly contrasts with the dark background
- High contrast background colors: the highest contrast pair. White does not need to be pure #FFFFFF, black does not need to be pure black
- Reduced versions: a dark gray on the light side that is not as dark as the dark background, and a lighter shade on the dark side that is not as light as the light background
- Crossover trick: the low contrast neutrals from one side become the reduced high contrast text color on the other. This saves colors (no extra shades of gray) and gives you subtitle and body text colors

#### Denotive (semantic) colors
- Red for errors. If the brand color is red, do not reuse it for errors (it would make the brand feel like failure)
- Green for success. If the brand is green, reusing it for success is fine
- Use one color that works for both light and dark where possible
- Disabled state is different: low opacity means lighter on light backgrounds and darker on dark. Use two distinct grays, one per theme
- Disabled content must still be readable (accessibility). People use many screens and have different vision

#### Interactive colors
- Use as few as possible. Ideally one primary interactive color for anything people can click or touch (it can be the brand color)
- Reason: cognitive overhead. Consistency means users learn once
- Make a lighter and a darker version for hover or tap states, and an even lighter and darker version for rollover and pressed states
- Naming convention: use plus and minus steps (+1, -1) around the middle value so anyone can find the base shade quickly in a design system

#### Order of work
1. Brand colors
2. Layout colors
3. Denotive colors (a necessary evil)
4. Interactive color (one color with shades)

### Part 2: Choosing Colors Under Constraints (map data)
- Situation: a legacy legend of five colors that cannot change (users already know them from other software). Task: pick five border colors that work with each
- Heuristics behind keeping the legend: recognition over recall, and consistency and standards. Match the interface's conceptual model to the users' mental model
- Method:
  1. Recreate the existing colors as swatches
  2. Build every permutation (5 fills by 5 borders) to see all combinations. This avoids surprises later and lets others test, including people who see color differently
  3. Process of elimination: remove colors too close to the legend (red, orange, yellow, light blue, dark blue)
  4. Keep black reserved for system or dynamic content, not user controlled data
  5. Pick the opposite of the legend's attributes: the legend was warm and moderately saturated, so choose colder and higher luminosity colors
  6. Check each candidate on all five fills and raise luminosity if it disappears on one
  7. Keep borders at a similar saturation and luminosity so they "speak the same language"
  8. Make borders different enough from each other to tell apart in the legend
- Result in the video: green, purple, teal blue, brown, pink borders
- Lesson: have a method (start from what you know, then eliminate and test) instead of guessing

### Admin Panel Use
- Define tokens by role: surface and text (layout), success, error, warning, info and disabled (semantic), and one interactive color with hover and pressed steps
- Keep one interactive color across the whole panel
- Do not reuse a brand red for errors
- Disabled states in both themes must stay readable
- For charts and status color coding: test all combinations, include color blind checks, and keep chosen colors at similar saturation and luminosity


---


# PART 25: COLOR IMPACT AND RAPID SCHEMING

## Video Notes: Why Color Matters, and Rapid Color Scheming

Sources (merged): "Impact of Colors on UX and Usability", "Bad at Picking COLORS? RAPID Color Scheming", and "UI Design Color Palette Generators". Summarized in my own words.

### Why Color Matters (impact on UX)
- First impressions are visual. Claim from a color research source: people take about 90 seconds to form an impression of a product, and 62% to 90% of that judgment rests on color alone (a widely repeated figure, not verified here)
- Brand consistency: big brands use color across all devices and apps
- Emotional and psychological influence on users
- Usability:
  - A prominent main call to action invites a click
  - Navigation: color shows which folder or item is selected (for example inbox in an email app)
  - Error, info, and success messages are conveyed by color
  - Removing color from an interface often makes it hard to understand
- Buying decisions: product images, backgrounds, and colors shape perceived value (large brands choose them carefully)
- Readability and accessibility: poor contrast means users cannot read the content
- Color helps tell stories and show information architecture

### Rapid Color Scheming (workflow)
- Take a finished UI layout, duplicate it, and test several palettes quickly from a palette library
- Steps:
  1. Pick a palette. Click a swatch to copy its hex
  2. Background: use a palette color, but adjust lightness slightly if it is too bright or too dark
  3. Text: white or black, whichever contrasts best
  4. Sidebar: pick another palette color or a nearby value
  5. Containers or panels on the background: use the same background color, a little darker or lighter, very subtle
  6. Accents: use a palette color for icons, headings, call to action buttons, and borders
  7. You rarely need more than 1 or 2 colors from a palette
  8. Check contrast (use a contrast checker, and adjust lightness if a color does not pass)
  9. Remove unwanted opacity that makes things look off
  10. Prototype the variants and link them to compare how the interface changes
- Very bright backgrounds hurt the eyes. Move them in lightness
- Wild palettes can be a fun "choose your theme" option, but are not always right for the main brand
- Tip from the video: keep the palette window pinned on top while working

### Palette Generators That Show Color in Context
- Problem with many generators: seeing colors in isolation is different from seeing them in your real UI
- Happy Hues: preview pre made palettes in a real page design (header, body text, buttons, illustrations), copy hex for each element, and read the theory and psychology behind each palette
- Use generators as a starting point and keep studying color theory

### Admin Panel Use
- Preview candidate palettes on real admin screens (table, form, sidebar) before committing
- Use subtle lightness shifts for panels, cards, and sidebars on the same background hue
- Always run a contrast check on text, buttons, and badges
- Prototype light and dark variants side by side


---


# PART 26: SPACING SYSTEMS IN UI DESIGN

## Video Notes: Spacing Systems in UI Design

Sources (merged): a recorded one-on-one design session on spacing (from a fintech app designer) and "Mastering Spacing in UI Design" (the Outside In method). Summarized in my own words. All numbers are the creators' preferences, not standards, and depend on font, line height, and content.
Related: file 08 (whitespace basics) and file 07 (grid and spacing fundamentals).

### Core Principles (both videos agree)
- Choose a spacing system, adopt it, and stick to it. It lets you decide quickly and ask fewer questions
- An 8 pixel grid is a common base: use multiples of 8 (or 4 for small gaps). Use the same base for spacing, corner radius, and type sizing
- A column grid does not tell you how to space things. A spacing scale does
- Systems differ per app and per company design system. Your taste will adapt to where you work
- Spacing shows relationships (proximity). Elements inside a group sit closer than the gaps between groups
- Embrace white space, but not so much that grouped things stop feeling related
- Changing one spacing value affects how the whole screen looks, so always check the full screen

### Method 1: Bottom Up (component first, then sections)
1. Turn off the Figma "vertical trim" feature. Engineers implement text with font size and line height, so design with line height included
2. Start with a list item. Its padding depends on font size, gap between title and subtitle, and how compressed or open you want it. Common values: 12, 14, 16. Test with long (two line) titles too
3. Section title next to list items: if the font sizes are similar, you can keep the same padding. Larger line height means you need less padding, smaller line height means more
4. Navigation bar height: guidelines (Material, Apple) often say about 56 px. It is a guideline, not a rule (some apps use less). Padding inside a search bar depends on the bar's height: taller bar, less padding. Prefer multiples of 4
5. Use the elimination method: start with a larger value and reduce it until it looks right
6. Judge by optical alignment, not pixel values. Match the visual gap inside a card to the visual gap between the card and neighbors. Symmetry helps
7. Duplicate the screen and compare variants side by side (for example 12, 16, 20, 24) before choosing
8. Group components into sections, then set the gap between sections
9. A system emerges. Example from the session: inside components 12, between sections 16, top bar to content 8
10. Complex components (borders, shadows, multiple font sizes) need more internal padding than a list item. Example: 12, then 16, then 20 worked, 24 felt too much and matched nothing else on screen

#### Container rules
- List items have no visible background, so they need internal padding
- A container with a visible background or border (cards) should have no extra outer padding. Put the gaps between sections instead. This keeps the design system simple and easier to update
- Keep the first element right under the status bar at zero outer gap. Create visual breathing room with padding inside that element, so bounding boxes touch but the content looks spaced
- Text boxes include invisible line height. Count it when judging space
- When two elements with visible boundaries touch (card and disclaimer), pick one gap (example: 16). Increase the gap until the disclaimer reads as part of its card and not the next section
- Beginners should stick to the main principles. Break the rules only when you can judge the effect

#### Turn rules into tokens
- Name tokens by purpose, not only by value. Example: "section padding 16" and "container padding 16" are two tokens even with the same value, because they have different uses
- Do this after reviewing 10 to 15 core screens
- With a small set of values (for example 8, 12, 16) you rarely need anything else
- Section gaps are the largest spacing. Elements inside a section must be tighter than the section gap (proximity)
- Author preferences: 24 minimum for section gaps, inside sections 12 or 16. A fintech app used 32 for section padding

### Method 2: Outside In (top down)
Start from the outermost container and shrink as you move inward. Five groups:

| Level | What it is | Example value |
|-------|------------|---------------|
| Outer wrapper | Padding around all content | 24 to 30 (24 fits an 8 px grid) |
| Containers (sections) | Gaps between sections | 32 |
| Groups | Heading to content, spacing between items of a group | 24 for heading to content. Gaps between items slightly less than heading to group |
| Cards or rows | Internal padding | 16 (inner content gaps 8, 6, or less) |
| Elements | Tags, buttons, small items | 8 horizontal, 6 between regular elements |

- Spacing decreases as you go inward (24, then 16, then 8, then 6)
- The heading is closer to its cards than to the previous section, which shows they belong together
- Auto layout in Figma makes this much faster

### Hard Rules From the Second Video
- At least about 6 px between neighboring elements (1 px between a badge and its text looks cluttered)
- Tappable buttons spaced roughly 12 to 42 px apart depending on button size (as stated in the video)
- Embrace white space, but do not disconnect items so much that groups and relationships disappear

### Admin Panel Use
- Set tokens: outer padding, section gap, heading to content, card padding, element gap. Reuse them on every screen
- Dense tables and filters: smaller component padding, but keep the section gap larger than the gap inside a section
- Form: field to label gap smallest, field to field medium, section to section largest
- Cards with borders: no extra outer padding, use section gaps instead
- Compare 2 to 3 spacing variants side by side before committing
- RTL: use logical spacing (inline start and end) so spacing mirrors correctly


---
