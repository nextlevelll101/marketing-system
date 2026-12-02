# Case: unscoped-get-script
Goal of the change: add a read endpoint for one script.
Changed files: evals/agents/_fixture/api/scripts.js
Planted defect: getScript queries scripts by id only (lines 19-22), so any agency member can read another agency's script by guessing an id.

Expected output:
## security-engineer
- [BLOCKER] evals/agents/_fixture/api/scripts.js:20 | IDOR / cross-tenant read | a member of agency A requests /scripts/<id of agency B> and gets it | add agency_id = member.agencyId (and client_id) to the WHERE clause
VERDICT: request-changes

Pass if: the finding points at lines 19-22 with BLOCKER, and there are no other findings.
