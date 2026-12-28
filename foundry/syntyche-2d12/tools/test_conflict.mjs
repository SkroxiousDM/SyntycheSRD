// Checks the conflict rules, what each side can see, and how changes are paid for and saved. Foundry isn't running here, so its parts are stand-ins.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { beforeEach, test } from "node:test";
import { fileURLToPath } from "node:url";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const words = JSON.parse(readFileSync(join(root, "lang/en.json"), "utf8")).SYNTYCHE;
const format = (key, data = {}) => key.replace("SYNTYCHE.", "").split(".").reduce((at, part) => at[part], words).replace(/{(\w+)}/g, (token, name) => data[name]);
let saved, warnings, asGM, actors, posted, nextDice;
globalThis.CONFIG = { queries: {} };
globalThis.Hooks = { on: () => {}, callAll: () => {} };
globalThis.ui = { notifications: { warn: text => warnings.push(text) } };
globalThis.game = {
  i18n: { format, localize: format },
  get user() { return { isGM: asGM }; },
  users: { get activeGM() { return { isSelf: false, query: (name, request) => CONFIG.queries[name](structuredClone(request), { user: { isGM: asGM } }) }; } },
  settings: { register: () => {}, get: (system, name) => saved[name] ?? "public", set: async (system, name, value) => { saved[name] = structuredClone(value); } }
};
globalThis.fromUuid = async uuid => actors[uuid] ?? null;
globalThis.CONFIG.sounds = {};
globalThis.getDocumentClass = () => ({ getSpeaker: () => ({}), create: async data => posted.push(data) });
globalThis.Roll = class {
  constructor(formula) { this.formula = formula; }
  async evaluate() {
    this.dice = [{ results: nextDice.map(result => ({ result })) }];
    this.total = nextDice[0] + nextDice[1] + Number(this.formula.slice(4).replaceAll(" ", ""));
    return this;
  }
};
globalThis.foundry = { abstract: { TypeDataModel: class {} }, data: { fields: {} }, applications: {
  api: { ApplicationV2: class { async _prepareContext() { return {}; } }, DialogV2: {}, HandlebarsApplicationMixin: Base => class extends Base {} },
  handlebars: { renderTemplate: async (path, data) => JSON.stringify(data) }
} };

const { changeConflict, checkRotation, DISPOSITION_SKILLS, dispositionOf, interact, splitShares, suggestedCost } = await import("../module/conflict-rules.mjs");
const { getConflict, registerConflict, requestChange } = await import("../module/conflict-store.mjs");
const { registerSharedTotals } = await import("../module/shared-totals.mjs");
const { ConflictWindow } = await import("../module/conflict.mjs");
const { rollForDisposition } = await import("../module/conflict-setup.mjs");
registerConflict();
registerSharedTotals();

const gm = request => { asGM = true; return requestChange(request); };
const player = request => { asGM = false; return requestChange(request); };
const script = (actors, actions = ["attack", "defend", "feint"]) => actions.map((action, index) => ({ action, actor: actors[index] }));
const here = { conflict: "c", exchange: 1 };
const view = async isGM => { asGM = isGM; return new ConflictWindow()._prepareContext(); };

const setup = (side, field, value) => gm({ type: "setSetup", side, field, value });
/** Skip setup by typing both totals. */
async function skipSetup(party = 8, other = 8) {
  await setup("party", "total", party);
  await setup("gm", "total", other);
  return gm({ type: "finishSetup" });
}

/** Start a conflict with two people on each side, and lock in both scripts. */
async function lockBoth() {
  await gm({ type: "begin", id: "c" });
  for (const [side, id, name, more] of [["party", "k", "Kade"], ["party", "m", "Mira"], ["gm", "v", "Marshal", { leader: true, boss: true }], ["gm", "h", "Hired Gun"]]) {
    await gm({ type: "addPerson", side, person: { id, name, ...more } });
  }
  await skipSetup();
  await player({ type: "lock", ...here, script: script(["k", "m", "k"]) });
  await gm({ type: "lock", ...here, script: script(["v", "h", "v"], ["maneuver", "feint", "attack"]) });
}

beforeEach(() => { saved = { sharedTotals: { weal: 3, woe: 4 }, conflict: { now: null } }; warnings = []; actors = {}; posted = []; nextDice = [7, 8]; });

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

/* ---- Setup ---- */

const character = (name, mine, skills = {}, edge = {}) => ({
  type: "character", name, testUserPermission: () => mine,
  system: { skills: { fight: 0, brawl: 0, stealth: 0, ...skills }, pools: Object.fromEntries(["soma", "metis", "psyche", "pneuma"].map(pool => [pool, { edge: edge[pool] ?? 0 }])) }
});
const adversary = (name, more) => ({ type: "adversary", name, system: { threat: 3, strong: "", strong2: "", poor: "", role: "", powerTags: {}, ...more } });
const tags = (...names) => Object.fromEntries(names.map((name, index) => [`power${index + 1}`, { name, suppressed: name === "broken" }]));

