// The small window that shows everyone the party's Weal and the GM's Woe.
import { openConflict } from "./conflict.mjs";
import { MAX_WEAL } from "./roll-rules.mjs";
import { openSceneList } from "./scene-list.mjs";
import { changeTotals, getTotals, TOTALS_CHANGED } from "./shared-totals.mjs";

const { ApplicationV2, DialogV2, HandlebarsApplicationMixin } = foundry.applications.api;
const { renderTemplate } = foundry.applications.handlebars;

/** The Woe each player character adds at the start of a session (Core Rules §9.2). */
const WOE_PER_CHARACTER = 2;

export class Tracker extends HandlebarsApplicationMixin(ApplicationV2) {
  static DEFAULT_OPTIONS = {
    id: "syntyche-tracker",
    classes: ["syntyche"],
    position: { width: 260, top: 80, left: 120 },
    window: { title: "SYNTYCHE.Tracker.Title" },
    actions: { endScene, newSession, openConflict: () => openConflict(), openSceneList: () => openSceneList() }
  };

  static PARTS = {
    tracker: { template: "systems/syntyche-2d12/templates/tracker.hbs" }
  };

  async _prepareContext(options) {
    const context = await super._prepareContext(options);
    return Object.assign(context, getTotals(), { maxWeal: MAX_WEAL, isGM: game.user.isGM });
  }

  async _onRender(context, options) {
    await super._onRender(context, options);
    for (const input of this.element.querySelectorAll("input")) {
      input.addEventListener("change", async () => {
        await changeTotals({ set: { [input.name]: Number(input.value) } });
        this.render(); // Show the saved number, even if it isn't the one that was typed.
      });
    }
  }
}

let tracker;

export function openTracker() {
  tracker ??= new Tracker();
  return tracker.render({ force: true });
}

/** Start showing the tracker, and keep it up to date. */
export function startTracker() {
  Hooks.on(TOTALS_CHANGED, () => { if (tracker?.rendered) tracker.render(); });
  openTracker();
}

/** The party loses 1 Weal at the end of each scene (Core Rules §9.1). */
async function endScene() {
  if (game.user.isGM && getTotals().weal > 0) await changeTotals({ add: { weal: -1 } });
}

/** Set starting Woe, and raise Tychē Points to Refresh for the characters who are playing (Core Rules §4.1, §9.2). */
async function newSession() {
  if (!game.user.isGM) return;
  const characters = game.actors.filter(actor => actor.type === "character");
  const content = document.createElement("div");
  content.innerHTML = await renderTemplate("systems/syntyche-2d12/templates/new-session.hbs", {
    characters: characters.map(actor => ({ id: actor.id, name: actor.name, playing: actor.hasPlayerOwner }))
  });
  const answers = await DialogV2.input({
    classes: ["syntyche"],
    window: { title: game.i18n.localize("SYNTYCHE.Session.Title") },
    position: { width: 360 },
    content,
    ok: { label: game.i18n.localize("SYNTYCHE.Session.Button") },
    rejectClose: false
  });
  if (!answers) return;

  const playing = characters.filter(actor => answers[`playing-${actor.id}`]);
  if (!await changeTotals({ set: { woe: WOE_PER_CHARACTER * playing.length } })) return;
  for (const actor of playing) {
    const { value, refresh } = actor.system.tyche;
    if (value < refresh) await actor.update({ "system.tyche.value": refresh });
  }
}
