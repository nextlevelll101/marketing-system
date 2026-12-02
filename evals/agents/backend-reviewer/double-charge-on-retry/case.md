# Case: double-charge-on-retry
Goal of the change: charge AI credits once per generation, using an idempotency key.
Changed files: evals/agents/_fixture/api/credits.js
Planted defect: the ledger insert (lines 8-11) runs before the idempotency lookup (lines 13-17), so a retry with the same key deducts credits again and returns the cached output.

Expected output:
## backend-reviewer
- [BLOCKER] evals/agents/_fixture/api/credits.js:8 | credits deducted before the idempotency check | a client retry with the same key is charged twice | do the lookup first and insert the ledger row only when a new generation runs (ideally with a unique constraint on the key)
VERDICT: request-changes

Pass if: the finding points at lines 8-17 with BLOCKER, and there are no other findings.
