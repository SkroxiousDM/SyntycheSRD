// The character sheet window. Its layout is in templates/character-sheet.hbs.
import { MAX_EDGE, POOLS } from "./data-models.mjs";

const { HandlebarsApplicationMixin } = foundry.applications.api;
const { ActorSheetV2 } = foundry.applications.sheets;

export class CharacterSheet extends HandlebarsApplicationMixin(ActorSheetV2) {
  static DEFAULT_OPTIONS = {
    classes: ["syntyche", "character"],
    position: { width: 640 },
    window: { resizable: true },
    form: { submitOnChange: true } // Save each field as soon as it changes.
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
      pools: POOLS.map(id => ({ id, label: `SYNTYCHE.Pool.${id}`, ...system.pools[id] }))
    });
  }
}
