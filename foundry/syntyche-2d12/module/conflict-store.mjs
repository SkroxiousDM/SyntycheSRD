// Saves the conflict. Only a GM's account can do that, so players' changes go through the active GM.
import { SIDES, changeConflict, stageOf } from "./conflict-rules.mjs";
import { SKILLS } from "./data-models.mjs";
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
  CONFIG.queries[REQUEST] = (request, { user } = {}) => applyRequest(request, user);
}

/** The saved conflict, or null if there isn't one. */
export function getConflict() {
  return game.settings.get(SYSTEM, SETTING).now ?? null;
}

/**
 * Read what setup needs from the participants' sheets. A participant without a sheet is left out.
 * @param {object} conflict
 * @param {string[]} sides   Which sides to read.
 * @param {object} user      Whose characters to mark as "mine".
 */
export async function readSheets(conflict, sides, user) {
  const sheets = {};
  if (!conflict || stageOf(conflict) !== "setup") return sheets;
  for (const { id, uuid } of sides.flatMap(side => conflict.sides[side].participants)) {
    const actor = uuid ? await fromUuid(uuid) : null;
    if (!actor) continue;
    const { system } = actor;
    if (actor.type === "character") {
      sheets[id] = {
        mine: Boolean(user && actor.testUserPermission(user, "OWNER")),
        skills: Object.fromEntries(Object.entries(SKILLS).map(([skill, pool]) => [skill, { rating: system.skills[skill], edge: system.pools[pool].edge, pool }]))
      };
    } else {
      const { threat, strong, strong2, poor, role, powerTags } = system;
      sheets[id] = { threat, strong, strong2, poor, role, tags: Object.entries(powerTags).map(([tag, { name, suppressed }]) => ({ id: tag, name, suppressed })).filter(tag => tag.name) };
    }
  }
  return sheets;
}

/** Ask for a change. Returns true once it is saved, or shows a warning and returns false. */
export async function requestChange(request) {
  const problem = await askGM(REQUEST, request);
  return problem ? warn(problem) : true;
}

// Changes wait in line, so two people can't overwrite each other.
let line = Promise.resolve();

/** Runs on the GM's computer. Takes any price first. Returns null, or the message that explains the problem. */
function applyRequest(request, user) {
  const fromGM = user?.isGM ?? false;
  const result = line.then(async () => {
    const saved = getConflict();
    const { next, price, problem } = changeConflict(saved, request, fromGM, await readSheets(saved, SIDES, user));
    if (problem) return `SYNTYCHE.Conflict.${problem}`;
    const short = price && await applyChange({ add: price }, fromGM);
    if (short) return short;
    await game.settings.set(SYSTEM, SETTING, { now: next });
    return null;
  });
  line = result.catch(() => {});
  return result;
}
