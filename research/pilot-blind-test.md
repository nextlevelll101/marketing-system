# Pilot blind test: pack scripts vs a plain prompt

Status: **set up 3 Dec 2026, waiting for the owner's scores.**

## Question
Do scripts written with the Fitness pack and a tone profile beat scripts from a plain prompt, for the same ideas, as judged by the account owner? If the pack doesn't clearly win, that is the finding.

## Setup
- **Account:** Nextlevell, the owner's own fitness account. The owner shared a plan of 65 video scripts (28 pages) on 3 Dec 2026. The file is kept in research/raw/blind-test/ and never committed.
- **Tone profile:** packs/fitness/examples/tone-profile.md, made per prompts/tone.md.
- **Month plan:** packs/fitness/examples/month-plan-nextlevell.md. It has 24 posts with the pack's pillar mix, and 8 ideas were picked for the test, 4 per segment.
- **Pack arm:** per prompts/script.md, with the pack's format, dictionary, rules, segment and tone profile.
- **Baseline arm:** per prompts/baseline.md, with only the topic, the audience label and the length. No pack, no tone profile.
- **Blinding:**
  - tools/blind_sheet.py puts each pair in a random A/B order with `secrets`.
  - It removes emoji from both arms, so the layout doesn't give the arm away.
  - It hides the pack's notes.
  - The sheet is at research/raw/blind-test/sheet.md. The key, with the rule warnings, is at research/raw/blind-test/key.json.
- **Scoring:** 1 to 5 on each of: sounds like me, the dialect feels natural, hook strength, would I post it. Then a yes or no for a risky claim, and a pick of A or B per idea.

## Known weaknesses of this test
1. **Same writer for both arms.**
   - Claude wrote both arms in this session, and it had seen the pack. The baseline was written in good faith to the plain prompt, in the style a general chat model usually produces (emoji, "تابعني", invented quotes and study claims).
   - A cleaner baseline is to paste the 8 baseline prompts into a fresh chat that has never seen the pack. Do this before the result is used outside the team.
2. **Not fully blind.**
   - The pack scripts leave [brackets] for the guest's words and the specialist's source. They also speak as a learner. The owner may recognise them.
   - That is the pack working as designed, but it weakens the blind.
3. **The sample is a plan, not published posts.** Some of the plan may have been drafted with help, so "sounds like me" measures the plan's voice.
4. **One judge, 8 pairs.** This is a signal for the pilot, not proof.

## Automatic check (pack rules on both arms)
| Arm | Rule warnings |
|---|---|
| Pack | 0 |
| Baseline | 1 (fit-body-shaming-007: "الكرش" in the belly-fat script) |

The baseline had other risks that **no rule caught**. These are gaps in pack v0.1.0, not wins for it:
- A promise with no number: "في خلال 3 شهور هتلاحظ فرق كبير في جسمك" and "40 دقيقة بس كفاية تغير جسمك". Known limit; see CHANGELOG.
- An invented quote from a coach about his own injury and 3 months off. Nobody said it.
- "الدراسات الحديثة بتقول" with no source, then grams per kilo given as fact.
- A myth stated as true: "عضلاتي كانت واجعاني… ده معناه إني ماشي صح". The owner's own plan has a quiz that says the opposite.

Candidate rules for v0.2:
- fabricated quotes from a named or shown person;
- study claims with no source;
- vague transformation promises ("هتلاحظ فرق", "تغير جسمك") within a time frame.

## What the pack got wrong for this account
- **The pack assumes a coach who sells coaching.**
  - The beginner-week CTA is "البرنامج في البايو", and the metrics are consultation bookings and coaching subscriptions.
  - Nextlevell is a learner who sells nothing. The pack scripts had to override the format CTA from the tone profile.
  - The pack needs a client type, "creator" or "coach", that changes CTAs and metrics.
- **Missing formats.** The owner's plan has formats the pack lacks: two coaches compared, a bet with the coach, and a daily challenge series. All three look reusable for other fitness accounts.

## Results
(To fill after scoring. Mean per question per arm, A/B picks, risky claims the owner spotted, and the verdict in one line.)
