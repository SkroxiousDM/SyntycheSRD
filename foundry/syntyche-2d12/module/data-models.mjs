// What Foundry saves for a character. Adversaries use some of the same fields; see adversary-model.mjs.
const { ArrayField, BooleanField, NumberField, SchemaField, StringField } = foundry.data.fields;

/** The four pools, in the order the character sheet lists them. */
export const POOLS = ["soma", "metis", "psyche", "pneuma"];

/** The 20 skills, and the pool that pays for each by default (Core Rules §3.3). */
export const SKILLS = {
  athletics: "soma", brawl: "soma", fight: "soma", endure: "soma", survival: "soma",
  shoot: "metis", stealth: "metis", drive: "metis", craft: "metis",
  notice: "psyche", investigate: "psyche", lore: "psyche", tech: "psyche", medicine: "psyche", deceive: "psyche",
  will: "pneuma", persuade: "pneuma", intimidate: "pneuma", empathy: "pneuma", arcana: "pneuma"
};

export const MAX_SKILL = 4;

/** Edge can't go above 3 in a pool (Core Rules §12). Penalties can take it below 0. */
export const MAX_EDGE = 3;

/** How many times a character can use Effort on one roll (Core Rules §2.4). */
export const MAX_EFFORT_LEVEL = 3;

/** Refresh runs from 1 to 3 (Core Rules §4.1). */
export const MAX_REFRESH = 3;

/** The character sheet's 12 tag slots. */
export const TAGS = Array.from({ length: 12 }, (_, index) => `tag${index + 1}`);

export function wholeNumber(limits) {
  return new NumberField({ required: true, nullable: false, integer: true, ...limits });
}

function pool() {
  const points = () => wholeNumber({ min: 0, initial: 0 });
  return new SchemaField({
    value: points(),
    max: points(),
    edge: wholeNumber({ max: MAX_EDGE, initial: 0 })
  });
}

/** 0 is untrained. */
function skill() {
  return wholeNumber({ min: 0, max: MAX_SKILL, initial: 0 });
}

function tag() {
  return new SchemaField({ name: new StringField(), burned: new BooleanField() });
}

/** A status keeps the pool that ran dry, if that is what caused it (Core Rules §5.1, §6.2). */
export function status() {
  return new SchemaField({
    id: new StringField(),
    name: new StringField(),
    helpful: new BooleanField(),
    marks: new ArrayField(wholeNumber({ min: 1, max: 6 })),
    scope: new StringField(),
    ending: new StringField(),
    pool: new StringField()
  });
}

export class CharacterData extends foundry.abstract.TypeDataModel {
  static defineSchema() {
    return {
      descriptor: new StringField(),
      playbook: new StringField(),
      focus: new StringField(),
      effortLevel: wholeNumber({ min: 1, max: MAX_EFFORT_LEVEL, initial: 1 }),
      tyche: new SchemaField({
        value: wholeNumber({ min: 0, initial: MAX_REFRESH }),
        refresh: wholeNumber({ min: 1, max: MAX_REFRESH, initial: MAX_REFRESH })
      }),
      pools: new SchemaField(Object.fromEntries(POOLS.map(id => [id, pool()]))),
      skills: new SchemaField(Object.fromEntries(Object.keys(SKILLS).map(id => [id, skill()]))),
      tags: new SchemaField(Object.fromEntries(TAGS.map(id => [id, tag()]))),
      abilities: new ArrayField(new StringField()), // The ids of the Playbook and Focus abilities the character has.
      statuses: new ArrayField(status())
    };
  }
}
