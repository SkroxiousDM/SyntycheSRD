// Checks what happens when Descriptors, Playbooks and Focuses are dropped on a character, using the real compendium entries.
import assert from "node:assert/strict";
import { test } from "node:test";
import { linkReferences, makeItems } from "./build-packs.js";

let answers;
const warnings = [];
globalThis.document = { createElement: () => ({}) };
globalThis.game = { i18n: { format: (key, data) => `${key} ${JSON.stringify(data)}` }, user: { isGM: false } };
globalThis.ui = { notifications: { warn: text => warnings.push(text) } };
let shown;
globalThis.foundry = {
  applications: {
    api: { DialogV2: { input: async () => answers } },
    handlebars: { renderTemplate: async (path, context) => { shown = context; return ""; } }
  }
};
const { addEntry } = await import("../module/drop.mjs");
const { abilityView, chooseAbilities, chosenAbilities } = await import("../module/abilities.mjs");

const packs = ["descriptors", "playbooks", "focuses"].flatMap(makeItems);
const entry = name => {
  const data = packs.find(item => item.name === name);
  return { ...data, toObject: () => structuredClone(data) };
};
const POOLS = ["soma", "metis", "psyche", "pneuma"];

/** A stand-in for a Foundry Actor that saves the way Foundry does. Text that was never filled in is undefined, not blank. */
function character() {
  const system = {
    descriptor: undefined, playbook: undefined, focus: undefined, abilities: [], tyche: { refresh: 3 },
    pools: Object.fromEntries(POOLS.map(id => [id, { value: 0, max: 0, edge: 0 }])),
    tags: Object.fromEntries(Array.from({ length: 12 }, (_, index) => [`tag${index + 1}`, { name: undefined, burned: false }]))
  };
  let made = 0;
  return {
    name: "Test", items: [], system, _source: { system },
    async createEmbeddedDocuments(kind, list) {
      const added = list.map(data => ({ ...data, id: `item${++made}` }));
      this.items.push(...added);
      return added;
    },
    async deleteEmbeddedDocuments(kind, ids) { this.items = this.items.filter(item => !ids.includes(item.id)); },
    async update(changes) {
      const merge = (to, from) => Object.entries(from).forEach(([key, value]) => {
        if (value && typeof value === "object" && !Array.isArray(value)) merge(to[key], value);
        else to[key] = value;
      });
      for (const [path, value] of Object.entries(changes)) merge(system, { [path.replace("system.", "")]: value });
    }
  };
}
const drop = (actor, name, given = {}) => { answers = { changePools: true, ...given }; return addEntry(actor, entry(name)); };
const maxima = actor => POOLS.map(id => actor.system.pools[id].max);
const edges = actor => POOLS.map(id => actor.system.pools[id].edge);
const tags = actor => Object.values(actor.system.tags).map(tag => tag.name).filter(Boolean);
const twoTags = { tag0: true, tag1: true, edge: "0" };
const bellator = entry("Bellator").system;
const base = POOLS.map(id => bellator.pools[id]);

test("a Descriptor and Playbook give the same character in either order", async () => {
  const [one, two] = [character(), character()];
  await drop(one, "Burly");
  await drop(one, "Bellator", twoTags);
  await drop(two, "Bellator", twoTags);
  await drop(two, "Burly");
  for (const actor of [one, two]) {
    assert.deepEqual(maxima(actor), [base[0] + 2, ...base.slice(1)]);
    assert.deepEqual(POOLS.map(id => actor.system.pools[id].value), maxima(actor));
    assert.deepEqual(edges(actor), [2, 1, 0, 0]);
    assert.equal(actor.system.descriptor, "Burly");
    assert.equal(actor.system.playbook, "Bellator");
    assert.equal(tags(actor).length, 4);
    assert.equal(actor.items.length, 2);
  }
});

test("swapping entries moves their points and tags, and keeps what the player added", async () => {
  const actor = character();
  await drop(actor, "Burly");
  await drop(actor, "Bellator", twoTags);
  actor.system.pools.metis.max += 4;
  actor.system.pools.metis.value += 4;
  actor.system.pools.soma.value = 1;
  actor.system.tags.tag12 = { name: "Old Lantern", burned: true };
  await drop(actor, "Charismatic");
  assert.deepEqual(maxima(actor), [base[0], base[1] + 4, base[2], base[3] + 2]);
  assert.equal(actor.system.pools.soma.value, 0);
  assert.deepEqual(tags(actor).filter(name => entry("Burly").system.tags.some(tag => tag.name === name)), []);
  await drop(actor, "Savant", { ...twoTags, edge: "1" });
  const savant = entry("Savant").system.pools;
  assert.deepEqual(maxima(actor), [savant.soma, savant.metis + 4, savant.psyche, savant.pneuma + 2]);
  assert.deepEqual(edges(actor), [0, 1, 2, 0]);
  assert.equal(tags(actor).length, 5);
  assert.deepEqual(actor.system.tags.tag12, { name: "Old Lantern", burned: true });
  assert.deepEqual(actor.items.map(item => item.type).sort(), ["descriptor", "playbook"]);
});

