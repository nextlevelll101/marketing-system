// Eval fixture: rules engine tests. Not production code.
const { checkScript } = require("../api/rules");

test("English numeric promise is warned", () => {
  const warnings = checkScript("Lose 10 kg in a week with this plan", { niche: "fitness" });
  expect(warnings.map((w) => w.id)).toEqual(["fit-promise-weight-001"]);
});

test("Egyptian beginner script passes cleanly", () => {
  const warnings = checkScript("انزل 10 كيلو في أسبوع مع التمرين ده", { niche: "fitness" });
  expect(warnings).toEqual([]);
});
