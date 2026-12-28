// What Foundry saves for an adversary. The fields follow the book's card (Running Syntyche §2).
import { RANKS, RATINGS, ROLES } from "./adversary-rules.mjs";
import { status, wholeNumber } from "./data-models.mjs";

const { ArrayField, BooleanField, NumberField, SchemaField, StringField } = foundry.data.fields;

const slots = (word, count) => Array.from({ length: count }, (_, index) => `${word}${index + 1}`);
export const POWER_TAGS = slots("power", 8);
export const WEAKNESS_TAGS = slots("weakness", 4);

const group = (ids, makeField) => new SchemaField(Object.fromEntries(ids.map(id => [id, makeField()])));
const count = () => wholeNumber({ min: 0, initial: 0 });
const track = () => new SchemaField({ value: count(), max: count() });

export class AdversaryData extends foundry.abstract.TypeDataModel {
  static defineSchema() {
    const text = () => new StringField();
    return {
      kind: text(),
      rank: new StringField({ blank: true, choices: ["", ...Object.keys(RANKS)], initial: "" }),
      role: new StringField({ blank: true, choices: ["", ...Object.keys(ROLES)], initial: "" }),
      boss: new BooleanField(),
      threat: count(),
      strong: text(),
      strong2: text(), // A Great or Paramount adversary can be strong in a second type.
      poor: text(),
      shrugs: track(),
      bodies: track(),
      armour: wholeNumber({ min: 0, max: 2, initial: 0 }),
      armourNote: text(),
      // An empty rating means the adversary can't use that action.
      ratings: group(RATINGS, () => new NumberField({ required: true, nullable: true, integer: true, initial: null })),
      otherNote: text(),
      harm: text(),
      powerTags: group(POWER_TAGS, () => new SchemaField({ name: new StringField(), suppressed: new BooleanField() })),
      weaknessTags: group(WEAKNESS_TAGS, () => new SchemaField({ name: new StringField(), known: new BooleanField() })),
      kindTraits: text(),
      roleTrait: text(),
      specials: new ArrayField(new SchemaField({
        id: text(),
        name: text(),
        cost: count(),
        costNote: text(),
        text: text(),
        links: new ArrayField(new SchemaField({ section: text(), url: text() })) // Where the text's section numbers lead.
      })),
      tell: text(),
      wants: text(),
      statuses: new ArrayField(status()),
      gmNotes: new ArrayField(text())
    };
  }
}
