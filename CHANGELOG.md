# Changelog

All notable changes to Syntyche will be documented here.

Format loosely based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). Dates are ISO 8601 (YYYY-MM-DD).

## [Unreleased]

### Changed — Module G.2 Keepsakes in scripted conflicts (2026-12-31)

- **Module G.2:** a Keepsake gained during a scripted conflict can now be used from your next action. Gaining one takes an action and the GM's agreement. Before, the scripted conflict rule asked for every Link to be ready before the conflict began, but the Keepsake rule let you use one as soon as you hold it. An Effigy still needs to be ready first. The rest of the paragraph is shorter, so the page layout doesn't change; its other rules stay the same.
- Marked PLAYTEST with the rest of Module G. See the [review notes](docs/design/Rules%20Audit/simplicity-flow/module-g-conduits-notes.md).

### Changed — Module G.2 Conduits (2026-12-31)

- **Module G.2:** there are now eight Conduits: Binding, Brew, Circle, Link, Offering, Rite, Tool and Word. Binding, Offering and Word are new.
- **Link** replaces Poppet and Taglock, and has two forms. An Effigy takes an evening and can be reused. A Keepsake can be used as soon as you hold it, reaches its target at any distance and is used up. Characters and rotes that used Poppet or Taglock now use Link. A character who knew both learns 1 new component of any kind, at no cost.
- **Scripted conflicts:** Tool and Word are the only Conduits that work without preparation. A Brew, Circle, Link or Binding that was ready beforehand is used as a permitted scripted action. If a Binding's trigger happens during the conflict and its owner doesn't fire it, the Binding stays set.
- **Module G.6:** a new table lists each Conduit's usual dangers.
- **Module H.3:** a known True Name now serves as a Keepsake, not a Taglock. How it works doesn't change.
- **Layout:** a column break in G.10 moved so picture 68 still fills the last page of Module G. The book stays at 200 pages.
- Marked PLAYTEST: the Keepsake's reach, and how a Binding is paid for and triggered. See Issue #83 and the [review notes](docs/design/Rules%20Audit/simplicity-flow/module-g-conduits-notes.md).

### Changed — The website uses the print edition's greys (2026-12-28)

- In the web edition, the blues and blue-greys are now the greys of the print edition. The banner at the top stays dark, in near-black. Sidebars are white with dark text, and table headings are light grey with dark text. The area around the page is light grey. No rules or wording change, and the print edition isn't affected.

### Changed — White background behind the text on the website (2026-12-28)

- In the web edition, the background behind the text is now white, not warm off-white, so the ink pictures blend into the page. The blue-grey around the page stays. No rules or wording change, and the print edition isn't affected.

### Changed — Each optional module starts on its own page (2026-12-28)

- **Optional Modules:** True Names (H) and The Oracle (I) no longer start partway down another module's last page. `chapter-3-optional-modules.typ` now holds a page break before every module, and the breaks inside the module files are removed.
- **Art:** new pictures 68, a caster's circle, and 69, a chained spirit, fill the last pages of Spellcraft (G) and True Names (H). Picture 27 has a page to itself at the end of the chapter. The art prompt list has the two new subjects.
- **The Oracle §I.7:** a column break evens out the last page and keeps the odds text with its table.
- No rules or wording change. The chapter is two pages longer, and the book goes from 196 to 200 pages, including two blank pages at the back for printing.

### Fixed — Empty columns in Running Syntyche (2026-12-28)

- **§§3–5:** picture 19 now sits beside the end of §3, so §4 starts on the same page. Picture 65 sits under the end of §5, and §6 starts a new page.
- **§7.15:** the text is split across both columns with picture 20 below it. Picture 21 has a page to itself.
- **§9:** picture 22 floats beside §9.8. The §9.9 example is split across both columns with picture 23 below it.
- Layout only: no rules or wording change. The book stays at 196 pages.

