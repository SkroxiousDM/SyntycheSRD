// What Foundry saves for each kind of Actor.
const { NumberField, SchemaField, StringField } = foundry.data.fields;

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

function pool() {
  const points = () => new NumberField({ required: true, nullable: false, integer: true, min: 0, initial: 0 });
  return new SchemaField({
    value: points(),
    max: points(),
    edge: new NumberField({ required: true, nullable: false, integer: true, max: MAX_EDGE, initial: 0 })
  });
}

/** 0 is untrained. */
function skill() {
  return new NumberField({ required: true, nullable: false, integer: true, min: 0, max: MAX_SKILL, initial: 0 });
}

export class CharacterData extends foundry.abstract.TypeDataModel {
  static defineSchema() {
    return {
      descriptor: new StringField(),
      playbook: new StringField(),
      focus: new StringField(),
      pools: new SchemaField(Object.fromEntries(POOLS.map(id => [id, pool()]))),
      skills: new SchemaField(Object.fromEntries(Object.keys(SKILLS).map(id => [id, skill()])))
    };
  }
}
