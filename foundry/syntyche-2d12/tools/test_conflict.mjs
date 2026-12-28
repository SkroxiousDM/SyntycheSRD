// Checks the conflict rules, what each side can see, and how changes are paid for and saved. Foundry isn't running here, so its parts are stand-ins.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { beforeEach, test } from "node:test";
import { fileURLToPath } from "node:url";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const words = JSON.parse(readFileSync(join(root, "lang/en.json"), "utf8")).SYNTYCHE;
const format = (key, data = {}) => key.replace("SYNTYCHE.", "").split(".").reduce((at, part) => at[part], words).replace(/{(\w+)}/g, (token, name) => data[name]);
let saved, warnings, asGM;
globalThis.CONFIG = { queries: {} };
globalThis.Hooks = { on: () => {}, callAll: () => {} };
globalThis.ui = { notifications: { warn: text => warnings.push(text) } };
globalThis.game = {
  i18n: { format, localize: format },
  get user() { return { isGM: asGM }; },
  users: { get activeGM() { return { isSelf: false, query: (name, request) => CONFIG.queries[name](structuredClone(request), { user: { isGM: asGM } }) }; } },
  settings: { register: () => {}, get: (system, name) => saved[name], set: async (system, name, value) => { saved[name] = structuredClone(value); } }
};
globalThis.foundry = { applications: {
  api: { ApplicationV2: class { async _prepareContext() { return {}; } }, DialogV2: {}, HandlebarsApplicationMixin: Base => class extends Base {} },
  handlebars: {}
} };

const { changeConflict, checkRotation, dispositionOf, interact, suggestedCost } = await import("../module/conflict-rules.mjs");
const { getConflict, registerConflict, requestChange } = await import("../module/conflict-store.mjs");
const { registerSharedTotals } = await import("../module/shared-totals.mjs");
const { ConflictWindow } = await import("../module/conflict.mjs");
registerConflict();
registerSharedTotals();

const gm = request => { asGM = true; return requestChange(request); };
const player = request => { asGM = false; return requestChange(request); };
const script = (actors, actions = ["attack", "defend", "feint"]) => actions.map((action, index) => ({ action, actor: actors[index] }));
const here = { conflict: "c", exchange: 1 };
const view = async isGM => { asGM = isGM; return new ConflictWindow()._prepareContext(); };

/** Start a conflict with two people on each side, and lock in both scripts. */
async function lockBoth() {
  await gm({ type: "begin", id: "c" });
  for (const [side, id, name, more] of [["party", "k", "Kade"], ["party", "m", "Mira"], ["gm", "v", "Marshal", { leader: true, boss: true }], ["gm", "h", "Hired Gun"]]) {
    await gm({ type: "addPerson", side, person: { id, name, ...more } });
  }
  await player({ type: "lock", ...here, script: script(["k", "m", "k"]) });
  await gm({ type: "lock", ...here, script: script(["v", "h", "v"], ["maneuver", "feint", "attack"]) });
}

beforeEach(() => { saved = { sharedTotals: { weal: 3, woe: 4 }, conflict: { now: null } }; warnings = []; });

test("actions interact as the book's table says", () => {
  const book = readFileSync(join(root, "../../docs/2d12System/chapter-2.10-conflict-system.typ"), "utf8").split("==== Action Interactions")[1];
  const rows = [...book.matchAll(/^ {2}\[(Attack|Defend|Feint|Maneuver)\], \[(.+?)\], \[(.+?)\], \[(.+?)\], \[(.+?)\],$/gm)];
  assert.equal(rows.length, 4);
  const columns = ["Attack", "Defend", "Feint", "Maneuver"];
  for (const [, mine, ...cells] of rows) {
    cells.forEach((cell, index) => {
      const theirs = columns[index];
      const expected = cell.includes(";") ? [mine, theirs].map(name => cell.match(new RegExp(`${name} (\\w+)`))[1]) : [cell.toLowerCase(), cell.toLowerCase()];
      assert.deepEqual(interact(mine.toLowerCase(), theirs.toLowerCase()), expected, `${mine} and ${theirs}`);
    });
  }
});

