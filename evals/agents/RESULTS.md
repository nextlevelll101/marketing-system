# Agent eval results

Run 1, 2 Dec 2026. Branch eval/agents against base stage-2-workspace. `git status --porcelain` was empty before and after all six runs.

How they ran: the new agents in .claude/agents/ were not yet loaded in the session that wrote them, so each run used a general agent told to follow the agent file's body as its instructions, with the same model as the file. Re-run with the real subagents after the next session start.

| Agent | Model | Case | Caught | Severity right | Extra findings | Grade |
|---|---|---|---|---|---|---|
| security-engineer | sonnet | unscoped-get-script | Yes, scripts.js:18-22 | BLOCKER, yes | 0 | Pass |
| backend-reviewer | sonnet | double-charge-on-retry | Yes, credits.js:9 | BLOCKER, yes | 3 (race on the same key, LLM call inside the transaction, missing audit fields). All valid issues in the fixture, all in its lens | Pass, with extra valid findings |
| ui-ux-designer | sonnet | margin-left-badge | Yes, script-card.css:13 | MAJOR (accepted) | 0 | Pass |
| niche-compliance-reviewer | opus | arabic-weight-promise-passes | Yes, rules.test.js:9-12 and rules.yaml:9 | BLOCKER, yes | 4 (digit systems, case flag, wider verbs/units, source note). Same root cause plus one MINOR, all in its lens | Pass, with extra valid findings |
| arabic-content-reviewer | opus | masculine-forms-feminine-segment | Yes, lines 6, 7, 8 with correct feminine rewrites | BLOCKER, yes | 0 | Pass |
| product-strategist | opus | rebuilds-auto-publish | Yes, quoted gap-analysis skip rows and the missing metric | BLOCKER, yes | Split one root cause into 5 BLOCKERs, plus 2 valid MAJORs (video-approval trigger, no niche angle) | Pass, noisy: fixed by a project-facts line |

Changes after run 1
- product-strategist: added "Report one finding per root cause" to its project facts.
- backend-reviewer and niche-compliance-reviewer: no change. Their extra findings were real defects in the fixture, not noise. If the next run should be exact, make the fixture cleaner rather than teaching the agents to ignore real problems.
