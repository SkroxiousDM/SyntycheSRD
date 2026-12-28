# Syntyche for Foundry VTT

The core rules of Syntyche as a game system for Foundry Virtual Tabletop v14. It is in early development: version 0.5.0 has a character sheet with the character sentence, pools, Edge, Effort Level, Tychē Points, Refresh, skills, tags and statuses. The Weal and Woe tracker opens a list of the scene's Conditions and Truths. Click a skill's name to roll it, then tick the tags, statuses and Conditions that apply. Effort, Weal and Woe dice are paid for you. Buttons on the chat card pay for Help, Invoke, extra Power and complication buyoffs, burn a tag, record a running-dry status, spend Power to reduce a complication, and bank unspent Power as Weal. A GM must be logged in to use those buttons or to change Weal or Woe.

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
| `module/roll.mjs` | Opens the roll window, pays for bonus dice and posts the roll to chat |
| `module/card-rules.mjs` | Works out which purchases are open after a roll, and what they cost |
| `module/card.mjs` | Draws the chat card and runs its buttons |
| `module/shared-totals.mjs` | Saves the party's Weal and the GM's Woe |
| `module/tracker.mjs` | Runs the Weal and Woe tracker and the New session window |
| `module/track-rules.mjs` | Marks and reduces six-box tracks, and picks which statuses and Conditions count on a roll |
| `module/lists.mjs` | Adds, edits and removes statuses, Conditions and Truths |
| `module/scene-list.mjs` | Runs the scene window and saves its Conditions and Truths |
| `module/words.mjs` | Looks up on-screen words and writes signed numbers |
| `templates/` | Lays out the sheet, windows and chat card |
| `styles/syntyche.css` | Styles all of them |
| `lang/en.json` | Holds the words shown on screen |
| `src/packs/`, `tools/` | Generated rules data, scripts and tests. Foundry doesn't load these |

## Tests

```sh
node --test foundry/syntyche-2d12/tools/test_system.mjs foundry/syntyche-2d12/tools/test_rolls.mjs foundry/syntyche-2d12/tools/test_totals.mjs foundry/syntyche-2d12/tools/test_card.mjs foundry/syntyche-2d12/tools/test_tracks.mjs
python3 -m unittest discover -s foundry/syntyche-2d12/tools
```

The first line checks the system's files against each other, the roll, spending and track rules against the book, and how Weal and Woe are saved, without running Foundry. The second checks the rules data extractor.
