# PaceHaus website teardown

All pages in Appendix F were read on 2 Dec 2026 by plain HTTP fetch (no login, no sign-up). Raw text: research/raw/site/. The blog topic pages were not read one by one; the blog index was. app.pacehaus.com/get-app only has store links.

## 1. Summary
- For: social media agencies running several client accounts, in English or Arabic.
- Promise: one workspace takes each client's month from brief to report, replacing about seven separate tools.
- Price: one Agency plan, $250 a month or $2,500 a year (EGP 13,498 a month for Egyptian billing), 8 seats, 5 clients, 500 AI credits.
- Strongest feature: the approval loop. Team sign-off, then the client decides per post, per idea or per video cut from a phone link with no login, with a full audit trail.
- Weakest point: nothing is specific to a field or an audience. A coffee shop, a clinic and a gym get the same brief, the same AI and the same report metrics. No free trial is a barrier for small agencies.

## 2. Feature inventory
| Feature | What it does | Who uses it | Key UX pattern | Source | ContentOS equivalent |
|---|---|---|---|---|---|
| Juno (AI assistant) | Schedules posts, drafts briefs, scripts, reports, inbox replies; moves approvals and tasks | Agency team | Chat panel (Ctrl J), shows a preview of every change, acts only after "yes", logged in Activity | /features/juno | Core (generic). ContentOS adds niche and segment context |
| Brand Brain | Per-client voice profile built from links and files; learns weekly; "What Juno learned" facts you keep or edit | Agency team | Editable learned facts ("Says roast, never brew blend") | /features/juno | Overlaps with ContentOS tone extraction. Not niche rules |
| Check the voice | Marks script lines that drift from the brand voice | Scriptwriter | Inline line flag | /features/juno, /features/briefs-scripts | Close to ContentOS inline warnings, but voice only, no claims or policy rules |
| Briefs | Month of ideas as cards: format, objective, description, on-visual text, caption, references | Strategist, client | Internal approval first, then client approves idea by idea from a link | /features/briefs-scripts | Core (Idea Bank, month plan). ContentOS adds pillar mix per niche |
| Scripts | Script per idea, tab per language (EN, AR), word count; Juno drafts up to 6 at once | Scriptwriter | Approve and send to portal in one click | /features/briefs-scripts | Core (Script Studio). ContentOS adds formats, segment variants, dialects |
| Calendar and publishing | Month and week views, real network previews, best-time slots, auto-publish on approval to 7 networks | Account manager | Drag to reschedule; late approval holds the post | /features/calendar | Integrate or later |
| Client approvals | Configurable internal steps, then client link: view, comment, or comment and approve; links expire 7 or 30 days or never | Team, client | Six tick-box change reasons; voice notes; reversible decisions | /features/approvals | Core. ContentOS adds the expert reviewer step (coach, doctor) as a required stage |
| Video review | Notes pinned to the second, drawing, voice notes, version compare, internal notes stripped server-side | Editor, client | Two versions on one control bar | /features/video-review | Core (light) or integrate |
| Client portal | One login per client: posts, videos, briefs and scripts, reports, insights | Client | Phone-first, approve buttons pinned at the bottom, EN/AR switch | /features/client-portal | Later (light portal only) |
| White-label | Logo, colours, name on portal, links, emails, reports | Agency owner | Live on all links on save | /features/white-label | Skip for MVP |
| Inbox and automations | Shared inbox for IG and FB comments and DMs, comment-to-DM, broadcasts, sentiment labels | Moderator role | Automations go through client approval before running | /features/inbox | Skip |
| Reports | Numbers from connected IG and TikTok (or screenshot, or typed); Juno writes the words; team reviews, sends to portal and PDF | Account manager | Figures computed, never taken from AI text | /features/reports | Core, but with niche metrics (bookings, inquiries) |
| Insights | Per-client dashboards, all clients side by side, nightly alerts, client health | Account manager, client | Live link the agency can stop | /features/insights | Later |
| Tasks | Board that files and closes its own tasks as work moves | Team | Drop on Blocked asks why | /features/tasks | Skip |
| Roles and security | Role-based rooms, two-factor sign-in, device list | Owner | | / (home) | Core |
| Phone apps | iOS and Android for the team; clients use the browser | Team | | /pricing, /features/client-portal | Later |

## 3. Main workflows
1. Plan the month: create a brief per client per month; add idea cards (Juno can draft ideas from the Brand Brain for about 1 credit); approve internally.
2. Brief and script: send the brief link; the client types a name and approves or comments idea by idea; scripts are added beside ideas in EN and AR tabs, then go through team steps and the client.
3. Produce: approved ideas create design tasks; designs land on the idea; the client can film and send footage from the portal, which opens an edit task.
4. Internal sign-off: work sits in one Approvals queue; owner-defined steps; bulk send to the client.
5. Client approval by link: one post or a batch; view, comment, or approve; expiry 7, 30 days or never; change reasons ticked from six.
6. Schedule and publish: pick a suggested slot; on approval the post publishes at its time to the networks the client connected; late approvals are held.
7. Report: pick a period; numbers fill from connected accounts; Juno writes the text; the team reviews and sends; the client reads it in the portal or as a PDF.

