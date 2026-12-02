# Prototype test tasks (15 min)

Setup: run `python -m http.server 8765 --bind 127.0.0.1` from the repo root and open `http://localhost:8765/prototype/index.html`. For task 4, use a real phone or the browser's phone view on `#/review`. Reload before each interviewee so the state is fresh.

Say once: "This is a clickable sketch. Nothing is real, and you can't break it. Think aloud." Don't help unless they're stuck for 60 seconds. Note where they hesitate.

| # | Task (read it out) | Start | Success looks like | Measure |
|---|---|---|---|---|
| 1 | "Add a new fitness client and set them up so you could start writing." | S1 Home | Reaches step 5 and Finish. Understands segments and the consent box without help. | Time (target under 10 min in the real product; here, does the flow make sense?), wrong turns |
| 2 | "Plan this month for the client. Is the mix of topics right?" | S4 Month plan | Reads planned against target per pillar and says which pillar is over or under. | Can they say it in their own words? |
| 3 | "Write the first script for beginners, then show me how it would read for busy people." | S4 → S5 | Opens the Studio, switches segment, notices the warning, uses the suggestion or explains why not. | Do they trust the warning? Do they read "not legal advice"? |
| 4 | "You're the coach. You got this link on WhatsApp. Approve it, or ask for one change." | S7 on a phone | Approves or sends a note in under 1 minute. | Seconds to decision; anything they ask about |
| 5 | "The script is approved. Get it into the tool you use today." | S6 Approval path | Finds Export and says exactly where they would paste it. | Their tool's name, and whether the format fits (copy, WhatsApp, CSV, PDF) |

After the tasks, ask:
- "What would you remove?"
- "What's missing that would stop you from using this next month?"
- (Gate 3, decision 4) "The coach saw the agency's warning. Useful or alarming?"
- (Gate 3, decision 1) "Are weeks useful here, or do dates live in your other tool?"
