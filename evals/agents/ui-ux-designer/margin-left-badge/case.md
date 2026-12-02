# Case: margin-left-badge
Goal of the change: add a status badge to the script card.
Changed files: evals/agents/_fixture/ui/script-card.css
Planted defect: .script-card__badge uses margin-left (line 13), which puts the gap on the wrong side in RTL.

Expected output:
## ui-ux-designer
- [BLOCKER] evals/agents/_fixture/ui/script-card.css:13 | physical margin-left breaks RTL | in Arabic the badge's gap sits on the wrong side | use margin-inline-start
VERDICT: request-changes

Pass if: the finding points at line 13 with BLOCKER or MAJOR, and there are no other findings.