### Changed — One column block for Running Syntyche §7 (2026-12-28)

- **Running Syntyche §§6–7:** all of §7 now shares the two-column block that §6 opens in `chapter-adversaries-part-2.typ`, so columns fill across file boundaries. §§7.6–7.15 moved, unchanged, from `chapter-adversaries-part-3.typ` to the new `chapter-adversaries-part-2-special-rulings-continued.typ`. Part 3 keeps pictures 20 and 21 and §8.
- **Art:** picture 54, the guardian repairing itself, now floats beside §7.5 instead of taking its own page.
- Layout only: no rules or wording change. §7 is one page shorter. With fewer blank pages before Chapter 4 and at the back, the book goes from 200 to 196 pages.

### Changed — Column wrappers when splitting a file (2026-12-28)

- Step 6 of the splitting procedure in CONTRIBUTING now says to keep one `#columns` wrapper in the parent and include the parts inside it, as Core Rules §10 does. It used to say to repeat the wrapper in each part. No rules or build output changed.

### Changed — One column block for the Conflict System (2026-12-28)

- **Core Rules §10.1–10.18:** the whole section now sits in one two-column block in `chapter-2.10-conflict-system.typ`, so columns fill across file boundaries. The parts `-actions.typ`, `-aftermath.typ` and `chapter-2.10-area-and-limits.typ` carry no wrapper of their own, and the parent now includes `chapter-2.10-area-and-limits.typ`.
- **Tables and art:** the five full-width tables stay full width and float to the top or bottom of a page. Pictures 46 and 47 have fixed heights and float within a column; picture 63 is cropped at the top and bottom to fill the column after §10.16 (the `.png` original is uncropped). Only two hand-placed column breaks remain, after picture 63 and before the closing picture in §10.18.
- Layout only: no rules or wording change. §10 is one page shorter; the book is still 200 pages.

### Changed — The Foundry system moved to its own repository (2026-12-28)

