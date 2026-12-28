// Builds the four compendiums in packs/ from the generated JSON in src/packs/. Close Foundry first, then run `npm install` and `npm run build` in this folder.
import { createHash } from "node:crypto";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const read = path => JSON.parse(readFileSync(join(root, path), "utf8"));

export const PACKS = {
  descriptors: { type: "descriptor", img: "icons/svg/eye.svg" },
  playbooks: { type: "playbook", img: "icons/svg/book.svg" },
  focuses: { type: "focus", img: "icons/svg/target.svg" },
  adversaries: { type: "adversary", img: "icons/svg/mystery-man.svg" }
};

/** Foundry needs a 16-character id. Making it from ours keeps it the same in every build, so links to entries still work. */
export const packId = id => createHash("sha256").update(id).digest("hex").slice(0, 16);

/** Turn {{ref:label}} into a link that shows the section number. {{ref:label|}} leaves out the section sign. */
export function linkReferences(text, references) {
  return text.replace(/{{ref:([\w-]+)(\|§?)?}}/g, (token, label, sign) => {
    const found = references[label];
    if (!found) throw new Error(`No reference called ${label}`);
    return `<a href="${found.url}" target="_blank" rel="noopener">${sign === "|" ? "" : "§"}${found.section}</a>`;
  });
}

/** Link the references in every piece of text in an entry. */
function linkAll(value, references) {
  if (typeof value === "string") return linkReferences(value, references);
  if (Array.isArray(value)) return value.map(item => linkAll(item, references));
  if (value && typeof value === "object") return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, linkAll(item, references)]));
  return value;
}

/** Write section numbers as plain text, for boxes the GM can edit. The links are listed beside the text. */
export function listReferences(text, references) {
  const links = [];
  const plain = text.replace(/{{ref:([\w-]+)(?:\|(§*))?}}/g, (token, label, sign = "§") => {
    const { section, url } = references[label];
    if (!links.some(link => link.section === section)) links.push({ section, url });
    return sign + section;
  });
  return { plain, links };
}

/** Put a list of names into the sheet's numbered boxes. */
function fillSlots(names, word, count, extra) {
  if (names.length > count) throw new Error(`The sheet has only ${count} ${word} boxes`);
  return Object.fromEntries(Array.from({ length: count }, (_, index) => [`${word}${index + 1}`, { name: names[index] ?? "", ...extra }]));
}

/** What the adversary sheet saves for one of the book's cards. */
function adversarySystem({ strong, poor, shrugs, bodies, powerTags, weaknessTags, specials, ...card }, references) {
  return {
    ...card,
    strong: strong[0][0],
    strong2: strong[1]?.[0] ?? "",
    poor: poor[0][0],
    shrugs: { value: shrugs, max: shrugs },
    bodies: { value: bodies, max: bodies },
    powerTags: fillSlots(powerTags, "power", 8, { suppressed: false }),
    weaknessTags: fillSlots(weaknessTags, "weakness", 4, { known: false }),
    specials: specials.map(({ name, cost, costNote, text }, index) => {
      const [note, body] = [costNote, text].map(words => listReferences(words, references));
      const links = [...note.links, ...body.links.filter(link => !note.links.some(({ section }) => section === link.section))];
      return { id: `special${index + 1}`, name, cost, costNote: note.plain, text: body.plain, links };
    }),
    statuses: []
  };
}

/** The entries for one compendium, as Foundry stores them. */
export function makeItems(pack) {
  const { version, id: systemId, compatibility, packs } = read("system.json");
  const references = read("src/packs/references.json");
  const { type, img } = PACKS[pack];
  const isActor = packs.find(({ name }) => name === pack).type === "Actor";
  return read(`src/packs/${pack}.json`).map(({ id, name, source, suggestedSkillRatings, requiresModule, ...system }, index) => {
    if (requiresModule) throw new Error(`${name} belongs in a module, not the core compendium`);
    if (type === "descriptor") delete system.number;
    return {
      _id: packId(id),
      _key: `!${isActor ? "actors" : "items"}!${packId(id)}`,
      name, type, img,
      system: isActor ? adversarySystem(system, references) : { key: id, ...linkAll(system, references) },
      ...(isActor ? { items: [], prototypeToken: { name, texture: { src: img }, disposition: -1 } } : {}),
      effects: [], folder: null, flags: {},
      sort: (index + 1) * 100000,
      ownership: { default: 0 },
      _stats: { coreVersion: compatibility.verified, systemId, systemVersion: version }
    };
  });
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { compilePack } = await import("@foundryvtt/foundryvtt-cli");
  for (const pack of Object.keys(PACKS)) {
    const folder = mkdtempSync(join(tmpdir(), "syntyche-"));
    const items = makeItems(pack);
    for (const item of items) writeFileSync(join(folder, `${item._id}.json`), JSON.stringify(item));
    rmSync(join(root, "packs", pack), { recursive: true, force: true });
    await compilePack(folder, join(root, "packs", pack));
    rmSync(folder, { recursive: true });
    console.log(`${pack}: ${items.length} entries`);
  }
}
