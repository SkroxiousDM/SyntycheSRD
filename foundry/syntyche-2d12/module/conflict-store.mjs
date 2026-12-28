// Saves the conflict. Only a GM's account can do that, so players' changes go through the active GM.
import { changeConflict } from "./conflict-rules.mjs";
import { applyChange, askGM, warn } from "./shared-totals.mjs";

const SYSTEM = "syntyche-2d12";
const SETTING = "conflict";
const REQUEST = `${SYSTEM}.changeConflict`;

/** Runs on every screen when the conflict changes. */
export const CONFLICT_CHANGED = `${SYSTEM}.conflictChanged`;

export function registerConflict() {
  game.settings.register(SYSTEM, SETTING, {
    scope: "world",
    config: false,
    type: Object,
    default: { now: null },
    onChange: () => Hooks.callAll(CONFLICT_CHANGED)
  });
  CONFIG.queries[REQUEST] = (request, { user } = {}) => applyRequest(request, user?.isGM ?? false);
}

/** The saved conflict, or null if there isn't one. */
export function getConflict() {
  return game.settings.get(SYSTEM, SETTING).now ?? null;
}

/** Ask for a change. Returns true once it is saved, or shows a warning and returns false. */
export async function requestChange(request) {
  const problem = await askGM(REQUEST, request);
  return problem ? warn(problem) : true;
}

// Changes wait in line, so two people can't overwrite each other.
let line = Promise.resolve();

/** Runs on the GM's computer. Takes any price first. Returns null, or the message that explains the problem. */
function applyRequest(request, fromGM) {
  const result = line.then(async () => {
    const { next, price, problem } = changeConflict(getConflict(), request, fromGM);
    if (problem) return `SYNTYCHE.Conflict.${problem}`;
    const short = price && await applyChange({ add: price }, fromGM);
    if (short) return short;
    await game.settings.set(SYSTEM, SETTING, { now: next });
    return null;
  });
  line = result.catch(() => {});
  return result;
}
