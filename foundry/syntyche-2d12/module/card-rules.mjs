// The rules for spending after a roll (Core Rules §2.4, §2.6, §4.1, §9). This file doesn't use Foundry, so the tests can
// check it on its own. A "card" is what a chat card saves about its roll.
import { MAX_WEAL, effortCost, resolveRoll } from "./roll-rules.mjs";

/** The Woe that buys off a complication, or that the GM pays to add one (Core Rules §2.6, §9.2). */
export const SEVERITIES = { minor: 1, moderate: 2, major: 3 };

const INVOKE_BONUS = 2;
const POWER_IN_WEAL = 2;

/** How severe a complication is now. Each Power spent on it lowers it by one, and at 0 it is gone (Core Rules §2.6). */
export function severityLeft({ severity, reduced = 0 }) {
  return SEVERITIES[severity] - reduced;
}

/** Work out the card's outcome, its Power, and which complications the GM still has to state. */
export function resolveCard(card) {
  const { complication, others, risk } = card.dice;
  const other = Math.max(...others);
  const total = complication + other + card.modifier + INVOKE_BONUS * card.invokes;
  const result = resolveRoll({ complication, other, total, difficulty: card.difficulty, tags: card.tags });
  const bought = card.power.effort + card.power.weal + (card.power.burned ?? 0);

  const due = [];
  if (["successWithComplication", "failureWithComplication", "criticalFailure"].includes(result.outcome)) due.push("roll");
  if (risk && risk <= card.risky) due.push("risk");
  return {
    ...result, other, total, bought,
    totalPower: result.totalPower + bought,
    powerLeft: result.totalPower + bought - card.complications.reduce((sum, { reduced = 0 }) => sum + reduced, 0),
    unstated: due.filter(source => !card.complications.some(stated => stated.source === source))
  };
}

/** The severities the GM can choose. A Critical Failure's own complication is always major (Core Rules §2.5). */
export function severitiesFor(card, source) {
  return source === "roll" && resolveCard(card).outcome === "criticalFailure" ? ["major"] : Object.keys(SEVERITIES);
}

/**
 * Which steps are open now, in the order of Core Rules §2: Woe buyoffs, then extra Power (bought, or from burning a tag), then Power spent on
 * complications. Gaining Power or reducing any complication ends the buyoffs for the whole roll.
 */
export function openSteps(card) {
  const { success, unstated, bought, powerLeft } = resolveCard(card);
  const open = card.banked === null;
  const stated = unstated.length === 0;
  const choose = test => (open && stated ? card.complications.flatMap((complication, index) => (test(complication) ? [index] : [])) : []);
  const buyOffsOver = bought > 0 || card.complications.some(({ reduced }) => reduced);
  const answered = buyOffsOver || card.complications.some(({ boughtOff }) => boughtOff);
  return {
    help: card.bonus.help > card.helpers,
    invoke: open && !card.complications.length && !bought,
    state: open && !stated,
    add: open && !answered && !card.complications.some(complication => complication.source === "gm"),
    buyOff: choose(({ boughtOff }) => !buyOffsOver && !boughtOff),
    reduce: choose(complication => powerLeft > 0 && !complication.boughtOff && severityLeft(complication) > 0),
    power: open && stated && success,
    bank: open && stated && success
  };
}

/**
 * Work out what a purchase costs and how it changes the card. The card that is passed in stays as it was.
 * @param {object} card
 * @param {object} request          What was clicked, with the choices made. Its step is a name from openSteps.
 * @param {object} purse            What can be spent: { effortLevel, edge, points, tyche, tags, weal, woe }.
 * @returns {object} Either { problem, ... }, or { card, points, tyche, weal, woe } with the amounts to add to each.
 */
export function planPurchase(card, request, purse) {
  const steps = openSteps(card);
  const next = structuredClone(card);
  const plan = { card: next, points: 0, tyche: 0, weal: 0, woe: 0 };
  const closed = { problem: "closed" };

  switch (request.step) {
    case "help":
      if (!steps.help) return closed;
      if (purse.points < 1) return { problem: "points", cost: 1 };
      next.helpers++;
      return { ...plan, points: -1 };

    case "invoke":
      if (!steps.invoke) return closed;
      if (purse.tyche < 1) return { problem: "tyche" };
      // A reroll replaces the whole roll, so an earlier +2 goes with it.
      next.invokes = request.reroll ? 0 : next.invokes + 1;
      return { ...plan, tyche: -1, reroll: !!request.reroll };

    case "state": {
      if (!steps.state) return closed;
      for (const source of resolveCard(card).unstated) {
        const { severity, text } = request.complications?.[source] ?? {};
        if (!severitiesFor(card, source).includes(severity)) return closed;
        next.complications.push({ source, severity, text: String(text ?? "").trim(), reduced: 0, boughtOff: false });
      }
      return plan;
    }

    case "add": {
      const cost = SEVERITIES[request.severity];
      if (!steps.add || !cost) return closed;
      if (purse.woe < cost) return { problem: "woe", cost };
      next.complications.push({ source: "gm", severity: request.severity, text: String(request.text ?? "").trim(), reduced: 0, boughtOff: false });
      return { ...plan, woe: -cost };
    }

    case "buyOff": {
      if (!steps.buyOff.includes(request.index)) return closed;
      next.complications[request.index].boughtOff = true;
      return { ...plan, woe: SEVERITIES[next.complications[request.index].severity] };
    }

    case "reduce":
      if (!steps.reduce.includes(request.index)) return closed;
      next.complications[request.index].reduced = (next.complications[request.index].reduced ?? 0) + 1;
      return plan;

    case "powerEffort": {
      if (!steps.power) return closed;
      if (card.bonus.effort + card.power.effort >= purse.effortLevel) return { problem: "effortLevel", level: purse.effortLevel };
      const cost = effortCost(purse.edge);
      if (purse.points < cost) return { problem: "points", cost };
      next.power.effort++;
      return { ...plan, points: -cost };
    }

    case "powerWeal":
      if (!steps.power) return closed;
      if (purse.weal < POWER_IN_WEAL) return { problem: "weal", cost: POWER_IN_WEAL };
      next.power.weal++;
      return { ...plan, weal: -POWER_IN_WEAL };

    case "burn": {
      // A tag that already adds its Power to this roll can't be burned for more.
      const tag = purse.tags[request.tag];
      if (!steps.power) return closed;
      if (!tag?.name || tag.burned || card.tagsUsed?.includes(request.tag)) return { problem: "tag" };
      next.power.burned = (next.power.burned ?? 0) + 1;
      return { ...plan, burn: request.tag };
    }

    case "bank": {
      const { amount } = request;
      const { powerLeft } = resolveCard(card);
      if (!steps.bank) return closed;
      if (!Number.isInteger(amount) || amount < 0 || amount > powerLeft) return { problem: "bank", most: powerLeft };
      next.banked = amount;
      return { ...plan, weal: Math.min(amount, MAX_WEAL - purse.weal) };
    }
  }
  return closed;
}
