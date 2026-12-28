// Foundry loads this file first. It sets up the character sheet, the reading windows, the chat cards, the scene list and the Weal and Woe tracker.
import { CharacterData } from "./module/data-models.mjs";
import { CharacterSheet } from "./module/character-sheet.mjs";
import { EntrySheet } from "./module/entry-sheet.mjs";
import { ITEM_MODELS } from "./module/item-models.mjs";
import { registerCards } from "./module/card.mjs";
import { registerSceneList } from "./module/scene-list.mjs";
import { registerSharedTotals } from "./module/shared-totals.mjs";
import { openTracker, startTracker } from "./module/tracker.mjs";

Hooks.once("init", () => {
  CONFIG.Actor.dataModels.character = CharacterData;
  foundry.applications.apps.DocumentSheetConfig.registerSheet(foundry.documents.Actor, "syntyche-2d12", CharacterSheet, {
    types: ["character"],
    makeDefault: true,
    label: "SYNTYCHE.Sheet.Character"
  });
  Object.assign(CONFIG.Item.dataModels, ITEM_MODELS);
  foundry.applications.apps.DocumentSheetConfig.registerSheet(foundry.documents.Item, "syntyche-2d12", EntrySheet, {
    types: Object.keys(ITEM_MODELS),
    makeDefault: true,
    label: "SYNTYCHE.Sheet.Entry"
  });
  registerSharedTotals();
  registerSceneList();
  registerCards();
});

Hooks.once("ready", startTracker);

// A button in the token controls, for opening the tracker again after closing it.
Hooks.on("getSceneControlButtons", controls => {
  controls.tokens.tools.syntycheTracker = {
    name: "syntycheTracker",
    title: "SYNTYCHE.Tracker.Title",
    icon: "fa-solid fa-scale-balanced",
    order: Object.keys(controls.tokens.tools).length,
    button: true,
    onChange: () => openTracker()
  };
});
