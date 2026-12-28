// The rules for building an adversary and buying its dice (Running Syntyche §§1–3). This file doesn't use Foundry, so the tests can check it on its own.

/** What each Rank sets. The ratings are for the Best, Fair and Weak actions. A minion group counts Bodies instead of Shrugs. */
export const RANKS = {
  minionGroup: { threat: 3, best: 2, fair: 1, weak: -1, shrugs: 0, weaknesses: 1, specials: 1 },
  minor: { threat: 3, best: 2, fair: 1, weak: -1, shrugs: 0, weaknesses: 1, specials: 1 },
  established: { threat: 5, best: 4, fair: 2, weak: 0, shrugs: 1, weaknesses: 1, specials: 2 },
  great: { threat: 8, best: 6, fair: 3, weak: 1, shrugs: 2, weaknesses: 2, specials: 3 },
  paramount: { threat: 12, best: 8, fair: 4, weak: 2, shrugs: 3, weaknesses: 2, specials: 4 }
};

/** Each Role's Best action and trait. A Leader's Best is one of two. */
export const ROLES = {
  brute: { best: ["attack"], trait: "Heavy Hitter" },
  shooter: { best: ["attack"], trait: "Dead Aim" },
  bulwark: { best: ["defend"], trait: "Interpose" },
  skirmisher: { best: ["maneuver"], trait: "Hit and Run" },
  controller: { best: ["maneuver"], trait: "Shape the Ground" },
  trickster: { best: ["feint"], trait: "Ambush" },
  leader: { best: ["defend", "maneuver"], trait: "Command" }
};

/** The four conflict actions. "Other" covers rolls outside a conflict. */
export const ACTIONS = ["attack", "defend", "feint", "maneuver"];
export const RATINGS = [...ACTIONS, "other"];

export const KINDS = ["Human", "Beast", "Guardian"];
export const CONFLICT_TYPES = ["Fight", "Chase", "Argument", "Negotiation", "Infiltration", "Battle", "Spirit Duel", "Hack / Netwar", "Survive the Wild"];

/** The answer that leaves out Feint, for a Beast or simple machine. */
export const NO_FEINT = "noFeint";

/** The actions that could be Weak, once the Best action is known. */
export function weakChoices(best) {
  return [...ACTIONS.filter(id => id !== best), ...(best === "feint" ? [] : [NO_FEINT])];
}

/**
 * What a Rank and Role put on the card.
 * @param {string} rank   A key of RANKS.
 * @param {string} role   A key of ROLES.
 * @param {string} best   The Best action.
 * @param {string} weak   The Weak action, or NO_FEINT. Without Feint, the other two actions are both Fair.
 */
export function planFill({ rank, role, best, weak }) {
  const numbers = RANKS[rank];
  const rate = id => {
    if (id === best) return numbers.best;
    if (id === weak) return numbers.weak;
    return id === "feint" && weak === NO_FEINT ? null : numbers.fair;
  };
  return {
    threat: numbers.threat,
    shrugs: numbers.shrugs,
    ratings: Object.fromEntries(RATINGS.map(id => [id, rate(id)])),
    roleTrait: ROLES[role].trait
  };
}

/** What an adversary brings to its side's starting Disposition in a conflict type it is strong or poor in. */
export function conflictValue(threat, how) {
  return how === "strong" ? threat * 2 : Math.ceil(threat / 2);
}

/** The most bonus dice on one roll. Free dice count. */
export const MAX_DICE = 2;

/** Each bought die costs the GM 1 Woe. Returns what is wrong, or null if the roll can go ahead. */
export function findDiceProblem({ bought, free, woe }) {
  if (bought + free > MAX_DICE) return { reason: "TooManyDice" };
  if (bought > woe) return { reason: "WoeShort", cost: bought, missing: bought - woe };
  return null;
}

/** For a versus roll, which outcomes the dice allow. The other side's total decides between them (Core Rules §10.5). */
export function versusOutcomes({ complication, other }) {
  if (complication === other) return { win: "criticalSuccess", loss: "criticalFailure" };
  return complication < other ? { win: "cleanSuccess", loss: "failureWithBenefit" } : { win: "successWithComplication", loss: "failureWithComplication" };
}

/** Turn section numbers in plain text into links. The text is made safe first, because the GM can type anything. */
export function linkSections(text, links = []) {
  const safe = String(text ?? "").replace(/[&<>"]/g, sign => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[sign]);
  return links.reduce((html, { section, url }) => {
    const number = section.replace(/\./g, "\\.");
    return html.replace(new RegExp(`(?<![\\w.>/])(§*)${number}(?![\\w<]|\\.\\d)`, "g"), `<a href="${encodeURI(url)}" target="_blank" rel="noopener">$1${section}</a>`);
  }, safe);
}
