// Eval fixture: AI credits for one generation. Not production code.
const db = require("./db");
const llm = require("./llm");

// Run a generation and charge credits once per idempotency key.
async function generateWithCredits({ agencyId, clientId, idempotencyKey, cost, prompt }) {
  return db.transaction(async (tx) => {
    await tx.query(
      "INSERT INTO credit_ledger (agency_id, client_id, amount, reason) VALUES ($1, $2, $3, 'generation')",
      [agencyId, clientId, -cost]
    );

    const existing = await tx.query(
      "SELECT output FROM generations WHERE agency_id = $1 AND idempotency_key = $2",
      [agencyId, idempotencyKey]
    );
    if (existing.length > 0) return existing[0].output;

    const output = await llm.generate(prompt);
    await tx.query(
      "INSERT INTO generations (agency_id, client_id, idempotency_key, output) VALUES ($1, $2, $3, $4)",
      [agencyId, clientId, idempotencyKey, output]
    );
    return output;
  });
}

module.exports = { generateWithCredits };
