// The party's Weal and the GM's Woe. Only a GM's account can save them, so players' changes go through the active GM.
import { MAX_WEAL } from "./roll-rules.mjs";

const SYSTEM = "syntyche-2d12";
const SETTING = "sharedTotals";
const REQUEST = `${SYSTEM}.changeTotals`;

/** Runs on every screen when Weal or Woe changes. */
export const TOTALS_CHANGED = `${SYSTEM}.totalsChanged`;

export function registerSharedTotals() {
  game.settings.register(SYSTEM, SETTING, {
    scope: "world",
    config: false,
    type: Object,
    default: { weal: 0, woe: 0 },
    onChange: () => Hooks.callAll(TOTALS_CHANGED)
  });
  CONFIG.queries[REQUEST] = (change, { user } = {}) => applyChange(change, user?.isGM ?? false);
}

export function getTotals() {
  const { weal, woe } = game.settings.get(SYSTEM, SETTING);
  return { weal, woe };
}

/**
 * Change the shared totals. Returns true once the change is saved, or shows a warning and returns false.
 * @param {object} change
 * @param {object} [change.set]  New totals, such as { weal: 3 }.
 * @param {object} [change.add]  Amounts to add, such as { weal: -1, woe: 1 }.
 */
export async function changeTotals(change) {
  const problem = await askGM(REQUEST, change);
  return problem ? warn(problem) : true;
}

/** Run a request on the GM's computer. Returns null, or the message that explains the problem. */
export async function askGM(name, request) {
  const gm = game.users.activeGM;
  if (!gm) return "SYNTYCHE.Totals.NoGM";
  try {
    return gm.isSelf ? await CONFIG.queries[name](request, { user: gm }) : await gm.query(name, request, { timeout: 10000 });
  } catch (error) {
    console.error(error);
    return "SYNTYCHE.Totals.NoAnswer";
  }
}

export function warn(message) {
  ui.notifications.warn(game.i18n.localize(message));
  return false;
}

// Changes wait in line, so two players spending at once can't overwrite each other.
let line = Promise.resolve();

/** Runs on the GM's computer. Returns null, or the message that explains the problem. */
export function applyChange({ set = {}, add = {} }, fromGM) {
  const result = line.then(async () => {
    const now = getTotals();
    const next = {};
    for (const id of ["weal", "woe"]) next[id] = Math.trunc(Number(set[id] ?? now[id]) || 0) + Math.trunc(Number(add[id]) || 0);
    if (next.woe < now.woe && !fromGM) return "SYNTYCHE.Totals.GMOnly";
    if (add.weal < 0 && next.weal < 0) return "SYNTYCHE.Totals.WealShort";
    if (add.woe < 0 && next.woe < 0) return "SYNTYCHE.Totals.WoeShort";
    next.weal = Math.min(MAX_WEAL, Math.max(0, next.weal));
    next.woe = Math.max(0, next.woe);
    await game.settings.set(SYSTEM, SETTING, next);
    return null;
  });
  line = result.catch(() => {});
  return result;
}
