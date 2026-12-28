// The reading window for a Descriptor, Playbook or Focus. Its layout is in templates/entry-sheet.hbs.
import { ABILITY_TEMPLATE, abilityView } from "./abilities.mjs";
import { say } from "./words.mjs";

const { HandlebarsApplicationMixin } = foundry.applications.api;
const { ItemSheetV2 } = foundry.applications.sheets;

export class EntrySheet extends HandlebarsApplicationMixin(ItemSheetV2) {
  static DEFAULT_OPTIONS = {
    classes: ["syntyche", "entry"],
    position: { width: 600, height: 700 },
    window: { resizable: true }
  };

  static PARTS = {
    entry: { template: "systems/syntyche-2d12/templates/entry-sheet.hbs", templates: [ABILITY_TEMPLATE], scrollable: [""] }
  };

  async _prepareContext(options) {
    const context = await super._prepareContext(options);
    const { name, type, system } = this.document;
    const pools = Object.entries(system.pools ?? {}).map(([id, points]) => `${say(`Pool.${id}`)} ${points}`).join(", ");
    return Object.assign(context, {
      name,
      system,
      isDescriptor: type === "descriptor",
      isPlaybook: type === "playbook",
      isFocus: type === "focus",
      typeLabel: say(`Sentence.${type}`),
      bonus: system.pool && `+2 ${say(`Pool.${system.pool}`)}`,
      pools,
      abilities: system.abilities?.map(ability => abilityView(ability, type))
    });
  }
}
