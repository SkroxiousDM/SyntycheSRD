# Syntyche for Foundry VTT

The core rules of Syntyche as a game system for Foundry Virtual Tabletop v14. It is in early development: version 0.9.0 has a conflict tracker that works out starting Disposition, an adversary sheet, and a character sheet with the character sentence, pools, Edge, Effort Level, Tychē Points, Refresh, skills, tags, abilities and statuses. The Weal and Woe tracker opens a list of the scene's Conditions and Truths. Click a skill's name to roll it, then tick the tags, statuses and Conditions that apply. Effort, Weal and Woe dice are paid for you. Buttons on the chat card pay for Help, Invoke, extra Power and complication buyoffs, burn a tag, record a running-dry status, spend Power to reduce a complication, and bank unspent Power as Weal. A GM must be logged in to use those buttons or to change Weal or Woe.

Three of the four compendiums hold the generic Descriptors, Playbooks and core Focuses. Click an entry to read it, or drag it onto a character sheet. A window lists what will change, and asks for a Playbook's two tags and free Edge point. Dropping another entry of the same kind replaces the first. **Add ability** on the sheet lists the character's Playbook and Focus abilities. You still set skills, the four extra pool points and Refresh yourself, and abilities don't change rolls. Entries are read-only. PLAYTEST notes are hidden from players, but a player who knows how to read Foundry's data can still find them.

The **Adversary** sheet follows the book's card. Choose a Rank and Role, then press **Fill in from Rank and Role** to set Threat, Shrugs or Bodies, the action ratings and the Role trait. A window lists the changes first, and every number stays editable. Click an action to roll it against a Difficulty or the other side's roll. The GM's Woe pays for bonus dice and Specials. You still count Shrugs and Bodies, spend an adversary's Power and apply traits yourself. Players can't open an adversary until you share it through Foundry's ownership settings. After that they see its name, its Tell and the weaknesses you tick **Known**. The fourth compendium holds the book's eight ready-made adversaries, for the GM only. As with PLAYTEST notes, a player who can read Foundry's data can still find the rest of a shared adversary.

**Conflict** on the Weal and Woe tracker opens the conflict window. The GM starts a conflict, types each side's objective, and drags in characters and adversaries. Setup comes first:

- **Party:** the GM picks the leader, and the leader's player clicks **Roll Disposition**. Everyone else ticked **Backing** adds 1. The GM can roll or type the result instead. Edge comes straight from the sheet, so if heavy armour has lowered it there, type a corrected result.
- **GM's side:** the highest value counts, and everyone else adds 1. The GM ticks relevant power tags and Ambush, and types a value for anyone without a sheet. If that value is left empty, they only add 1. Suppressed tags can't be ticked.
- **Both sides:** the GM ticks Superiority and types any other modifiers, or skips the sum by typing the final total.

**Finish setup** saves both totals, fills in a boss side's shares and opens the scripts. If a side starts at 0, the window shows who won instead. **Back to setup** works until either side locks in a script. Players see the party's sum, but only the GM side's Superiority until setup is finished.

Each side then chooses three actions and who takes them, then locks them in. The window warns about a choice that breaks rotation, but allows it. The GM reveals one volley at a time, and the window shows whether each action is independent, versus or trumped. You roll from the sheets as usual, and the GM types Disposition changes. **Change an action** takes 2 Weal or 3 Woe, and the other side isn't told. Scripts and the GM side's sum are hidden on screen only: someone who can read Foundry's data can still find them.

## Build the compendiums

The compendiums aren't stored on GitHub, so a copy of this folder has none until you build them. You need [Node.js](https://nodejs.org) 20 or later. Close Foundry, then run this in `foundry/syntyche-2d12/tools`:

```sh
npm install
npm run build
```

This makes the `packs` folder. To make a zip for someone else, run this from `foundry/` afterward:

```sh
zip -qr syntyche-2d12.zip syntyche-2d12 -x '*/src/*' '*/tools/*'
```

## Install it by hand

1. Close Foundry.
2. Open your Foundry user data folder, then `Data`, then `systems`.
3. Put the `syntyche-2d12` folder there, so that `Data/systems/syntyche-2d12/system.json` exists. The folder name must stay `syntyche-2d12`.
4. Start Foundry, create a world and choose **Syntyche** as its game system.

## What each file does

| File | Job |
|---|---|
| `LICENSE`, `NOTICE.md` | Say how others may use the system |
| `system.json` | Tells Foundry the system's name, version and files |
| `syntyche.mjs` | Starts the system |
| `module/data-models.mjs` | Lists what is saved for a character |
| `module/item-models.mjs` | Lists what is saved for a Descriptor, Playbook or Focus |
| `module/character-sheet.mjs` | Runs the character sheet window |
| `module/entry-sheet.mjs` | Runs the reading window for an entry |
| `module/drop-rules.mjs` | Works out what an entry changes on the sheet |
| `module/drop.mjs` | Asks for the player's choices, then adds the entry |
| `module/abilities.mjs` | Shows abilities and runs the window for choosing them |
| `module/adversary-model.mjs` | Lists what is saved for an adversary |
| `module/adversary-sheet.mjs` | Runs the adversary sheet and the short view for players |
| `module/adversary-rules.mjs` | Holds the Rank and Role numbers and the limits on an adversary's dice |
| `module/adversary-fill.mjs` | Runs the Fill in window |
| `module/adversary-roll.mjs` | Rolls an adversary's action, pays its Woe and posts the card |
| `module/specials.mjs` | Adds, edits, removes and uses Specials |
| `module/conflict-rules.mjs` | Works out starting Disposition, shares, interactions, rotation and each change to a conflict |
| `module/conflict-store.mjs` | Saves the conflict |
| `module/conflict-setup.mjs` | Runs the setup steps and the leader's roll |
| `module/conflict.mjs` | Runs the conflict window |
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
| `templates/` | Lays out the sheets, windows and chat cards |
| `styles/syntyche.css` | Styles all of them |
| `lang/en.json` | Holds the words shown on screen |
| `packs/` | Holds the built compendiums. It isn't on GitHub |
| `src/packs/`, `tools/` | Generated rules data, scripts and tests. Foundry doesn't load these |

## Licence

The code is licensed under the GNU General Public License, version 3 or later. An added permission lets you use it with Foundry and with separate modules under any licence. The rules text in the compendiums is licensed under CC BY 4.0. [`NOTICE.md`](NOTICE.md) has the exact terms, and [`LICENSE`](LICENSE) has the full GPL.

## Tests

```sh
node --test foundry/syntyche-2d12/tools/*.mjs
python3 -m unittest discover -s foundry/syntyche-2d12/tools
```

The first line checks the system's files against each other, the roll, spending and track rules against the book, the compendium entries, the adversary and conflict rules, what dropping an entry changes, and how Weal and Woe are saved, without running Foundry. The second checks the rules data extractor.