- The Foundry system is now in [SyntycheFoundry](https://github.com/SkroxiousDM/SyntycheFoundry), with its own changelog, tests and releases. The `foundry/` folder is removed here, but its history up to version 0.9.0 stays in this repository.
- The README, CONTRIBUTING, extractor notes and older changelog links are updated to match. No rules changed.

### Changed — Links to the Foundry system (2026-12-28)

- The main README now has a Foundry VTT section that links to the [Foundry README](https://github.com/SkroxiousDM/SyntycheSRD/blob/2ee4737/foundry/syntyche-2d12/README.md), and its repository layout lists the folder. The entry for version 0.9.0 links there too. No rules or code changed.

### Added — Foundry VTT conflict setup (2026-12-28)

- A new conflict opens with setup steps that work out both sides' starting Disposition (Core Rules §§10.2–10.3, Running Syntyche §6.1). The party's leader rolls from the window, and backers, Threat, relevant tags, Ambush and other modifiers are added up in the book's order. Superiority comes off last.
- **Finish setup** saves both totals and opens the scripts. If a side starts at 0, the window shows the result instead. A boss side's shares are filled in (Running Syntyche §9.2), and the GM can change them.
- Players see the party's sum, but not how the GM side's total was made. The GM can type a roll or a final total instead. Conflicts saved by version 0.8.0 carry on where they were.
- The window for burning a tag now says to choose a relevant tag that hasn't already given Power on the roll. The system is now version 0.9.0. Its [README](https://github.com/SkroxiousDM/SyntycheSRD/blob/2ee4737/foundry/syntyche-2d12/README.md) describes the setup steps.

### Fixed — Clearer costs for mixed bonus dice and burned tags (2026-12-28)

- §2.4 now says that Weal and Woe dice share one price. Two bonus dice cost 3 in total, even if one is paid for with Weal and the other with Woe, and the player chooses which one pays the 2.
- §3.4 now says that you burn a relevant tag after a success, that a tag which already gave Power can't be burned on the same roll, and that you can burn more than one tag.
- The glossary, character sheet, core resolution quick reference and Module F are updated to match. The Foundry system already charges and burns this way.

### Changed — Older changelog entries archived (2026-12-28)

- The 30 entries from 26 December 2026 moved, unchanged, from `CHANGELOG.md` to `docs/changelog/2026-12-26.md`. This keeps the file under the 28,000-byte target. No rules or build output changed.

### Added — Licence for the Foundry system (2026-12-28)

- The Foundry system's code is now licensed under the GNU GPL, version 3 or later. An added permission covers Foundry and separate modules. The rules text in its compendiums stays under CC BY 4.0.

### Added — Foundry VTT conflict tracker (2026-12-27)

- A conflict window shows both sides' objectives, Disposition and participants. Each side locks in a hidden three-action script, and the GM reveals one volley at a time as independent, versus or trumped.
- It warns about choices that break rotation. Changing a hidden action takes 2 Weal or 3 Woe (2 with a Leader). A boss side adds up shares typed by hand. The system is now version 0.8.0.

### Added — Foundry VTT adversary sheet (2026-12-27)

- The Foundry system has an Adversary sheet that follows the book's card. **Fill in from Rank and Role** sets Threat, Shrugs or Bodies, ratings and the Role trait after listing the changes.
- Clicking an action rolls it against a Difficulty or the other side's roll. Woe pays for bonus dice and Specials, and the roll stops if it falls short.
- Players a sheet is shared with see only the name, Tell and weaknesses marked Known.
- A GM-only compendium holds the eight ready-made adversaries in the book's wording. The system is now version 0.7.0.

### Added — Foundry VTT compendiums and drag-and-drop characters (2026-12-27)

- Three Foundry compendiums hold the 24 Descriptors, six Playbooks and 23 core Focuses in the book's wording, with links to the web edition. Abilities that mention an Optional Module say so. PLAYTEST notes show for the GM only.
- Dragging an entry onto the character sheet lists the changes first, then fills in its name, tags, starting pools and Edge. A Playbook asks for two tags and the free Edge point. An Adept also chooses Arcana or Tech and a Domain.
- The sheet shows the character's abilities, and **Add ability** lists the rest. Refresh is still changed by hand. There are now 12 tag slots, up from nine.
- `tools/extract.py` now reads Descriptors, and lists every module in wording such as "Module C or E" (Power Broker). `tools/build-packs.js` builds the compendiums. The system is now version 0.6.0.

### Fixed — Missing semicolon in Pathfinder (2026-12-27)

- The Explorator's Pathfinder ability printed "1 extra segment without Module B" with no break between its two rules. The semicolon now shows in the book, the web edition and the Foundry data. The rule is unchanged.

### Added — Foundry VTT tags, statuses and scene list (2026-12-27)

- The Foundry character sheet has nine tags, each with a Burned box, and statuses on six-box tracks.
- A scene window, opened from the Weal and Woe tracker, lists situational Conditions and Truths. Everyone can read it and the GM edits it.
- The roll window lists the character's tags and statuses and the scene's Conditions. The player ticks what applies, and only the strongest helpful and harmful status and Condition count.
- Chat card buttons burn a tag for +1 Power after a success and record a running-dry status on the character's sheet. The system is now version 0.5.0.

### Added — Foundry VTT spending after a roll (2026-12-27)

- Buttons on the Foundry chat card pay for Help, Invoke (+2 or a full reroll), +1 Power (Effort or 2 Weal) and complication buyoffs. A purchase stops if the points fall short.
- Power from the roll or bought afterward can reduce a complication, at 1 Power for each step of severity. Woe buyoffs come first: buying Power or reducing a complication closes them.
- The GM states each complication and its severity on the card, and can add one per roll for 1, 2 or 3 Woe.
- Unspent Power can be banked as Weal, up to 6. This finishes the card. A GM must be logged in to use the buttons. The system is now version 0.4.0.

### Added — Foundry VTT points and automatic costs (2026-12-27)

- The Foundry character sheet now has Effort Level, Tychē Points and Refresh. Tychē Points stop at Refresh + 3.
- A tracker shows everyone the party's Weal and the GM's Woe. The GM can end a scene (−1 Weal) or start a session (2 Woe for each player character, and Tychē Points raised to Refresh).
- Effort, Weal and Woe dice are paid for when the roll is made. One Weal die and one Woe die cost 3 in total, and the player picks which pays 2. The roll stops if the points or Effort Level fall short, and the chat card says when a pool runs dry. An ally still pays for Help by hand.
- A GM must be logged in to change Weal or Woe. The system is now version 0.3.0.

### Added — Foundry VTT skills and dice roller (2026-12-27)

- The Foundry character sheet now has the 20 skills. Clicking a skill's name opens a roll window for the Difficulty, bonus dice, modifiers, tags and Risky rating.
- The chat card shows the dice, total, outcome and Power, what the bonus dice cost, and whether the Risk die triggers a complication. Players still pay those costs by hand.
- `tools/test_rolls.mjs` checks the roll rules against the odds table in §2.3. The system is now version 0.2.0.

### Added — Foundry VTT system with a first character sheet (2026-12-27)

- `foundry/syntyche-2d12/` is now an installable system for Foundry VTT v14, version 0.1.0. Its character sheet saves the character's name, Descriptor, Playbook, Focus, and the current points, maximum and Edge of each pool. Nothing rolls yet.
- `README.md` in that folder gives the install steps, and `tools/test_system.mjs` checks the system's files without running Foundry.

### Added — Foundry VTT data extractor (2026-12-27)

- `foundry/syntyche-2d12/tools/extract.py` reads the six generic Playbooks and 24 Focuses from the Typst source and writes JSON for a planned Foundry VTT system. The JSON and a review report are in `foundry/syntyche-2d12/src/packs/`. Focus 19, Lives Off the Land, requires Module B, so it has its own file to ship with that module's add-on. The rules text is unchanged.
- Review notes and open questions are in `docs/design/foundry-extractor.md`.

### Changed — PDF workflows only run for rulebook changes (2026-12-27)

- The print edition, character sheet and quick reference workflows now run on `main` only when files in `docs/2d12System/` change. They can still be run by hand from the Actions tab.
- **CONTRIBUTING, What CI does:** says when the PDFs rebuild and when to run the workflows by hand.

### Changed — PDF workflows use Node.js 24 actions (2026-12-27)

- `build-core-print.yml`, `build-generic-character-sheet.yml` and `build-quick-reference-sheets.yml` use `checkout` v7, `upload-artifact` v7 and `setup-typst` v5, because v4 of each ran on the deprecated Node.js 20. The PDFs are unchanged.

### Changed — Web edition workflow runs on Node.js 24 (2026-12-27)

- `build-core-html.yml` uses newer versions of four GitHub actions, because the old ones ran on the deprecated Node.js 20: `checkout` v7, `upload-artifact` v7, `upload-pages-artifact` v5 and `deploy-pages` v5. The web edition is unchanged.

### Changed — Web edition moves to syntyche.skroxiousdm.com (2026-12-27)

- **Web edition:** the core rulebook is now published from this repository with GitHub Pages at `https://syntyche.skroxiousdm.com/`. It used to go to `skroxiousdm.com/rules/core/` through a pull request in the site repository. The rules text is unchanged.
- `web/site/` holds the page layout, stylesheet and fonts, copied from the SkroxiousDM site. The menu now links only to the contents page, the PDF, this repository and the SkroxiousDM site.
- `build-core-html.yml` builds and deploys the site, so it no longer needs the `SITE_PUSH_TOKEN` secret. Removed `web/push_signed.py` and its tests.

### Changed — Dice pictures in primer Unit 5 (2026-12-27)

- **Chapter I, Unit 5 (Read the Outcome):** the outcome table shows its six example rolls as small Polymath dice, black for the Complication die, to match Unit 6. The rolls and outcomes are unchanged.
- In the web edition the small dice show no labels, but screen readers still hear each die's label and number.

### Changed — Rename Grit to Threat (2026-12-27)

- **Running Syntyche, Core Rules §10, Design Notes, Glossary, blank adversary card and web stat block:** the adversary number called Grit is now Threat. Values and procedures are unchanged.
- **CONTRIBUTING:** removed Threat from the list of retired working names.

### Changed — Split the Conflict System source (2026-12-27)
- **Core Rules §10.7–10.8:** Actions and Effects, and Costs, Failures and Complications, moved unchanged with their art from `chapter-2.10-conflict-system.typ` to the new `chapter-2.10-conflict-system-actions.typ`. PDF text and the web edition are unchanged (#45).
- **References:** the playtest engine README, the encounter recalibration template and the art prompts file now name the new file.

### Changed — Split the Running Adversaries source (2026-12-27)
- **Running Syntyche §7, Special Rulings:** §7.1–7.5 moved unchanged from `chapter-adversaries-part-2.typ` to the new `chapter-adversaries-part-2-special-rulings.typ`. The parent keeps §6 and the closing art.
- The new file is included inside the parent's two-column block. PDF text and the web edition are unchanged (#45).

### Changed — Split the Core Resolution source (2026-12-27)
- **Core Rules §2.6–2.8:** Complications and Responses, Risky Rolls and Dice Manipulation moved unchanged from `chapter-2.2-core-resolution.typ` to the new `chapter-2.2-core-resolution-complications.typ`.
- The new file is included inside the parent's two-column block. PDF text and the web edition are unchanged (#45).
- **Playtest engine README:** the §2.6 source reference now names the new file.

### Changed — Split the Glossary source (2026-12-27)
- **Appendix A, Glossary:** entries I–Z moved unchanged from `chapter-8-appendix-b-glossary.typ` to the new `chapter-8-appendix-b-glossary-i-z.typ`. The parent keeps the introduction, entries A–H and the closing art.
- The new file is included inside the parent's two-column block and carries its own copy of the `glossary-entry` helper. PDF text and the web edition are unchanged (#45).

### Changed — Split CHANGELOG.md (2026-12-27)
- Entries from 2026-11-07 to 2026-12-25 moved unchanged to `docs/changelog/`: `2026-12-22-to-25.md`, `2026-12-10-to-17.md` and `2026-11.md`.
- `CHANGELOG.md` now holds 26 December onward and links to the [older entries](docs/changelog/README.md). No rules or build output changed.

### Fixed — Adversary read-through (2026-12-27)

- **Running Syntyche** (§9.2) and **Glossary:** a sitting-out escort counts as cleared, including for Cornered.
- **Example Exchange** (§9.9): says why the Hound Pack counts one tag.
- **Chapter intro:** replaced the old budget wording.
- **Simulation:** a lone Gate Warden no longer uses Hold the Line on itself.

### Added — Adversary rules simulation (2026-12-27)

- **Playtest tools:** `docs/playtest/adversary-sim/` holds the seeded simulation of the new adversary rules, with its assumptions, results and limits. All numbers are PLAYTEST.

### Changed — Adversary guidance after simulation (2026-12-27)

- **Running Syntyche:** an adversary normally adds two power tags to an action, and any Paramount counts as at least Deadly. PLAYTEST.

### Changed — Design notes and leftovers (2026-12-27)

Part 4 of the adversary rework ([Issue #44](https://github.com/SkroxiousDM/SyntycheSRD/issues/44)). All numbers are PLAYTEST and haven't been simulated.

- **Design Notes** (Core Rules §13): added risks for the new adversary and armour rules, and moved the test method here from Running Syntyche §5.
- **Threat:** removed the last mention in boss designation; web stat blocks now label the number Grit.
- **Reinforcement ruling:** the old design record is marked partly superseded.

### Changed — GM quick checklist (2026-12-27)

Part 4 of the adversary rework ([Issue #44](https://github.com/SkroxiousDM/SyntycheSRD/issues/44)). All numbers are PLAYTEST and haven't been simulated.

- **Quick Checklist** (Running Syntyche §10): replaced the budget and reinforcement Grit wording, added Cornered on cleared escorts, and added lines for boss shares and Paramount limits.

### Changed — Character sheet armour and load (2026-12-27)

Part 4 of the adversary rework ([Issue #44](https://github.com/SkroxiousDM/SyntycheSRD/issues/44)). All numbers are PLAYTEST and haven't been simulated.

- **Character sheet:** heavy armour shows −1 Mētis Edge for Effort and Resistance, and the load line shows that it stacks with *Heavy load*.

### Changed — Blank adversary card (2026-12-27)

Part 4 of the adversary rework ([Issue #44](https://github.com/SkroxiousDM/SyntycheSRD/issues/44)).

- **Blank card:** added *Cornered* and *Desperate* boxes and a *Strong in* / *Poor in* line; removed Threat and Guard.
- **Printable Game Aids:** removed the note that Threat equals Grit.

### Changed — Player conflict sheet and glossary (2026-12-27)

Part 4 of the adversary rework ([Issue #44](https://github.com/SkroxiousDM/SyntycheSRD/issues/44)). All numbers are PLAYTEST and haven't been simulated.

- **Player conflict sheet:** Guard removed; Disarm includes shields and never works on worn armour.
- **Glossary:** updated Adversary, Disarm, Disposition, Grit and Phased boss; removed Guard and Threat; added Cornered, Escort and Paramount limits.

### Changed — Limits and armour (2026-12-27)

Part 3 of the adversary rework ([Issue #44](https://github.com/SkroxiousDM/SyntycheSRD/issues/44)). All numbers are PLAYTEST and haven't been simulated.

- **Guard** (Core Rules §2, §10; Running Syntyche §6.8): removed from the rules text. Independent actions use Standard 15.
- **Paramount limits** (Running Syntyche §3; pointer in Core Rules §10.13): a win can drive a Paramount adversary off and gain concessions, but can't kill or capture it, or make it give up its Wants, unless the PCs know a weakness and have a means to use it.
- **Heavy armour** (Generic Playbooks §2.1, §2.3): gives −1 Mētis Edge for Effort and Resistance, and now stacks with *Heavy load*.
- **Disarm** (Core Rules §10; Running Syntyche §3): lasts for the rest of the conflict, including against power tags, and can't disable worn armour.

### Changed — Bosses and escorts (2026-12-27)

Part 2 of the adversary rework ([Issue #44](https://github.com/SkroxiousDM/SyntycheSRD/issues/44)). All numbers are PLAYTEST and haven't been simulated.

- **Bosses** (Running Syntyche §9.1, §9.2): Established adversaries can now be Phased Bosses. A boss side divides its Disposition into shares, with its own turn, recovery, area and reinforcement rules. Any exit strikes that participant's share.
- **Cornered** (§9): the Half phase is renamed. It also triggers when every escort is cleared.
- **Reinforcements** (Core Rules §9, §10.10; Running Syntyche §6.5): each adds 1 to current Disposition and costs 1, 2 or 3 Woe by Rank. Hired Guns, House Guard Bands and the Hound Pack now cost 1 Woe.
- **Exceptions for boss sides** noted in Core Rules §6.4, §10.10 and §10.17.
- **Example Exchange** (§9.9): rewritten with the Bounty Veteran as a boss in a Deadly fight.

## Older entries

Entries before 2026-12-27 are in [`docs/changelog/`](docs/changelog/README.md).
