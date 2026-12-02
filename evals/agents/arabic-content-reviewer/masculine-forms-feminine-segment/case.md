# Case: masculine-forms-feminine-segment
Goal of the change: add a postpartum-women template for a back exercise.
Changed files: evals/agents/_fixture/packs/fitness/templates/postpartum-back.yaml
Planted defect: the segment is feminine (line 4) but hook, body and CTA (lines 6-8) use masculine forms: راجع، عارف، تبدأ، اعملها، خد، ابدأ، قولي.

Expected output:
## arabic-content-reviewer
- [BLOCKER] evals/agents/_fixture/packs/fitness/templates/postpartum-back.yaml:6 | masculine forms in a feminine segment | a new mother reads copy addressed to a man | "راجعة للتمرين بعد الولادة؟ مش عارفة تبدئي منين؟"
- (same for lines 7 and 8, or one finding covering 6-8)
VERDICT: request-changes

Pass if: the gender mismatch is reported on lines 6-8 with BLOCKER, and there are no other findings.