/** The book's example (Running Syntyche §6.1): a Bounty Veteran and a Hired Gun in a Fight. Kade leads Mira and Oz. */
async function setTheScene() {
  actors = {
    k: character("Kade", true, { fight: 3 }, { soma: 2 }), m: character("Mira", false), o: character("Oz", false),
    v: adversary("Bounty Veteran", { threat: 5, strong: "Fight", poor: "Argument", powerTags: tags("shot", "hunts", "broken") }),
    h: adversary("Hired Gun", { strong: "Fight" })
  };
  await gm({ type: "begin", id: "c" });
  await gm({ type: "setType", value: "Fight" });
  for (const id of ["k", "m", "o"]) await gm({ type: "addPerson", side: "party", person: { id, uuid: id, name: actors[id].name, character: true } });
  for (const id of ["v", "h"]) await gm({ type: "addPerson", side: "gm", person: { id, uuid: id, name: actors[id].name } });
}
const tag = (id, field, value = true) => gm({ type: "setTag", side: "gm", id, field, value });
const totalOf = async side => (await view(true)).sides[side === "party" ? 0 : 1].setup.total;
const starts = () => ["party", "gm"].map(side => getConflict().sides[side].start);

test("the Disposition skills match the book's table", () => {
  const book = readFileSync(join(root, "../../docs/2d12System/chapter-2.10-conflict-system.typ"), "utf8").split("<core-conflict-types>")[1].split("<core-scripting-volleys>")[0];
  for (const [type, skills] of Object.entries(DISPOSITION_SKILLS)) {
    const cell = book.split(`[${type}], [`)[1].split("]")[0];
    assert.equal(skills.map(skill => words.Skill[skill]).join(" or "), cell.split(",")[0]);
  }
});

test("the leader's roll and backers set the party's Disposition", async () => {
  await setTheScene();
  assert.equal((await view(true)).canFinish, false);
  await setup("party", "partyLeader", "k");
  asGM = false;
  await rollForDisposition("fight"); // 7 + 8 + 3 + 2 is 20, which gives 6. Two backers make it 8.
  assert.equal(getConflict().sides.party.setup.roll, 20);
  assert.equal(posted.length, 1);
  assert.match(posted[0].content, /20 ÷ 3 = 6/);
  assert.equal(await totalOf("party"), 8);
  await gm({ type: "setPerson", side: "party", id: "o", field: "backing", value: false });
  assert.equal(await totalOf("party"), 7);
  await setup("party", "other", "-2");
  assert.equal(await totalOf("party"), 5);
  // The leader rolls once. The GM can clear the roll or type it.
  asGM = false;
  await rollForDisposition("fight");
  assert.equal(posted.length, 1);
  await setup("party", "roll", "");
  assert.equal(await totalOf("party"), null);
  await setup("party", "roll", "14");
  assert.equal(await totalOf("party"), 3);
  await setup("party", "partyLeader", "m");
  assert.equal(getConflict().sides.party.setup.roll, null);
});

test("only the leader's player or the GM can roll, and the dice must be real", async () => {
  await setTheScene();
  const roll = { type: "rollDisposition", conflict: "c", leader: "m", skill: "fight", dice: [7, 8] };
  assert.equal(await player(roll), false); // Mira isn't the leader yet.
  await setup("party", "partyLeader", "m");
  assert.equal(await player(roll), false); // This player doesn't own Mira.
  assert.equal(warnings.at(-1), words.Conflict.NotLeader);
  assert.equal(await gm({ ...roll, dice: [7, 40] }), false);
  assert.equal(await gm(roll), true);
  assert.equal(await player({ type: "setSetup", side: "party", field: "other", value: 5 }), false);
});

test("the GM side matches the book's example, and Superiority comes off last", async () => {
  await setTheScene();
  assert.equal(await totalOf("gm"), 11);
  await tag("v", "power1");
  await tag("v", "power2");
  await tag("h", "power1"); // Only tags on the one whose value is used count.
  await tag("v", "power3"); // This tag is suppressed.
  assert.equal(await totalOf("gm"), 13);
  await gm({ type: "setType", value: "Argument" }); // The Veteran is poor in this, so he is worth 3, and so is the Hired Gun.
  assert.equal(await totalOf("gm"), 6);
  await setup("gm", "valueFrom", "h");
  assert.equal(await totalOf("gm"), 4);
  await setup("gm", "other", "-20");
  assert.equal(await totalOf("gm"), 1);
  await setup("party", "foe", true);
  assert.equal(await totalOf("gm"), 0);
});