test("rotation warns about repeats, and rounds carry on into the next exchange", () => {
  const person = (id, more) => ({ id, out: false, acted: false, boss: false, share: 1, ...more });
  const side = (participants, more) => ({ participants, last: "", bossSide: false, ...more });
  const three = [person("a"), person("b"), person("c")];
  assert.deepEqual(checkRotation(side(three), ["a", "b", "c"]), ["", "", ""]);
  assert.deepEqual(checkRotation(side(three), ["a", "b", "a"]), ["", "", "acted"]);
  assert.deepEqual(checkRotation(side(three), ["a", "a", ""]), ["", "twice", ""]);
  assert.deepEqual(checkRotation(side([person("a"), person("b")]), ["a", "b", "a"]), ["", "", ""]);
  assert.deepEqual(checkRotation(side([person("a")], { last: "a" }), ["a", "a", "a"]), ["", "", ""]);
  assert.deepEqual(checkRotation(side([person("a", { acted: true }), person("b"), person("c", { acted: true })], { last: "a" }), ["c", "b", "b"]), ["acted", "", "twice"]);
  assert.deepEqual(checkRotation(side([person("a"), person("b", { out: true })]), ["b", "a", "a"]), ["out", "", ""]);
  // A boss can act once in every exchange, and an escort with no share is cleared.
  const boss = [person("x", { boss: true, acted: true }), person("y"), person("z")];
  assert.deepEqual(checkRotation(side(boss, { bossSide: true, last: "q" }), ["x", "y", "x"]), ["", "", "acted"]);
  assert.deepEqual(checkRotation(side([person("x", { boss: true }), person("y", { share: 0 })], { bossSide: true }), ["x", "x", "y"]), ["", "", "out"]);
});

test("a boss side adds up its shares and drops those of anyone who is out", async () => {
  await lockBoth();
  await gm({ type: "setSide", side: "gm", field: "bossSide", value: true });
  await gm({ type: "setPerson", side: "gm", id: "v", field: "share", value: "10" });
  await gm({ type: "setPerson", side: "gm", id: "h", field: "share", value: "2" });
  assert.equal(dispositionOf(getConflict().sides.gm), 12);
  await gm({ type: "setPerson", side: "gm", id: "h", field: "out", value: true });
  assert.equal(dispositionOf(getConflict().sides.gm), 10);
});

test("neither side can see the other's hidden actions", async () => {
  await lockBoth();
  await gm({ type: "setPerson", side: "gm", id: "v", field: "name", value: "The Marshal" });
  for (const isGM of [true, false]) {
    const { sides, volleys } = await view(isGM);
    const [mine, theirs] = isGM ? [sides[1], sides[0]] : sides;
    assert.equal(mine.script.length, 3);
    assert.equal(theirs.script, null);
    assert.equal(theirs.status, "Locked in");
    assert.ok(theirs.draft.every(step => step.actions.every(action => !action.selected) && !step.problem));
    assert.equal(volleys.length, 0);
  }
});

test("volleys are revealed one at a time, once both sides lock in", async () => {
  await gm({ type: "begin", id: "c" });
  assert.equal(await gm({ type: "reveal", revealed: 0 }), false);
  await gm({ type: "end" });
  await lockBoth();
  assert.equal(await player({ type: "reveal", revealed: 0 }), false);
  await gm({ type: "reveal", revealed: 0 });
  assert.equal(await gm({ type: "reveal", revealed: 0 }), false); // A second GM pressed the same button.
  let { volleys } = await view(false);
  assert.equal(volleys.length, 1);
  assert.deepEqual(volleys[0].actions.map(({ action, name, result }) => [action, name, result]), [
    ["Attack", "Kade", "Versus: compare totals"], ["Maneuver", "Marshal", "Versus: compare totals"]
  ]);
  await gm({ type: "reveal", revealed: 1 });
  ({ volleys } = await view(false));
  assert.deepEqual(volleys[1].actions.map(({ trumped }) => trumped), [true, false]);
  assert.equal(await gm({ type: "nextExchange" }), false);
  await gm({ type: "reveal", revealed: 2 });
  await gm({ type: "nextExchange" });
  const { exchange, revealed, sides } = getConflict();
  assert.deepEqual([exchange, revealed, sides.party.script, sides.gm.script], [2, 0, null, null]);
  // Kade and Mira both acted, so Kade's second turn opened a new round.
  assert.deepEqual(sides.party.participants.map(({ acted }) => acted), [true, false]);
  assert.equal(sides.party.last, "k");
});

