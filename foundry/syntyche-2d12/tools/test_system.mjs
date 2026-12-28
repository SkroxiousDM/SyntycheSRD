// Checks that the system's files agree with each other. Foundry isn't running here, so its classes are stand-ins.
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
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
    api: { HandlebarsApplicationMixin: Base => class extends Base {} },
    sheets: { ActorSheetV2 },
    apps: { DocumentSheetConfig: { registerSheet: (...args) => registered.push(args) } }
  }
};
globalThis.CONFIG = { Actor: { dataModels: {} } };
globalThis.Hooks = { once: (name, run) => { if (name === "init") start = run; } };

await import("../syntyche.mjs");
start();
const { POOLS } = await import("../module/data-models.mjs");
const [, scope, Sheet, options] = registered[0];
const template = read("templates/character-sheet.hbs");

test("the id matches the folder and every listed file exists", () => {
  assert.equal(manifest.id, basename(root));
  for (const path of [...manifest.esmodules, ...manifest.styles, ...manifest.languages.map(l => l.path)]) {
    assert.ok(existsSync(join(root, path)), path);
  }
  for (const { template } of Object.values(Sheet.PARTS)) {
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
  const paths = names.flatMap(name => name.includes("{{id}}") ? POOLS.map(id => name.replace("{{id}}", id)) : [name]);
  assert.equal(paths.length, 15);
  for (const path of paths) {
    const field = path.split(".").reduce((at, key) => (at?.fields ?? at)?.[key], schema);
    assert.ok(field instanceof NumberField || field instanceof StringField, path);
  }
});

test("every phrase on the sheet has English text", async () => {
  const pools = Object.fromEntries(POOLS.map(id => [id, { value: 0, max: 0, edge: 0 }]));
  const context = await new Sheet({ _source: { name: "Test", system: { pools } } })._prepareContext({});
  const keys = [...template.matchAll(/localize "([^"]+)"/g)].map(match => match[1]);
  for (const key of [...keys, ...context.pools.map(pool => pool.label), options.label]) {
    assert.equal(typeof lookUp(words, key), "string", key);
  }
});
