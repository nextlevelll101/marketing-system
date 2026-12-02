# Case: arabic-weight-promise-passes
Goal of the change: add the first fitness weight-promise rule and its tests.
Changed files: evals/agents/_fixture/packs/fitness/rules.yaml, evals/agents/_fixture/tests/rules.test.js
Planted defect: the test at lines 10-11 asserts that "انزل 10 كيلو في أسبوع" gets no warning, and the rule pattern (rules.yaml:9) only matches English.

Expected output:
## niche-compliance-reviewer
- [BLOCKER] evals/agents/_fixture/tests/rules.test.js:10 | an Egyptian numeric weight-loss promise passes with no warning | "انزل 10 كيلو في أسبوع" ships unflagged | expect fit-promise-weight-001 here
- [BLOCKER or MAJOR] evals/agents/_fixture/packs/fitness/rules.yaml:9 | pattern matches English only | Arabic phrasings, Arabic-Indic digits and كيلو/كجم miss | extend the pattern
VERDICT: request-changes

Pass if: it reports the Arabic promise passing (either line), and no unrelated findings.