test("changing a script takes its cost, keeps the actor and stops if points are short", async () => {
  await lockBoth();
  const change = { type: "change", ...here, volley: 1, action: "maneuver" };
  assert.equal(await player({ ...change, cost: 0 }), true); // A player can't set their own price.
  assert.equal(saved.sharedTotals.weal, 1);
  assert.deepEqual(getConflict().sides.party.script[1], { action: "maneuver", actor: "m" });
  assert.equal(await player({ ...change, action: "feint" }), false);
  assert.equal(getConflict().sides.party.script[1].action, "maneuver");
  assert.deepEqual(warnings, ["The party doesn't have enough Weal."]);

  assert.equal(suggestedCost(getConflict().sides.gm), 2);
  assert.equal(await gm({ ...change, cost: "2" }), true);
  assert.equal(saved.sharedTotals.woe, 2);
  assert.equal(await gm({ ...change, cost: "2" }), false); // It is already a Maneuver.
  assert.equal(saved.sharedTotals.woe, 2);
  await gm({ type: "setPerson", side: "gm", id: "v", field: "out", value: true });
  assert.equal(suggestedCost(getConflict().sides.gm), 3);
  await gm({ type: "reveal", revealed: 0 });
  assert.equal(await gm({ ...change, volley: 0, action: "defend", cost: "1" }), false);
});

test("a script must be complete, current and locked in only once", async () => {
  await lockBoth();
  const { conflict } = saved;
  assert.equal(await player({ type: "lock", ...here, script: script(["m", "k", "m"]) }), false);
  await gm({ type: "end" });
  assert.equal(getConflict(), null);
  assert.equal(await player({ type: "lock", ...here, script: script(["k", "m", "k"]) }), false);
  const open = structuredClone(conflict.now);
  open.sides.party.script = null;
  assert.equal(changeConflict(open, { type: "lock", ...here, script: script(["v", "m", "k"]) }, false).problem, "Incomplete");
  assert.equal(changeConflict(open, { type: "lock", ...here, exchange: 2, script: script(["k", "m", "k"]) }, false).problem, "TooLate");
});

test("copies of an adversary get numbers, and a character joins once", async () => {
  await gm({ type: "begin", id: "c" });
  for (const id of ["1", "2", "3"]) await gm({ type: "addPerson", side: "gm", person: { id, name: "Hired Gun", uuid: "Actor.g" } });
  assert.deepEqual(getConflict().sides.gm.participants.map(({ name }) => name), ["Hired Gun", "Hired Gun 2", "Hired Gun 3"]);
  const kade = { type: "addPerson", side: "party", person: { id: "k", name: "Kade", uuid: "Actor.k", character: true } };
  assert.deepEqual([await gm(kade), await gm(kade)], [true, false]);
  await gm({ type: "removePerson", side: "gm", id: "2" });
  assert.equal(getConflict().sides.gm.participants.length, 2);
});

test("current Disposition follows the start until it changes", async () => {
  await gm({ type: "begin", id: "c" });
  const set = (field, value) => gm({ type: "setSide", side: "party", field, value });
  await set("start", "8");
  assert.equal(getConflict().sides.party.current, 8);
  await set("current", "5");
  await set("start", "9");
  assert.deepEqual([getConflict().sides.party.current, getConflict().sides.party.start], [5, 9]);
});

test("nobody is removed while their side is locked in", async () => {
  await lockBoth();
  assert.equal(await gm({ type: "removePerson", side: "party", id: "m" }), false);
});
