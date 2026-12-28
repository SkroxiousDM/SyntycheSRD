// Foundry loads this file first. It tells Foundry which data and which sheet a character uses.
import { CharacterData } from "./module/data-models.mjs";
import { CharacterSheet } from "./module/character-sheet.mjs";

Hooks.once("init", () => {
  CONFIG.Actor.dataModels.character = CharacterData;
  foundry.applications.apps.DocumentSheetConfig.registerSheet(foundry.documents.Actor, "syntyche-2d12", CharacterSheet, {
    types: ["character"],
    makeDefault: true,
    label: "SYNTYCHE.Sheet.Character"
  });
});
