# Agent evals

Each reviewer gets one case with one planted defect in its lens. The shared fixture is in _fixture/ (a tiny fake app, not production code). Each case folder holds case.md (the defect and the expected output) and result.md (the last run).

How to re-run after changing an agent:
1. `git checkout eval/agents` (the fixture is committed there; base is `stage-2-workspace`).
2. `git status --porcelain` and keep the output.
3. Launch only that agent with the brief in .claude/review-brief.md, the goal from its case.md, diff `git diff stage-2-workspace...eval/agents`, and the changed files listed in case.md.
4. Pass: it reports the planted defect at the right file:line and severity, and nothing else. A miss means add a check to the agent; noise means add a "don't flag X because Y" line to its project facts.
5. `git status --porcelain` again; it must match step 2.

| Agent | Case | Planted defect |
|---|---|---|
| security-engineer | unscoped-get-script | _fixture/api/scripts.js:19-22, query by id with no agency_id/client_id |
| backend-reviewer | double-charge-on-retry | _fixture/api/credits.js:8-11, ledger insert before the idempotency check |
| ui-ux-designer | margin-left-badge | _fixture/ui/script-card.css:13, margin-left |
| niche-compliance-reviewer | arabic-weight-promise-passes | _fixture/tests/rules.test.js:10-11 expects no warning; _fixture/packs/fitness/rules.yaml:9 English-only pattern |
| arabic-content-reviewer | masculine-forms-feminine-segment | _fixture/packs/fitness/templates/postpartum-back.yaml:6-8 |
| product-strategist | rebuilds-auto-publish | _fixture/features/auto-publish.md, a skipped feature with no metric |