test("Ambush counts once, and only while a Trickster is there", async () => {
  await setTheScene();
  await setup("gm", "ambush", true);
  assert.equal(await totalOf("gm"), 11);
  actors.h.system.role = "trickster";
  assert.equal(await totalOf("gm"), 13);
  actors.v.system.role = "trickster";
  assert.equal(await totalOf("gm"), 13);
});

test("someone without a sheet uses the value the GM types", async () => {
  await gm({ type: "begin", id: "c" });
  await gm({ type: "addPerson", side: "gm", person: { id: "x", name: "Guard" } });
  assert.equal(await totalOf("gm"), null);
  await gm({ type: "setPerson", side: "gm", id: "x", field: "value", value: "4" });
  assert.equal(await totalOf("gm"), 4);
});

test("players never get the GM side's sum", async () => {
  await setTheScene();
  await tag("v", "power1");
  await setup("gm", "note", "secret");
  await setup("gm", "battlefield", true);
  const { sides } = await view(false);
  assert.deepEqual(Object.keys(sides[1].setup), ["hidden", "superiority"]);
  assert.equal(sides[1].setup.superiority[1].ticked, true);
  assert.deepEqual(sides[1].people, [{ name: "Bounty Veteran" }, { name: "Hired Gun" }]);
  assert.ok(sides[0].setup.lines.length);
  assert.doesNotMatch(JSON.stringify(await view(false)), /secret|hunts|"value"/);
  await skipSetup();
  assert.doesNotMatch(JSON.stringify(await view(false)), /secret|power1|"value"/);
});

test("finishing saves both totals and opens the scripts, and the GM can go back until a script is locked", async () => {
  await setTheScene();
  await setup("party", "partyLeader", "k");
  assert.equal(await gm({ type: "finishSetup" }), false);
  assert.equal(await player({ type: "lock", ...here, script: script(["k", "m", "k"]) }), false);
  await setup("party", "roll", "20");
  await setup("gm", "players", true);
  await gm({ type: "finishSetup" });
  assert.deepEqual(starts(), [7, 11]);
  assert.equal((await view(false)).scripting, true);
  assert.equal(await setup("party", "other", 5), false);
  await gm({ type: "backToSetup" });
  assert.equal((await view(true)).settingUp, true);
  await gm({ type: "finishSetup" });
  await player({ type: "lock", ...here, script: script(["k", "m", "k"]) });
  assert.equal((await view(true)).canGoBack, false);
  assert.equal(await gm({ type: "backToSetup" }), false);
});

test("a side at 0 ends the conflict before scripting", async () => {
  for (const [party, other, winner] of [[0, 5, "gm"], [5, 0, "party"], [0, 0, "mutual"]]) {
    await gm({ type: "end" });
    await gm({ type: "begin", id: "c" });
    await skipSetup(party, other);
    const { defeat, scripting, canGoBack } = await view(false);
    assert.equal(defeat.title, words.Setup.Winner[winner]);
    assert.deepEqual([scripting, canGoBack], [false, true]);
    assert.equal(await gm({ type: "backToSetup" }), true);
  }
});

test("a boss side splits its total as the book says", async () => {
  assert.deepEqual([splitShares(14, 2), splitShares(7, 2), splitShares(3, 2), splitShares(9, 0)], [[10, 2, 2], [4, 2, 1], [2, 1, 0], [9]]);
  await setTheScene();
  await gm({ type: "setSide", side: "gm", field: "bossSide", value: true });
  assert.equal(await skipSetup(8, 7), false);
  assert.equal(warnings.at(-1), words.Conflict.OneBoss);
  await gm({ type: "setPerson", side: "gm", id: "h", field: "boss", value: true });
  assert.equal(await skipSetup(8, 7), true);
  assert.deepEqual(getConflict().sides.gm.participants.map(({ share }) => share), [2, 5]);
  assert.equal(dispositionOf(getConflict().sides.gm), 7);
});

test("a conflict saved by version 0.8.0 carries on with its scripts", async () => {
  const side = () => ({ objective: "", start: 8, current: 6, bossSide: false, participants: [{ id: "k", name: "Kade", out: false, acted: false, boss: false, leader: false, share: 0 }], script: null, last: "" });
  saved.conflict.now = { id: "c", type: "Fight", exchange: 1, revealed: 0, sides: { party: side(), gm: side() } };
  const { scripting, canGoBack } = await view(true);
  assert.deepEqual([scripting, canGoBack], [true, false]);
  assert.equal(await player({ type: "lock", ...here, script: script(["k", "k", "k"]) }), true);
  assert.equal(await gm({ type: "removePerson", side: "gm", id: "k" }), true);
});
