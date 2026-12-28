// The character sheet window. Its layout is in templates/character-sheet.hbs.
import { MAX_EDGE, MAX_SKILL, POOLS, SKILLS } from "./data-models.mjs";
import { rollSkill } from "./roll.mjs";

const { HandlebarsApplicationMixin } = foundry.applications.api;
const { ActorSheetV2 } = foundry.applications.sheets;

export class CharacterSheet extends HandlebarsApplicationMixin(ActorSheetV2) {
  static DEFAULT_OPTIONS = {
    classes: ["syntyche", "character"],
    position: { width: 640 },
    window: { resizable: true },
    form: { submitOnChange: true }, // Save each field as soon as it changes.
    actions: { rollSkill: CharacterSheet.#onRollSkill }
  };

  static PARTS = {
    sheet: { template: "systems/syntyche-2d12/templates/character-sheet.hbs" }
  };

  /** Gather what the template shows. */
  async _prepareContext(options) {
    const context = await super._prepareContext(options);
    // _source holds the saved values, so the form never saves a calculated one by mistake.
    const { name, system } = this.document._source;
    return Object.assign(context, {
      name,
      system,
      maxEdge: MAX_EDGE,
      maxSkill: MAX_SKILL,
      pools: POOLS.map(pool => ({
        id: pool,
        label: `SYNTYCHE.Pool.${pool}`,
        ...system.pools[pool],
        skills: Object.keys(SKILLS).filter(id => SKILLS[id] === pool)
          .map(id => ({ id, label: `SYNTYCHE.Skill.${id}`, rating: system.skills[id] }))
      }))
    });
  }

  /** Open the roll window for the skill that was clicked. */
  static #onRollSkill(event, target) {
    return rollSkill(this.document, target.dataset.skill);
  }
}
