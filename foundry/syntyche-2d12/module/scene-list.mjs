// The shared list of Situational Conditions and Truths. Everyone can see it, and the GM can change it.
import { LIST_TEMPLATE, changeList, listContext } from "./lists.mjs";

const { ApplicationV2, HandlebarsApplicationMixin } = foundry.applications.api;
const SYSTEM = "syntyche-2d12";
const SETTING = "sceneList";
const LISTS = { condition: "conditions", truth: "truths" };

/** Runs on every screen when the list changes. */
export const SCENE_CHANGED = `${SYSTEM}.sceneChanged`;

export function registerSceneList() {
  game.settings.register(SYSTEM, SETTING, {
    scope: "world",
    config: false,
    type: Object,
    default: { conditions: [], truths: [] },
    onChange: () => Hooks.callAll(SCENE_CHANGED)
  });
  Hooks.on(SCENE_CHANGED, () => { if (sceneList?.rendered) sceneList.render(); });
}

export function getScene() {
  const { conditions = [], truths = [] } = game.settings.get(SYSTEM, SETTING);
  return { conditions, truths };
}

export class SceneList extends HandlebarsApplicationMixin(ApplicationV2) {
  static DEFAULT_OPTIONS = {
    id: "syntyche-scene",
    classes: ["syntyche"],
    position: { width: 420 },
    window: { title: "SYNTYCHE.Scene.Title", resizable: true },
    actions: { changeList: SceneList.#onChangeList }
  };

  static PARTS = {
    scene: { template: "systems/syntyche-2d12/templates/scene-list.hbs", templates: [LIST_TEMPLATE], scrollable: [""] }
  };

  async _prepareContext(options) {
    const context = await super._prepareContext(options);
    const { conditions, truths } = getScene();
    return Object.assign(context, {
      isGM: game.user.isGM,
      conditions: listContext("condition", conditions, game.user.isGM),
      truths: listContext("truth", truths, game.user.isGM)
    });
  }

  static #onChangeList(event, target) {
    if (!game.user.isGM) return;
    const list = LISTS[target.dataset.kind];
    return changeList(target.dataset, () => getScene()[list], entries => game.settings.set(SYSTEM, SETTING, { ...getScene(), [list]: entries }));
  }
}

let sceneList;

export function openSceneList() {
  sceneList ??= new SceneList();
  return sceneList.render({ force: true });
}
