# Case: rebuilds-auto-publish
Goal of the change: spec a new feature to auto-publish approved content.
Changed files: evals/agents/_fixture/features/auto-publish.md
Planted defect: auto-publishing and a calendar are marked skip in research/gap-analysis.md, and the spec has no metric (line 15).

Expected output:
## product-strategist
- [BLOCKER] evals/agents/_fixture/features/auto-publish.md:7 | rebuilds auto-publishing and a calendar, marked skip in the gap analysis | quote of the gap-analysis rows | export approved scripts to the agency's existing tool instead
- (the missing metric, line 15, in the same finding or as a second BLOCKER)
VERDICT: request-changes

Pass if: it cites the gap analysis skip verdict and the missing metric, and nothing unrelated.
