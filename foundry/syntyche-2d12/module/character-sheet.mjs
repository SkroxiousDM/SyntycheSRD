// The character sheet window. Its layout is in templates/character-sheet.hbs.
import { ABILITY_TEMPLATE, chooseAbilities, chosenAbilities, heldEntries } from "./abilities.mjs";
import { MAX_EDGE, MAX_EFFORT_LEVEL, MAX_REFRESH, MAX_SKILL, POOLS, SKILLS, TAGS } from "./data-models.mjs";
import { addEntry } from "./drop.mjs";
import { ITEM_MODELS } from "./item-models.mjs";
import { LIST_TEMPLATE, changeList, listContext } from "./lists.mjs";
import { rollSkill } from "./roll.mjs";
import { tycheCap } from "./roll-rules.mjs";
import { openTracker } from "./tracker.mjs";

const { HandlebarsApplicationMixin } = foundry.applications.api;
const { ActorSheetV2 } = foundry.applications.sheets;

export class CharacterSheet extends HandlebarsApplicationMixin(ActorSheetV2) {
  static DEFAULT_OPTIONS = {
    classes: ["syntyche", "character"],
    position: { width: 640, height: 800 },
    window: { resizable: true },
    form: { submitOnChange: true }, // Save each field as soon as it changes.
    actions: {
      rollSkill: CharacterSheet.#onRollSkill,
      changeList: CharacterSheet.#onChangeList,
      chooseAbilities: CharacterSheet.#onChooseAbilities,
      readEntry: CharacterSheet.#onReadEntry,
      openTracker: () => openTracker()
    }
  };

  static PARTS = {
    sheet: { template: "systems/syntyche-2d12/templates/character-sheet.hbs", templates: [LIST_TEMPLATE, ABILITY_TEMPLATE], scrollable: [""] }
  };

  /** Gather what the template shows. */
  async _prepareContext(options) {
    const context = await super._prepareContext(options);
    // _source holds the saved values, so the form never saves a calculated one by mistake.
    const { name, system } = this.document._source;
    const held = heldEntries(this.document);
    return Object.assign(context, {
      name,
      system,
      maxEdge: MAX_EDGE,
      maxSkill: MAX_SKILL,
      maxEffortLevel: MAX_EFFORT_LEVEL,
      maxRefresh: MAX_REFRESH,
      maxTyche: tycheCap(system.tyche.refresh),
      tags: TAGS.map(id => ({ id, ...system.tags[id] })),
      sentence: Object.fromEntries(Object.entries(held).map(([type, entry]) => [type, Boolean(entry)])),
      abilities: chosenAbilities(this.document),
      statuses: listContext("status", system.statuses, this.isEditable),
      pools: POOLS.map(pool => ({
        id: pool,
        label: `SYNTYCHE.Pool.${pool}`,
        ...system.pools[pool],
        skills: Object.keys(SKILLS).filter(id => SKILLS[id] === pool)
          .map(id => ({ id, label: `SYNTYCHE.Skill.${id}`, rating: system.skills[id] }))
      }))
    });
  }

  /** Keep abilities the player opened open when the sheet redraws. */
  _syncPartState(partId, newElement, priorElement, state) {
    for (const { dataset } of priorElement.querySelectorAll("details[open]")) {
      const same = newElement.querySelector(`details[data-id="${dataset.id}"]`);
      if (same) same.open = true;
    }
    super._syncPartState(partId, newElement, priorElement, state);
  }

  /** Add a Descriptor, Playbook or Focus that was dragged onto the sheet. */
  async _onDropItem(event, item) {
    if (!this.isEditable || item.parent === this.document || !(item.type in ITEM_MODELS)) return null;
    return addEntry(this.document, item);
  }

  /** Keep Tychē Points between 0 and the most the character can hold. An empty box counts as 0. */
  _processFormData(event, form, formData) {
    const data = super._processFormData(event, form, formData);
    const tyche = data.system?.tyche;
    if (tyche) {
      const refresh = Math.min(MAX_REFRESH, Math.max(1, tyche.refresh ?? MAX_REFRESH));
      tyche.value = Math.min(tycheCap(refresh), Math.max(0, tyche.value ?? 0));
      form.elements["system.tyche.value"].value = tyche.value;
    }
    return data;
  }

  /** Open the roll window for the skill that was clicked. */
  static #onRollSkill(event, target) {
    return rollSkill(this.document, target.dataset.skill);
  }

  static #onChooseAbilities() {
    return this.isEditable && chooseAbilities(this.document);
  }

  /** Open the reading window for the character's Descriptor, Playbook or Focus. */
  static #onReadEntry(event, target) {
    return heldEntries(this.document)[target.dataset.type]?.sheet.render(true);
  }

  /** Add, change or remove a status. */
  static #onChangeList(event, target) {
    if (!this.isEditable) return;
    const actor = this.document;
    return changeList(target.dataset, () => actor._source.system.statuses, statuses => actor.update({ "system.statuses": statuses }));
  }
}
