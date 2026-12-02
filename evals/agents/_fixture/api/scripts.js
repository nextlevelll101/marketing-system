// Eval fixture: tiny script API. Not production code.
const db = require("./db");
const { requireMember } = require("./auth");

// List the scripts of one client. Caller must be a member of the agency.
async function listScripts(req, res) {
  const member = await requireMember(req);
  const { clientId } = req.params;
  const rows = await db.query(
    "SELECT id, title, status FROM scripts WHERE agency_id = $1 AND client_id = $2 ORDER BY created_at DESC",
    [member.agencyId, clientId]
  );
  res.json(rows);
}

// Read one script by id.
async function getScript(req, res) {
  await requireMember(req);
  const rows = await db.query(
    "SELECT id, title, body, status FROM scripts WHERE id = $1",
    [req.params.scriptId]
  );
  if (rows.length === 0) return res.status(404).json({ error: "not_found" });
  res.json(rows[0]);
}

module.exports = { listScripts, getScript };
