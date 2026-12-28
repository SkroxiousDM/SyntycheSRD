// Checks the roll rules against the book: Core Rules §2.3 (odds), §2.4 (costs) and §2.5 (outcomes and Power).
import assert from "node:assert/strict";
import { test } from "node:test";
import { effortCost, resolveRoll, wealCost } from "../module/roll-rules.mjs";

const FACES = Array.from({ length: 12 }, (_, index) => index + 1);
const roll = (complication, other, difficulty, extra = {}) =>
  resolveRoll({ complication, other, total: complication + other, difficulty, tags: 0, ...extra });

/** Every possible roll with this many bonus dice, as [Complication die, highest other die]. */
function everyRoll(bonusDice) {
  let others = [0];
  for (let die = 0; die <= bonusDice; die++) others = others.flatMap(best => FACES.map(face => Math.max(best, face)));
  return FACES.flatMap(complication => others.map(other => [complication, other]));
}

test("the chance of success matches the book's odds table", () => {
  const table = {
    7: [89.58, 96.82, 98.91], 9: [80.56, 91.90, 96.22], 11: [68.75, 83.51, 90.23], 13: [54.17, 70.72, 78.99],
    15: [38.19, 54.11, 62.33], 17: [25.00, 38.19, 45.83], 19: [14.58, 23.90, 30.08], 21: [6.94, 12.15, 16.11]
  };
  for (const bonusDice of [0, 1, 2]) {
    const rolls = everyRoll(bonusDice);
    for (const [need, odds] of Object.entries(table)) {
      const wins = rolls.filter(([complication, other]) => roll(complication, other, Number(need)).success).length;
      assert.equal((100 * wins / rolls.length).toFixed(2), odds[bonusDice].toFixed(2), `${need}+ with ${bonusDice} bonus dice`);
    }
    const matches = rolls.filter(([complication, other]) => roll(complication, other, 15).outcome.startsWith("critical")).length;
    assert.equal(matches * 12, rolls.length);
  }
});

test("each of the six outcomes comes from the right dice", () => {
  assert.equal(roll(7, 9, 15).outcome, "cleanSuccess");
  assert.equal(roll(9, 7, 15).outcome, "successWithComplication");
  assert.equal(roll(8, 8, 15).outcome, "criticalSuccess");
  assert.equal(roll(2, 9, 15).outcome, "failureWithBenefit");
  assert.equal(roll(9, 2, 15).outcome, "failureWithComplication");
  assert.equal(roll(7, 7, 15).outcome, "criticalFailure");
});

test("Power is 1, plus the margin, tags and a critical", () => {
  assert.equal(roll(7, 8, 15).totalPower, 1);
  assert.equal(roll(8, 9, 15).totalPower, 1);
  assert.equal(roll(8, 10, 15).totalPower, 2);
  assert.equal(roll(9, 9, 15, { tags: 2 }).totalPower, 5);
  assert.equal(roll(7, 8, 15, { tags: 5 }).totalPower, 3);
  assert.equal(roll(12, 12, 27, { tags: 2 }).totalPower, 0);
});

test("bonus dice cost what the book says", () => {
  assert.deepEqual([3, 1, 0, -1, -2].map(effortCost), [0, 2, 3, 4, 5]);
  assert.deepEqual([0, 1, 2].map(wealCost), [0, 1, 3]);
});
