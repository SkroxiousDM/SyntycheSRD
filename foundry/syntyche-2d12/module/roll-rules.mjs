// The rules for an action roll (Core Rules §2). This file doesn't use Foundry, so the tests can check it on its own.

/** Core Rules §2.2. Trivial actions have no roll. */
export const DIFFICULTIES = { routine: 9, easy: 12, standard: 15, hard: 18, formidable: 21, heroic: 24, epic: 27, divine: 30 };

/** Where bonus dice come from, and how many each source can give (Core Rules §2.4). */
export const BONUS_SOURCES = { effort: 2, weal: 2, woe: 2, help: 2, specialisation: 1 };

export const MAX_BONUS_DICE = 2;

/** The pool points one use of Effort costs. Negative Edge raises the cost. */
export function effortCost(edge) {
  return Math.max(0, 3 - edge);
}

/** The Weal, or the Woe given to the GM, for this many bonus dice: 1 for the first and 2 for the second. */
export function wealCost(dice) {
  return dice === 2 ? 3 : dice;
}

/**
 * Work out the outcome and Power (Core Rules §2.5).
 * @param {object} roll
 * @param {number} roll.complication  The Complication die.
 * @param {number} roll.other         The highest other action die.
 * @param {number} roll.total         Both dice plus the skill and modifiers.
 * @param {number} roll.difficulty    The number to meet.
 * @param {number} roll.tags          Relevant tags. Only two count.
 */
export function resolveRoll({ complication, other, total, difficulty, tags }) {
  const success = total >= difficulty;
  const critical = complication === other;
  let outcome;
  if (critical) outcome = success ? "criticalSuccess" : "criticalFailure";
  else if (complication < other) outcome = success ? "cleanSuccess" : "failureWithBenefit";
  else outcome = success ? "successWithComplication" : "failureWithComplication";

  const power = success
    ? { base: 1, margin: Math.floor((total - difficulty) / 3), tags: Math.min(tags, 2), critical: critical ? 1 : 0 }
    : { base: 0, margin: 0, tags: 0, critical: 0 };
  return { success, outcome, power, totalPower: power.base + power.margin + power.tags + power.critical };
}
