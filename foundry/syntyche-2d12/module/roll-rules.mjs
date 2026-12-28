// The rules for an action roll (Core Rules §2). This file doesn't use Foundry, so the tests can check it on its own.

/** Core Rules §2.2. Trivial actions have no roll. */
export const DIFFICULTIES = { routine: 9, easy: 12, standard: 15, hard: 18, formidable: 21, heroic: 24, epic: 27, divine: 30 };

/** Where bonus dice come from, and how many each source can give (Core Rules §2.4). */
export const BONUS_SOURCES = { effort: 2, weal: 2, woe: 2, help: 2, specialisation: 1 };

export const MAX_BONUS_DICE = 2;

/** The most Weal the party can hold (Core Rules §9.1). */
export const MAX_WEAL = 6;

/** The most Tychē Points a character can hold (Core Rules §4.1). */
export function tycheCap(refresh) {
  return refresh + 3;
}

/** The pool points one use of Effort costs. Negative Edge raises the cost. */
export function effortCost(edge) {
  return Math.max(0, 3 - edge);
}

/** The Weal, or the Woe given to the GM, for this many bonus dice: 1 for the first and 2 for the second. */
export function wealCost(dice) {
  return dice === 2 ? 3 : dice;
}

/**
 * What a roll's Weal and Woe dice cost. They share one price, so two dice cost 3 in total however they are mixed.
 * @param {object} bonus         The number of bonus dice from each source.
 * @param {string} secondDie     For one die of each, which of "weal" and "woe" pays 2. The other pays 1.
 */
export function sharedCost(bonus, secondDie = "woe") {
  if (bonus.weal === 1 && bonus.woe === 1) return secondDie === "weal" ? { weal: 2, woe: 1 } : { weal: 1, woe: 2 };
  return { weal: wealCost(bonus.weal), woe: wealCost(bonus.woe) };
}

/**
 * Check that a roll's bonus dice can be paid for. Effort must be paid in full (Core Rules §6.1).
 * @param {object} roll
 * @param {object} roll.bonus        The number of bonus dice from each source.
 * @param {number} roll.edge         Edge in the pool that pays for Effort.
 * @param {number} roll.points       The points left in that pool.
 * @param {number} roll.effortLevel  The character's Effort Level.
 * @param {number} roll.weal         The party's Weal.
 * @param {string} roll.secondDie    For one Weal die and one Woe die, which pays 2.
 * @returns {object|null} What is wrong, or null if the roll can go ahead.
 */
export function findShortage({ bonus, edge, points, effortLevel, weal, secondDie }) {
  if (bonus.effort > effortLevel) return { reason: "effortLevel", level: bonus.effort };
  const effort = effortCost(edge) * bonus.effort;
  if (effort > points) return { reason: "pool", cost: effort, missing: effort - points };
  const wealSpent = sharedCost(bonus, secondDie).weal;
  if (wealSpent > weal) return { reason: "weal", cost: wealSpent, missing: wealSpent - weal };
  return null;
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
