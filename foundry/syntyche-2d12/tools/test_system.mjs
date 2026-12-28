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
class HTMLField extends StringField {}
class ObjectField {}
class BooleanField {}
class ArrayField { constructor(element) { this.element = element; } }
class SchemaField { constructor(fields) { this.fields = fields; } }
class ItemSheetV2 {}
class ActorSheetV2 {
  constructor(document) { this.document = document; }
  async _prepareContext() { return {}; }
}

const registered = [];
let start;
globalThis.foundry = {
  data: { fields: { ArrayField, BooleanField, HTMLField, NumberField, ObjectField, SchemaField, StringField } },
  abstract: { TypeDataModel: class {} },
  documents: { Actor: class {}, Item: class {} },
  applications: {
    api: { ApplicationV2: class {}, HandlebarsApplicationMixin: Base => class extends Base {} },
    handlebars: { renderTemplate: async () => "" },
    sheets: { ActorSheetV2, ItemSheetV2 },
    apps: { DocumentSheetConfig: { registerSheet: (...args) => registered.push(args) } }
  }
};
globalThis.CONFIG = { Actor: { dataModels: {} }, Item: { dataModels: {} }, queries: {} };
globalThis.game = { settings: { register: () => {} } };
globalThis.Hooks = { once: (name, run) => { if (name === "init") start = run; }, on: () => {} };

await import("../syntyche.mjs");
start();
const { POOLS, SKILLS, TAGS } = await import("../module/data-models.mjs");
const { BONUS_SOURCES, DIFFICULTIES } = await import("../module/roll-rules.mjs");
const { SEVERITIES } = await import("../module/card-rules.mjs");
const { SceneList } = await import("../module/scene-list.mjs");
const { EntrySheet } = await import("../module/entry-sheet.mjs");
const { AdversarySheet } = await import("../module/adversary-sheet.mjs");
const { POWER_TAGS, WEAKNESS_TAGS } = await import("../module/adversary-model.mjs");
const { RANKS, RATINGS, ROLES } = await import("../module/adversary-rules.mjs");
const { PACKS, makeItems } = await import("./build-packs.js");
const { ConflictWindow } = await import("../module/conflict.mjs");
const { SUPERIORITY } = await import("../module/conflict-rules.mjs");
const { SCALES } = await import("../module/lists.mjs");
const { Tracker } = await import("../module/tracker.mjs");
const ASKED = ["help", "invoke", "state", "add", "bank", "burn", "dry"];
const KINDS = ["status", "condition", "truth"];
const OUTCOMES = ["cleanSuccess", "successWithComplication", "criticalSuccess", "failureWithBenefit", "failureWithComplication", "criticalFailure"];
const sheetFor = type => registered.find(([, , , { types }]) => types.includes(type));
const [, , Sheet, options] = sheetFor("character");
const template = read("templates/character-sheet.hbs");

