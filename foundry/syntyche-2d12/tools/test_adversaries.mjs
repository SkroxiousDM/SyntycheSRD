// Checks the adversary rules, sheet, rolls and Specials against the book's Rank and Role tables and its eight ready-made cards.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { beforeEach, test } from "node:test";
import { fileURLToPath } from "node:url";
import { linkReferences, listReferences, makeItems } from "./build-packs.js";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const read = path => JSON.parse(readFileSync(join(root, path), "utf8"));
const words = read("lang/en.json").SYNTYCHE;
const book = read("src/packs/adversary-rules.json");
const cards = read("src/packs/adversaries.json");
const references = read("src/packs/references.json");

let answers, dice, totals, shown, posted, warnings;
const format = (key, data = {}) => key.replace("SYNTYCHE.", "").split(".").reduce((at, part) => at[part], words).replace(/{(\w+)}/g, (token, name) => data[name]);
const gm = { isSelf: true, isGM: true };
class Field {}
globalThis.document = { createElement: () => ({}) };
globalThis.CONFIG = { queries: {}, sounds: {} };
globalThis.Hooks = { on: () => 1, off: () => {}, callAll: () => {} };
globalThis.ui = { notifications: { warn: text => warnings.push(text) } };
globalThis.game = {
  i18n: { format, localize: format }, user: { isGM: true }, users: { activeGM: gm },
  settings: {
    register: () => {},
    get: (scope, name) => ({ messageMode: "ic" })[name] ?? { ...totals, conditions: [], truths: [] },
    set: async (scope, name, value) => { totals = value; }
  }
};
globalThis.getDocumentClass = () => ({ getSpeaker: () => ({}), create: async (data, options) => posted.push({ ...data, ...options, ...shown }) });
// Uses up the dice each test sets. The first is the Complication die, and the rest are the others.
globalThis.Roll = class {
  async evaluate() {
    const [complication, ...others] = dice;
    this.dice = [{ total: complication }, { results: others.map(result => ({ result })) }];
    return this;
  }
};
globalThis.foundry = {
  data: { fields: Object.fromEntries(["Array", "Boolean", "HTML", "Number", "Object", "Schema", "String"].map(name => [`${name}Field`, Field])) },
  abstract: { TypeDataModel: class {} },
  utils: { randomID: () => "new" },
  dice: { terms: {} },
  applications: {
    api: { ApplicationV2: class {}, HandlebarsApplicationMixin: Base => class extends Base {}, DialogV2: { input: async () => answers } },
    handlebars: { renderTemplate: async (path, context) => { shown = context; return ""; } },
    sheets: { ActorSheetV2: class { constructor(actor) { this.document = actor; this.isEditable = true; } async _prepareContext() { return {}; } } }
  }
};

const rules = await import("../module/adversary-rules.mjs");
const { registerSharedTotals } = await import("../module/shared-totals.mjs");
const { AdversarySheet } = await import("../module/adversary-sheet.mjs");
const { fillCard, describeFill } = await import("../module/adversary-fill.mjs");
const { rollRating } = await import("../module/adversary-roll.mjs");
const { readSpecial, useSpecial } = await import("../module/specials.mjs");
registerSharedTotals();

const adversary = name => {
  const { system } = structuredClone(makeItems("adversaries").find(actor => actor.name === name));
  return { id: "a", name, isOwner: true, system, _source: { name, system }, changes: null, async update(changes) { this.changes = changes; } };
};
const roll = (actor, id, given) => { answers = { difficulty: "9", bought: "0", free: "0", ...given }; return rollRating(actor, id); };

beforeEach(() => { totals = { weal: 0, woe: 5 }; posted = []; warnings = []; shown = null; });

test("the Rank and Role tables match the book", () => {
  for (const [rank, { values, ...numbers }] of Object.entries(book.ranks)) {
    assert.deepEqual(rules.RANKS[rank], numbers, rank);
    assert.deepEqual(values, [rules.conflictValue(numbers.threat, "strong"), numbers.threat, rules.conflictValue(numbers.threat, "poor")]);
  }
  assert.deepEqual(rules.ROLES, Object.fromEntries(Object.entries(book.roles).map(([id, { best, trait }]) => [id, { best, trait }])));
  for (const [id, { name, text }] of Object.entries(book.roles)) {
    assert.equal(words.Role[id], name);
    assert.equal(words.RoleTrait[id], linkReferences(text, references));
  }
});

test("Fill in gives the numbers on all eight of the book's cards", () => {
  for (const { name, rank, role, ratings, threat, shrugs, roleTrait, strong, poor } of cards) {
    const best = rules.ROLES[role].best.find(id => ratings[id] === rules.RANKS[rank].best);
    const weak = ratings.feint === null ? rules.NO_FEINT : rules.ACTIONS.find(id => ratings[id] === rules.RANKS[rank].weak);
    assert.ok(rules.weakChoices(best).includes(weak), name);
    assert.deepEqual(rules.planFill({ rank, role, best, weak }), { threat, shrugs, ratings, roleTrait }, name);
    for (const [, value] of strong) assert.equal(value, rules.conflictValue(threat, "strong"), name);
    for (const [, value] of poor) assert.equal(value, rules.conflictValue(threat, "poor"), name);
  }
});

