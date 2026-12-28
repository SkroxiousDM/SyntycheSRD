# Syntyche for Foundry VTT

The core rules of Syntyche as a game system for Foundry Virtual Tabletop v14. It is in early development: version 0.3.0 has a character sheet with the character sentence, pools, Edge, Effort Level, Tychē Points, Refresh and skills. Click a skill's name to roll it. Effort, Weal and Woe dice are paid for you, but an ally still pays for Help by hand. A GM must be logged in to change Weal or Woe.

## Install it by hand

1. Close Foundry.
2. Open your Foundry user data folder, then `Data`, then `systems`.
3. Put the `syntyche-2d12` folder there, so that `Data/systems/syntyche-2d12/system.json` exists. The folder name must stay `syntyche-2d12`.
4. Start Foundry, create a world and choose **Syntyche** as its game system.

## What each file does

| File | Job |
|---|---|
| `system.json` | Tells Foundry the system's name, version and files |
| `syntyche.mjs` | Starts the system |
| `module/data-models.mjs` | Lists what is saved for a character |
| `module/character-sheet.mjs` | Runs the character sheet window |
| `module/roll-rules.mjs` | Works out outcomes, Power, costs and limits |
| `module/roll.mjs` | Opens the roll window, pays for bonus dice, rolls and posts to chat |
| `module/shared-totals.mjs` | Saves the party's Weal and the GM's Woe |
| `module/tracker.mjs` | Runs the Weal and Woe tracker and the New session window |
| `templates/` | Lays out the sheet, windows and chat card |
| `styles/syntyche.css` | Styles all of them |
| `lang/en.json` | Holds the words shown on screen |
| `src/packs/`, `tools/` | Generated rules data, scripts and tests. Foundry doesn't load these |

## Tests

```sh
node --test foundry/syntyche-2d12/tools/test_system.mjs foundry/syntyche-2d12/tools/test_rolls.mjs foundry/syntyche-2d12/tools/test_totals.mjs
python3 -m unittest discover -s foundry/syntyche-2d12/tools
```

The first line checks the system's files against each other, the roll rules against the book, and how Weal and Woe are saved, without running Foundry. The second checks the rules data extractor.
