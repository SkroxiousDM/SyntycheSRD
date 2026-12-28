// Checks that the system's files agree with each other. Foundry isn't running here, so its classes are stand-ins.
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { basename, dirname, join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const read = path => readFileSync(join(root, path), "utf8");
const manifest = JSON.parse(read("system.json"));
const words = JSON.parse(read("lang/en.json"));
const lookUp = (object, path) => path.split(".").reduce((value, key) => value?.[key], object);

class NumberField { constructor(options) { this.options = options; } }
class StringField {}
class SchemaField { constructor(fields) { this.fields = fields; } }
class ActorSheetV2 {
  constructor(document) { this.document = document; }
  async _prepareContext() { return {}; }
}

const registered = [];
let start;
globalThis.foundry = {
  data: { fields: { NumberField, SchemaField, StringField } },
  abstract: { TypeDataModel: class {} },
  documents: { Actor: class {} },
  applications: {
    api: { ApplicationV2: class {}, HandlebarsApplicationMixin: Base => class extends Base {} },
    handlebars: { renderTemplate: async () => "" },
    sheets: { ActorSheetV2 },
    apps: { DocumentSheetConfig: { registerSheet: (...args) => registered.push(args) } }
  }
};
globalThis.CONFIG = { Actor: { dataModels: {} }, queries: {} };
globalThis.game = { settings: { register: () => {} } };
globalThis.Hooks = { once: (name, run) => { if (name === "init") start = run; }, on: () => {} };

await import("../syntyche.mjs");
start();
const { POOLS, SKILLS } = await import("../module/data-models.mjs");
const { BONUS_SOURCES, DIFFICULTIES } = await import("../module/roll-rules.mjs");
const { SEVERITIES } = await import("../module/card-rules.mjs");
const { Tracker } = await import("../module/tracker.mjs");
const ASKED = ["help", "invoke", "state", "add", "bank"];
const OUTCOMES = ["cleanSuccess", "successWithComplication", "criticalSuccess", "failureWithBenefit", "failureWithComplication", "criticalFailure"];
const [, scope, Sheet, options] = registered[0];
const template = read("templates/character-sheet.hbs");

test("the id matches the folder and every listed file exists", () => {
  assert.equal(manifest.id, basename(root));
  for (const path of [...manifest.esmodules, ...manifest.styles, ...manifest.languages.map(l => l.path)]) {
    assert.ok(existsSync(join(root, path)), path);
  }
  for (const { template } of [...Object.values(Sheet.PARTS), ...Object.values(Tracker.PARTS)]) {
    assert.ok(existsSync(join(root, template.replace(`systems/${manifest.id}/`, ""))), template);
  }
});

test("the manifest gives a minimum and a verified Foundry version", () => {
  // Without a verified version, Foundry may list the system but not offer it for new worlds.
  assert.ok(manifest.compatibility.minimum);
  assert.ok(manifest.compatibility.verified);
});

test("every Actor type has a data model, a sheet and a name", () => {
  const types = Object.keys(manifest.documentTypes.Actor);
  assert.deepEqual(Object.keys(CONFIG.Actor.dataModels), types);
  assert.deepEqual(options.types, types);
  assert.equal(scope, manifest.id);
  for (const type of types) assert.ok(words.TYPES.Actor[type], type);
});

test("every form field on the sheet is saved", () => {
  const schema = CONFIG.Actor.dataModels.character.defineSchema();
  const names = [...template.matchAll(/ name="system\.([^"]+)"/g)].map(match => match[1]);
  const ids = name => name.startsWith("skills.") ? Object.keys(SKILLS) : POOLS;
  const paths = names.flatMap(name => name.includes("{{id}}") ? ids(name).map(id => name.replace("{{id}}", id)) : [name]);
  assert.equal(paths.length, 38);
  for (const path of paths) {
    const field = path.split(".").reduce((at, key) => (at?.fields ?? at)?.[key], schema);
    assert.ok(field instanceof NumberField || field instanceof StringField, path);
  }
});

test("the book's 20 skills each have a pool", () => {
  assert.equal(Object.keys(SKILLS).length, 20);
  assert.deepEqual(POOLS.map(pool => Object.values(SKILLS).filter(id => id === pool).length), [5, 4, 6, 5]);
});

test("every phrase in the templates and code has English text", () => {
  const templates = readdirSync(join(root, "templates")).map(name => read(`templates/${name}`)).join("\n");
  const code = readdirSync(join(root, "module")).map(name => read(`module/${name}`)).join("\n");
  const keys = [
    options.label,
    ...[...templates.matchAll(/localize "([^"]+)"/g)].map(match => match[1]),
    ...[...code.matchAll(/"((?:Action|Ask|Card|Roll|Stop|Totals)\.\w+)"/g)].map(match => `SYNTYCHE.${match[1]}`),
    ...[...`${code}${read("syntyche.mjs")}`.matchAll(/"(SYNTYCHE\.[\w.]+)"/g)].map(match => match[1])
  ];
  for (const key of keys) assert.equal(typeof lookUp(words, key), "string", key);

  // Phrases whose last word is filled in while the system runs.
  const groups = {
    Pool: POOLS,
    Skill: Object.keys(SKILLS),
    Difficulty: Object.keys(DIFFICULTIES),
    Bonus: Object.keys(BONUS_SOURCES),
    BonusHint: Object.keys(BONUS_SOURCES),
    Cost: Object.keys(BONUS_SOURCES).filter(id => id !== "help"),
    Shortage: ["effortLevel", "pool", "weal"],
    Outcome: OUTCOMES,
    OutcomeHint: OUTCOMES,
    Power: ["base", "margin", "tags", "critical", "bought"],
    Severity: Object.keys(SEVERITIES),
    Source: ["roll", "risk"],
    AskHint: ASKED,
    AskButton: ASKED,
    Action: [...ASKED, "buyOff", "reduce", "powerEffort", "powerWeal"],
    Paid: ["help", "invoke", "reroll", "buyOff", "reduce", "powerEffort", "powerWeal", "bank", "add"],
    Stop: ["closed", "notYours", "points", "tyche", "effortLevel", "weal", "woe", "bank"]
  };
  for (const [group, ids] of Object.entries(groups)) {
    for (const id of ids) assert.equal(typeof words.SYNTYCHE[group][id], "string", `${group}.${id}`);
  }
});