test("the Fill in window lists changes, then saves only what it says", async () => {
  const marshal = adversary("The Iron Marshal");
  const plan = rules.planFill({ rank: "great", role: "leader", best: "defend", weak: "feint" });
  assert.deepEqual(describeFill(marshal.system, plan), []);
  marshal.system.shrugs.value = 1;
  assert.deepEqual(describeFill(marshal.system, plan), ["Shrugs: 1 of 2 becomes 2 of 2"]);

  const pack = adversary("Hound Pack");
  answers = { best: "maneuver", weak: rules.NO_FEINT, bodies: "6" };
  await fillCard(pack);
  assert.deepEqual(pack.changes["system.bodies"], { value: 6, max: 6 });
  assert.equal(pack.changes["system.ratings"].feint, null);
  assert.ok(!("system.shrugs" in pack.changes));

  answers = null;
  await fillCard(marshal);
  assert.equal(marshal.changes, null);
});

test("a player sees only the name, Tell and known weaknesses", async () => {
  const marshal = adversary("The Iron Marshal");
  marshal.isOwner = false;
  marshal.system.weaknessTags.weakness2.known = true;
  game.user.isGM = false;
  const view = await new AdversarySheet(marshal)._prepareContext();
  game.user.isGM = true;
  assert.deepEqual(Object.keys(view).sort(), ["known", "name", "seesAll", "tell"]);
  assert.deepEqual(view.known.map(tag => tag.name), ["believes the old stories"]);
  assert.equal(view.tell, marshal.system.tell);

  const full = await new AdversarySheet(marshal)._prepareContext();
  assert.ok(full.seesAll && full.canFill);
  assert.match(full.traitText, /minion groups/);
});

test("a roll takes its Woe and shows the outcome and Power without naming tags", async () => {
  dice = [4, 9, 11];
  await roll(adversary("Bounty Veteran"), "attack", { bought: "1", power1: true, otherModifier: "1" });
  const [card] = posted;
  assert.equal(totals.woe, 4);
  assert.equal(card.total, 4 + 11 + 4 + 1);
  assert.equal(card.outcomeLabel, "Clean Success");
  assert.equal(card.totalPower, 1 + 3 + 1);
  assert.deepEqual(card.dropped, [9]);
  assert.equal(card.messageMode, "public");
  assert.ok(!JSON.stringify(card).includes("silver-and-wood"));
});

test("a suppressed tag adds nothing", async () => {
  const veteran = adversary("Bounty Veteran");
  veteran.system.powerTags.power1.suppressed = true;
  dice = [4, 5];
  await roll(veteran, "attack", { difficulty: "12", power1: true });
  assert.equal(posted[0].totalPower, 1);
});

test("a roll stops when Woe is short, the dice go past two or the rating is blank", async () => {
  const hounds = adversary("Hound Pack");
  totals.woe = 1;
  await roll(hounds, "attack", { bought: "2" });
  await roll(hounds, "attack", { bought: "1", free: "2" });
  await roll(hounds, "feint");
  assert.equal(posted.length, 0);
  assert.equal(totals.woe, 1);
  assert.deepEqual(warnings, [
    "These dice cost 2 Woe. You are 1 short.",
    "A roll can have 2 bonus dice at most, counting free dice.",
    "This adversary has no Feint rating."
  ]);
});

test("a versus roll shows what a win, loss or tie would mean", async () => {
  dice = [6, 6];
  await roll(adversary("Bounty Veteran"), "attack", { difficulty: "versus", power1: true });
  const { versus, outcomeLabel } = posted[0];
  assert.equal(outcomeLabel, undefined);
  assert.match(versus.win, /Critical Success, 3 Power/);
  assert.match(versus.loss, /Critical Failure/);
  assert.deepEqual(rules.versusOutcomes({ complication: 9, other: 2 }), { win: "successWithComplication", loss: "failureWithComplication" });
});

test("using a Special takes its Woe first and stops if it is short", async () => {
  const warden = adversary("Gate Warden");
  await useSpecial(warden, "special2");
  assert.equal(totals.woe, 3);
  assert.equal(posted[0].name, "Lockdown");
  assert.match(posted[0].text, /<a href="[^"]+#adv-lockdown"[^>]*>§7\.11<\/a>/);
  totals.woe = 1;
  await useSpecial(warden, "special2");
  assert.equal(totals.woe, 1);
  assert.equal(posted.length, 1);
});

test("section numbers become links, and typed text can't add code", () => {
  const { plain, links } = listReferences("See {{ref:adv-reinforcements|§§}}, {{ref:adv-last-stand|}} and {{ref:adv-last-stand}}.", references);
  assert.equal(plain, "See §§6.5, 7.1 and §7.1.");
  assert.equal(links.length, 2);
  assert.equal(rules.linkSections(plain, links).match(/<a /g).length, 3);
  assert.equal(rules.linkSections("§7.15 and 17.1", links), "§7.15 and 17.1");
  assert.equal(rules.linkSections('<img src="x">'), "&lt;img src=&quot;x&quot;&gt;");
});

test("editing a Special keeps its links", () => {
  assert.deepEqual(readSpecial({ name: " Rush ", cost: "-2", text: "Go." }), { id: "new", name: "Rush", cost: 0, costNote: "", text: "Go.", links: [] });
  const old = { id: "a", links: [{ section: "7.1", url: "x" }] };
  assert.deepEqual(readSpecial({ name: "", cost: "2" }, old), { ...old, name: "Unnamed", cost: 2, costNote: "", text: "" });
});