test("the id matches the folder and every listed file exists", () => {
  assert.equal(manifest.id, basename(root));
  for (const path of [...manifest.esmodules, ...manifest.styles, ...manifest.languages.map(l => l.path)]) {
    assert.ok(existsSync(join(root, path)), path);
  }
  for (const { template, templates = [] } of [Sheet, AdversarySheet, EntrySheet, Tracker, SceneList, ConflictWindow].flatMap(({ PARTS }) => Object.values(PARTS))) {
    for (const path of [template, ...templates]) assert.ok(existsSync(join(root, path.replace(`systems/${manifest.id}/`, ""))), path);
    // Foundry can only use a shared template if the window lists it.
    for (const [, path] of read(template.replace(`systems/${manifest.id}/`, "")).matchAll(/{{> "([^"]+)"/g)) assert.ok(templates.includes(path), path);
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
  for (const type of types) {
    const [, scope, , { types: listed, label }] = sheetFor(type);
    assert.equal(scope, manifest.id);
    assert.deepEqual(listed, [type]);
    assert.ok(words.TYPES.Actor[type] && lookUp(words, label), type);
  }
});

/** Follow a saved value down through the data model, and list the text it finds. */
function compare(field, value, path, found) {
  if (field instanceof SchemaField) {
    if (value === null) return;
    assert.deepEqual(Object.keys(value).filter(key => !(key in field.fields)), [], `${path} isn't saved`);
    for (const [key, inner] of Object.entries(field.fields)) {
      assert.ok(key in value, `${path}.${key} is missing`);
      compare(inner, value[key], path ? `${path}.${key}` : key, found);
    }
  } else if (field instanceof ArrayField) for (const item of value) compare(field.element, item, `${path}.*`, found);
  else if (field instanceof StringField) found.push({ path, value, html: field instanceof HTMLField });
}

test("the compendiums fit the data models, and all formatted text is listed in the manifest", () => {
  assert.deepEqual(Object.keys(CONFIG.Item.dataModels), Object.keys(manifest.documentTypes.Item));
  assert.deepEqual(sheetFor("focus")[3].types, Object.keys(manifest.documentTypes.Item));
  assert.deepEqual(manifest.packs.map(pack => pack.name), Object.keys(PACKS));
  const ids = [];
  for (const [pack, count] of Object.entries({ descriptors: 24, playbooks: 6, focuses: 23 })) {
    const items = makeItems(pack);
    const { type } = PACKS[pack];
    assert.equal(items.length, count);
    assert.ok(words.TYPES.Item[type] && words.SYNTYCHE.Sentence[type] && words.SYNTYCHE.Sheet.Read[type], type);
    const found = [];
    for (const item of items) {
      ids.push(item._id);
      assert.match(item._id, /^[a-zA-Z0-9]{16}$/);
      compare(new SchemaField(CONFIG.Item.dataModels[type].defineSchema()), item.system, "", found);
    }
    for (const { path, value, html } of found) {
      assert.ok(!value.includes("{{"), `${path}: ${value}`);
      if (!html) assert.doesNotMatch(value, /<|&\w+;/, path);
    }
    const formatted = new Set(found.filter(({ html }) => html).map(({ path }) => path));
    assert.deepEqual(new Set(manifest.documentTypes.Item[type].htmlFields), formatted, type);
  }
  const adversaries = makeItems("adversaries");
  assert.equal(adversaries.length, 8);
  for (const actor of adversaries) {
    ids.push(actor._id);
    assert.equal(actor._key, `!actors!${actor._id}`);
    const found = [];
    compare(new SchemaField(CONFIG.Actor.dataModels.adversary.defineSchema()), actor.system, "", found);
    for (const { path, value } of found) assert.doesNotMatch(value, /{{|<|&\w+;/, `${actor.name} ${path}`);
  }
  assert.equal(new Set(ids).size, 61);
  assert.ok(!makeItems("focuses").some(item => item.name === "Lives Off the Land"));
});

/** Check that each box on a sheet has a saved field, and return how many boxes there are. */
function checkForm(type, text, groups) {
  const schema = CONFIG.Actor.dataModels[type].defineSchema();
  const names = [...text.matchAll(/ name="system\.([^"]+)"/g)].map(match => match[1]);
  const paths = names.flatMap(name => name.includes("{{id}}") ? groups[name.split(".")[0]].map(id => name.replace("{{id}}", id)) : [name]);
  for (const path of paths) {
    const field = path.split(".").reduce((at, key) => (at?.fields ?? at)?.[key], schema);
    assert.ok([BooleanField, NumberField, StringField].some(kind => field instanceof kind), path);
  }
  return paths.length;
}

test("every form field on the sheets is saved", () => {
  assert.equal(TAGS.length, 12);
  assert.equal(checkForm("character", template, { skills: Object.keys(SKILLS), tags: TAGS, pools: POOLS }), 62);
  const groups = { ratings: RATINGS, powerTags: POWER_TAGS, weaknessTags: WEAKNESS_TAGS };
  assert.equal(checkForm("adversary", read("templates/adversary-sheet.hbs"), groups), 49);
});

test("only the GM can open the adversary compendium", () => {
  assert.deepEqual(manifest.packs.filter(pack => pack.ownership.PLAYER === "NONE").map(pack => pack.name), ["adversaries"]);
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
    ...[...code.matchAll(/"((?:Ability|Action|Adversary|Ask|Card|Conflict|Drop|Fill|List|Roll|Setup|Special|Stop|Totals)\.\w+)"/g)].map(match => `SYNTYCHE.${match[1]}`),
    ...[...`${code}${read("syntyche.mjs")}`.matchAll(/"(SYNTYCHE\.[\w.]+)"/g)].map(match => match[1])
  ];
  for (const key of keys) assert.equal(typeof lookUp(words, key), "string", key);

  // Phrases whose last word is filled in while the system runs.
  const groups = {
    Pool: POOLS,
    "Conflict.Side": ["party", "gm"],
    "Conflict.Result": ["independent", "versus", "trumped"],
    "Conflict.Rotation": ["out", "twice", "acted"],
    "Conflict.Confirm": ["Lock", "End"],
    "Conflict.ConfirmHint": ["Lock", "End"],
    Conflict: ["AlreadyIn", "RemoveLocked", "NotReady", "NotFinished", "AlreadyLocked", "Incomplete", "TooLate", "SameAction", "GMOnly", "AlreadyBegun", "NoLeader", "NoRoll", "NoValue", "OneBoss", "NotLeader", "AlreadyRolled"],
    "Setup.Superiority": SUPERIORITY,
    "Setup.Sum": ["typed", "noRoll", "roll", "value", "backer", "backers", "others", "tags", "ambush", "minimum", "superiority"],
    "Setup.Missing": ["NoLeader", "NoRoll", "NoValue"],
    "Setup.Winner": ["party", "gm", "mutual"],
    "Setup.WinnerHint": ["one", "mutual"],
    Rank: Object.keys(RANKS),
    Role: Object.keys(ROLES),
    RoleTrait: Object.keys(ROLES),
    Rating: RATINGS,
    Skill: Object.keys(SKILLS),
    Difficulty: Object.keys(DIFFICULTIES),
    Bonus: Object.keys(BONUS_SOURCES),
    BonusHint: Object.keys(BONUS_SOURCES),
    Cost: Object.keys(BONUS_SOURCES).filter(id => id !== "help"),
    Shortage: ["effortLevel", "pool", "weal"],
    Outcome: OUTCOMES,
    OutcomeHint: OUTCOMES,
    Power: ["base", "margin", "tags", "critical", "bought", "burned"],
    Severity: Object.keys(SEVERITIES),
    Source: ["roll", "risk"],
    AskHint: ASKED,
    AskButton: ASKED,
    Action: [...ASKED, "buyOff", "reduce", "powerEffort", "powerWeal", "dryFor"],
    Paid: ["help", "invoke", "reroll", "buyOff", "reduce", "powerEffort", "powerWeal", "bank", "add", "burn", "dry"],
    Stop: ["closed", "notYours", "points", "tyche", "effortLevel", "weal", "woe", "bank", "tag"],
    DryStatus: POOLS,
    Effect: ["harmful", "helpful"],
    Scale: SCALES,
    Sentence: ["descriptor", "playbook", "focus"],
    Tier: ["tier1", "tier2", "tier3", "major", "capstone"],
    "Ability.hint": ["playbook", "focus"],
    "List.add": KINDS,
    "List.empty": KINDS,
    "List.hint": KINDS,
    "List.apply": ["status", "condition"],
    "List.six": ["status", "condition"]
  };
  for (const [group, ids] of Object.entries(groups)) {
    for (const id of ids) assert.equal(typeof lookUp(words.SYNTYCHE, `${group}.${id}`), "string", `${group}.${id}`);
  }
});