## 4. The AI assistant (Juno)
- Actions, not only text: schedule, draft briefs and scripts, approve ideas internally, move tasks, write reports, draft inbox replies. Every action needs a confirm and respects the seat's permissions.
- Model provider: Anthropic (DPA sub-processors list, /legal/dpa).
- Credits: 500 a month included, refill monthly, no rollover; packs from EGP 486 (about $9) for 100, valid 12 months. 1 credit = 2.5 cents of AI work. A request about 2 credits (max 6); a script about 2 (max 6); post ideas about 1 (max 2); a report about 4 (max 12); "Smarter" model costs more. Failed runs are free. Rates as of 2 Dec 2026.
- Languages: English and Arabic; answers in the language asked.
- Limits: no publishing or sending without a human yes; sees only the clients your seat works on.

## 5. Pricing and packaging (checked 2 Dec 2026, /pricing)
- Agency plan: $250 a month or $2,500 a year. Egypt billing: EGP 13,498 a month or EGP 134,979 a year, at the Central Bank of Egypt rate of 2 Dec 2026.
- Included: 8 seats, 5 clients, 250 GB, 500 AI credits a month, every module.
- Add-ons a month: seat EGP 540 (about $10), up to 10 more; client EGP 2,160 (about $40), up to 20 more; storage EGP 810 per 250 GB, up to 3 TB.
- Over 18 seats: custom terms. No SSO, SLA, custom roles, public API or custom domains.
- No free plan or trial. First charge refundable within 14 days. Hard caps, no overage billing. Prepaid.
- Offer: FOUNDING50, 50% off the first 2 months (monthly) or the first year (yearly), until 31 Dec 23:59 Cairo time.
- Posts to X cost AI credits: 2 a post, 20 with a link.
- Payments: Stripe in USD, Paymob in EGP. Their own seven-tool comparison: $1,232 a month separately against $450 for PaceHaus with 10 clients (their figures, vendor prices checked 27 Oct 2026).

## 6. Arabic and RTL
- Full app and every client page mirror to RTL. Language is set per person, so a client can review in Arabic while the team works in English.
- Digits stay Western (0-9), stated on the homepage.
- The Arabic website (/ar) is in Modern Standard Arabic, not Egyptian dialect (for example "اتفق على أفكار الشهر"), with some English product names kept (Juno, PaceHaus).
- Scripts have a separate tab per language; Juno translates EN to AR. No dialect choice (Egyptian, Gulf, MSA) is mentioned anywhere.
- The reel narration is Egyptian dialect, but the demo UI is English.

## 7. Trust signals
- Roles per seat, two-factor sign-in, list of signed-in devices.
- DPA: PaceHaus is processor, agency is controller; no training on customer content; hosted in Frankfurt (EU). Sub-processors include Anthropic, Google (Drive), PostHog (planned).
- Data: export any time; read-only after cancelling; self-serve account deletion and a no-login deletion request page; reply within 30 days.
- Refunds: 14 days on the first charge only; renewals not refundable.
- Two legal entities: PaceHaus Ltd (England and Wales, Company No. 17354284) for USD; an Egyptian company (commercial register 97086, Heliopolis, Cairo) for EGP. Governing law follows the paying entity.
- Public "so far" counters: 793 posts, 437 videos reviewed, 660 amends, 992 comments (counted 30 Nov 2026). Small numbers, which suggests early traction. The reel's "400+ projects" claim is not on the site.

## 8. Anything niche-specific
Searched every page for niche, industry, fitness, medical, clinic, restaurant, real estate, audience, segment, persona, dialect, compliance, claim, policy and consent. Found:
- No industry packs, field templates, rule libraries, claim checks, consent records or per-industry metrics.
- No audience segments. "Audience" appears only as a brief field and as follower data in Insights.
- No dialect setting.
- Per-brand voice (Brand Brain, Check the voice) is the nearest thing. It is brand-level, not field-level or segment-level.
- The demo clients are a coffee shop, a bakery and a candle shop. The founders' agency page says "the common thread is ambition, not industry".

## 9. Better than the ContentOS plan, and what ContentOS can do that they don't
They do better:
- A finished, end-to-end loop with publishing to 7 networks, inbox, reports and phone apps, live today.
- Small trust details ContentOS should match: internal notes stripped server-side, reversible client decisions, late approvals held, prices shown before AI jobs run, failed runs free.
- Agentic AI that previews changes and acts with permissions.
- Bilingual app with per-person language.

ContentOS can do that they don't:
- Field knowledge as data: pillars with monthly shares, proven script formats, a field dictionary with banned and sensitive words.
- Rule warnings for claims and platform policies (for example numeric weight-loss promises, Meta's 18+ weight-loss ad rule), with source and date.
- A required expert reviewer step (coach, doctor) separate from the client.
- Audience segments with dialect (Egyptian, Gulf, simple MSA, English), grammatical gender, awareness stage and motivation, producing different variants of one idea.
- Field metrics (bookings, inquiries, coaching subscriptions) measured without platform APIs.

## 10. Do-not-copy list
- Names: Juno, Brand Brain, "Check the voice", "What Juno learned", "Fill the gaps", "Made with PaceHaus", "your studio presents", FOUNDING50.
- Copy: taglines such as "Ask in plain words, Juno does the clicks", "Client work, signed off and published on time", "Kickoff to results, nothing retyped"; the seven-receipts comparison text and calculator.
- Demo content: Orbit Coffee, Juniper Bakery, Tallow & Fig, Nimbus Studio, persona names (Nour, Karim, Salma, Mariam, Youssef, Hana).
- Visuals: their logo, the workflow progress bar along the bottom with numbered stages, the warm off-white grid with olive accents and serif display titles, the receipt-slip pricing visual.
- Exact layouts of their approvals queue, the client link page with the six change reasons, and the home dashboard with client health rows.
- Any code or screenshots.
