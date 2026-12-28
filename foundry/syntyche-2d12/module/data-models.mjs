// What Foundry saves for each kind of Actor.
const { NumberField, SchemaField, StringField } = foundry.data.fields;

/** The four pools, in the order the character sheet lists them. */
export const POOLS = ["soma", "metis", "psyche", "pneuma"];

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

export class CharacterData extends foundry.abstract.TypeDataModel {
  static defineSchema() {
    return {
      descriptor: new StringField(),
      playbook: new StringField(),
      focus: new StringField(),
      pools: new SchemaField(Object.fromEntries(POOLS.map(id => [id, pool()])))
    };
  }
}
