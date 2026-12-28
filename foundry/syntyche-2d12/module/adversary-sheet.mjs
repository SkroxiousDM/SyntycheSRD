// The adversary sheet window. Its layout is in templates/adversary-sheet.hbs.
import { fillCard } from "./adversary-fill.mjs";
import { POWER_TAGS, WEAKNESS_TAGS } from "./adversary-model.mjs";
import { rollRating } from "./adversary-roll.mjs";
import { CONFLICT_TYPES, KINDS, RANKS, RATINGS, ROLES, conflictValue, linkSections } from "./adversary-rules.mjs";
import { LIST_TEMPLATE, changeList, listContext } from "./lists.mjs";
import { changeSpecials, costLabel, useSpecial } from "./specials.mjs";
import { say } from "./words.mjs";

const { HandlebarsApplicationMixin } = foundry.applications.api;
const { ActorSheetV2 } = foundry.applications.sheets;

export class AdversarySheet extends HandlebarsApplicationMixin(ActorSheetV2) {
  static DEFAULT_OPTIONS = {
    classes: ["syntyche", "adversary"],
    position: { width: 640, height: 800 },
    window: { resizable: true },
    form: { submitOnChange: true }, // Save each field as soon as it changes.
    actions: {
      fillCard: AdversarySheet.#onFillCard,
      rollRating: AdversarySheet.#onRollRating,
      useSpecial: AdversarySheet.#onUseSpecial,
      changeSpecials: AdversarySheet.#onChangeSpecials,
      changeList: AdversarySheet.#onChangeList
    }
  };

  static PARTS = {
    sheet: { template: "systems/syntyche-2d12/templates/adversary-sheet.hbs", templates: [LIST_TEMPLATE], scrollable: [""] }
  };

  /** Only the GM and the adversary's owners see the whole card. Anyone else it is shared with sees the short view. */
  get seesAll() {
    return game.user.isGM || this.document.isOwner;
  }

  /** Gather what the template shows. */
  async _prepareContext(options) {
    const context = await super._prepareContext(options);
    const { name, system } = this.document._source;
    const tags = (ids, saved) => ids.map(id => ({ id, ...saved[id] }));
    const weaknesses = tags(WEAKNESS_TAGS, system.weaknessTags);
    if (!this.seesAll) return Object.assign(context, { name, seesAll: false, tell: system.tell, known: weaknesses.filter(tag => tag.name && tag.known) });

    const choices = (ids, group, chosen) => ids.map(id => ({ id, label: say(`${group}.${id}`), selected: id === chosen }));
    const isGroup = system.rank === "minionGroup";
    const role = ROLES[system.role];
    return Object.assign(context, {
      name, system, isGroup, weaknesses,
      seesAll: true,
      editable: this.isEditable,
      listId: `syntyche-${this.document.id}`,
      kinds: KINDS,
      conflictTypes: CONFLICT_TYPES,
      ranks: choices(Object.keys(RANKS), "Rank", system.rank),
      roles: choices(Object.keys(ROLES), "Role", system.role),
      canFill: this.isEditable && Boolean(system.rank && system.role),
      strongValue: conflictValue(system.threat, "strong"),
      poorValue: conflictValue(system.threat, "poor"),
      ratings: RATINGS.map(id => ({ id, label: say(`Rating.${id}`), value: system.ratings[id], missing: system.ratings[id] === null })),
      powerTags: tags(POWER_TAGS, system.powerTags),
      // Text from the book, as long as the sheet still names the Role's own trait.
      traitText: role && system.roleTrait === role.trait ? say(`RoleTrait.${system.role}`) : "",
      specialsLabel: say(isGroup ? "Adversary.GroupTrait" : "Adversary.Specials"),
      specials: system.specials.map(special => ({
        id: special.id, name: special.name,
        cost: linkSections(costLabel(special), special.links),
        text: linkSections(special.text, special.links)
      })),
      statuses: listContext("status", system.statuses, this.isEditable),
      gmNotes: game.user.isGM ? system.gmNotes : []
    });
  }

  /** Keep the Role trait's text open when the sheet redraws. */
  _syncPartState(partId, newElement, priorElement, state) {
    const details = newElement.querySelector("details");
    if (details && priorElement.querySelector("details[open]")) details.open = true;
    super._syncPartState(partId, newElement, priorElement, state);
  }

  /** Descriptors, Playbooks and Focuses are for characters. */
  async _onDropItem() {
    return null;
  }

  static #onFillCard() {
    return this.isEditable && fillCard(this.document);
  }

  static #onRollRating(event, target) {
    return this.document.isOwner && rollRating(this.document, target.dataset.rating);
  }

  static #onUseSpecial(event, target) {
    return this.document.isOwner && useSpecial(this.document, target.dataset.id);
  }

  static #onChangeSpecials(event, target) {
    return this.isEditable && changeSpecials(this.document, target.dataset);
  }

  /** Add, change or remove a status. */
  static #onChangeList(event, target) {
    if (!this.isEditable) return;
    const actor = this.document;
    return changeList(target.dataset, () => actor._source.system.statuses, statuses => actor.update({ "system.statuses": statuses }));
  }
}