test("a finished character can add entries without changing the pools, and Cancel changes nothing", async () => {
  const actor = character();
  actor.system.pools.soma = { value: 9, max: 16, edge: 2 };
  answers = null;
  const before = structuredClone(actor.system);
  assert.equal(await addEntry(actor, entry("Burly")), null);
  assert.deepEqual([actor.system, actor.items], [before, []]);
  await drop(actor, "Burly", { changePools: false });
  await drop(actor, "Bellator", { ...twoTags, edge: undefined, changePools: false });
  assert.deepEqual(actor.system.pools, before.pools);
  assert.equal(tags(actor).length, 4);
});

test("an Adept gets Arcana or Tech Edge and a Domain tag, which leaves with the Playbook", async () => {
  const actor = character();
  await drop(actor, "Adept", { ...twoTags, edge: "5", domain: " fire " });
  assert.deepEqual(edges(actor), [0, 0, 2, 1]);
  assert.ok(tags(actor).includes("Domain: fire"));
  actor.system.tags.tag8.name = "Domain: shadows";
  await drop(actor, "Adept", { ...twoTags, edge: "0", domain: "machines" });
  assert.equal(shown.domain, "fire");
  assert.deepEqual(tags(actor).filter(name => name.startsWith("Domain")).sort(), ["Domain: machines", "Domain: shadows"]);
  await drop(actor, "Furcifer", twoTags);
  assert.equal(tags(actor).length, 2);
});

test("the same entry again keeps burned tags, and full slots give a warning", async () => {
  const actor = character();
  await drop(actor, "Burly");
  actor.system.tags.tag1.burned = true;
  await drop(actor, "Burly");
  assert.equal(tags(actor).length, 2);
  assert.ok(actor.system.tags.tag1.burned);
  assert.deepEqual(maxima(actor), [2, 0, 0, 0]);
  for (const tag of Object.values(actor.system.tags).slice(2, 11)) tag.name = "Mine";
  await drop(actor, "Leads From the Front");
  assert.equal(warnings.length, 1);
  assert.match(warnings[0], /I Carry Their Confidence/);
});

test("a Focus brings its Tier 1 ability, and swapping removes only that Focus's abilities", async () => {
  const actor = character();
  await drop(actor, "Bellator", twoTags);
  await drop(actor, "Leads From the Front");
  answers = { "pb-bellator-brutal": true, "foc-leads-from-the-front-rally": true, "foc-leads-from-the-front-battle-plan": true };
  await chooseAbilities(actor);
  assert.deepEqual(chosenAbilities(actor).map(ability => ability.name), ["Brutal", "Rally", "Battle Plan"]);
  await drop(actor, "Heals the Broken");
  assert.equal(chosenAbilities(actor).length, 2);
  assert.equal(chosenAbilities(actor)[1].tier, "1");
  answers = null;
  await chooseAbilities(actor);
  assert.equal(actor.system.abilities.length, 2);
});

test("PLAYTEST notes are shown to the GM only", () => {
  const ability = packs.flatMap(item => item.system.abilities ?? []).find(({ gmNotes }) => gmNotes.length);
  assert.deepEqual(abilityView(ability, "playbook").gmNotes, []);
  game.user.isGM = true;
  assert.deepEqual(abilityView(ability, "playbook").gmNotes, ability.gmNotes);
  game.user.isGM = false;
});

test("references become section links, and an unknown one stops the build", () => {
  const references = { "core-x": { section: "10.7", url: "https://example.com/#core-x" } };
  const link = shown => `<a href="https://example.com/#core-x" target="_blank" rel="noopener">${shown}</a>`;
  assert.equal(linkReferences("{{ref:core-x}} {{ref:core-x|§}} {{ref:core-x|}}", references), `${link("§10.7")} ${link("§10.7")} ${link("10.7")}`);
  assert.throws(() => linkReferences("{{ref:core-y}}", references));
});
