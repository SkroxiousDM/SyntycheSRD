# Changelog

All notable changes to Syntyche will be documented here.

Format loosely based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). Dates are ISO 8601 (YYYY-MM-DD).

## [Unreleased]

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

### Changed — Building adversaries: new starting Disposition, tags and difficulty (2026-12-26)

Part 1 of the adversary rework ([Issue #44](https://github.com/SkroxiousDM/SyntycheSRD/issues/44)). All numbers are PLAYTEST and haven't been simulated.

- **The card** (Running Syntyche §2): Guard and Threat are gone. *Strong in* and *Poor in* name the conflict types where the adversary's Disposition value is 2 × Grit, or half Grit rounded up. Any other type uses Grit.
- **Rank** (§3): ratings follow one formula, and every minion group uses the same card numbers. Great and Paramount adversaries can be strong in two types. Armour comes from gear, to a maximum of 2. Rank no longer limits power tags.
- **Tags** (§1, §3): each relevant power tag gives +1 Tag Power, to a maximum of +2 per action, and +1 starting Disposition. Suppressing a tag removes both. Role and Special Power counts towards the maximum, except Heavy Hitter and Savage Bite (§4), which don't stack with each other.
- **Setup** (§6.1): a side starts at its highest participant value, +1 per other participant and +1 per relevant power tag on that participant. Grit is no longer added up.
- **Encounter Difficulty** (§5, was Encounter Budget): compare the side's starting Disposition with the party's expected start. This replaces the Threat budget.
- **Minion Bodies** (§6.6): Bodies don't change Grit or starting ratings.
- **Templates** (§8): all eight cards updated, and set slightly closer together so they still fit one page.

### Changed — Compelled Beliefs and Instincts earn XP (2026-12-26)

- **Earning XP** (Core Rules §12.1): the compel question now covers a compelled tag, Scar, Belief or Instinct. It awards at most 1 XP per session. A compelled Belief or Instinct can also earn XP from its own question. The character sheet matches.

### Added — Tavern picture facing the Introduction (2026-12-26)

- Picture 03, the players around a table, now fills printed page 1, which was blank. The page count stays at 196. In the web edition it opens the Introduction page.

### Added — An Advance can remove a Scar (2026-12-26)

- **Spending XP** (Core Rules §12.2): new *Scar* option, open from the 1st Advance at no extra cost. The removed Scar no longer counts toward the fourth; any permanent harm stays.
- **Scars** (§6.3): an Advance or an explicit ability can remove a Scar. A milestone or an explicit ability can change one; an Advance no longer does.
- The glossary and character sheet match.

### Removed — Core Rules §13 Example of Play (2026-12-26)

- The Learn to Play primer already teaches the ledger roll and the warehouse gate conflict, so the separate examples in §13 are gone. Design Notes is now §13 (was §14).
- The primer no longer points to §13.

### Changed — Clearer advancement rules; the *Advance* Effect is now *Tick* (2026-12-26)

- **Spending XP** (Core Rules §12.2) is now one table: what each option gives, which Advance opens it, and any extra cost. A Tarin example shows a full session's XP and one Advance.
- **New skills:** an Advance can add a new skill at +1, following the pyramid.
- **Goal XP:** accomplishing your Goal earns 1 XP, or 2 in a scene with lethal stakes or a listed Danger. It was always 2.
- **Refresh:** the maximum is 3 and no longer rises with Advances. An Advance buys back 1 Refresh spent on a ★ ability, a veteran ability or an extra ability bought at creation, but not Refresh held by an attuned artifact.
- **Unlocks:** the 3rd, 6th, 9th or 12th Advance can itself buy the option it opens. Saved XP doesn't count.
- **Saving XP:** you can save any amount.
- **Rename:** the clock Effect *Advance* is now *Tick* throughout. *Advance* now means only the 6 XP improvement.
- The primer's last unit now mentions XP, and the character sheet, quick reference sheets and glossary match.
- Review notes: `docs/design/Rules Audit/simplicity-flow/advancement-clarity-notes.md`.

### Changed — Polymath dice on the cover and chapter openers (2026-12-26)

- The two dice on the front cover use the Polymath font, one black and one white, to match the dice in the primer.
- The die in the corner of each chapter opener is the black Polymath die.

### Changed — Dice pictures in primer Unit 6 (2026-12-26)

- Unit 6 shows Tarin's four rolls as small Polymath dice, black for the Complication die, with the total in its own column. The rolls and results are unchanged.
- In the web edition the small dice show no labels, but screen readers still hear each die's label and number.

### Changed — Seven pictures reshaped to fit their pages (2026-12-26)

- Pictures 02, 05, 19, 25, 27, 29 and 31 are extended to fill the space they sit in: the battlefield column and creature sketchbook are taller, the surgeon's kit and investigator's wall are wider, and the six faces, the hands at work and the field kit fill more of their pages.
- The creature sketchbook (picture 19) has fewer, larger notes.

### Changed — Wider Savant study picture (2026-12-26)

- Generic Playbooks §5.1: picture 04 is redrawn as a long study desk in lighter ink, and now fills the width of the page below the Special Abilities table.

### Changed — Two hidden pictures restored (2026-12-26)

- The Focuses introduction picture and the Running Syntyche knife-feint picture now show; both were being dropped for lack of space.

### Changed — Negative Edge and Effort cost (2026-12-26)

- Core Rules §2.4 and the Core Resolution quick reference now state that negative Edge raises the cost of Effort: 4 at Edge −1 and 5 at Edge −2.

### Changed — Quick reference sheets checked against the core rules (2026-12-26)

- Conflicts sheet: corrected the complication limit to allow explicit rule exceptions; added that the winner owes the compromise concession to the loser, that each side's own faces set its versus outcome (with +1 Power for the winner's Critical Success), and that Disrupt can't stop a scripted action.
- Core Resolution sheet: added resisting with negative Edge, GM-bought complications and the timing of Power bought after success.

### Removed — Quick Reference appendix (2026-12-26)

- The Quick Reference appendix is gone. The one-page Core Resolution and Scripted Conflicts sheets remain in Printable Game Aids. Glossary is now Appendix A and Printable Game Aids Appendix B.
- The web address `/rules/core/quick-reference/` forwards to the Core Rules page.
- The torch-ring battlefield art now shows after the conflict rules.

### Changed — Print layout review (2026-12-26)

- Chapter I no longer has the chapter table or the playbook name table, and About This Book follows the primer without a page break. The chapter ends on page 6 and the print edition is 204 pages.
- Table headings in the Encounter Budget, faction pacing and Oracle odds tables no longer touch.
- The Keeping It Fast art is back beside its section instead of on the following page.

### Added — Polymath dice in the web edition (2026-12-26)

- The web edition shows the primer Unit 4 rolls with the same Polymath dice as the book. Screen readers hear each die's label and number.
- The web build publishes the font files and licence with the pages, and runs again when they change.

### Changed — Running Syntyche and contents groupings (2026-12-26)

- The Adversaries chapter is now titled Running Syntyche. References to the chapter use the new name; "adversaries" still means the creatures and opposition. Section numbers and rules are unchanged.
- The book and web contents group Generic Descriptors, Playbooks and Focuses under Character Options, and the appendices under References.
- The web address `/rules/core/adversaries/` now forwards to `/rules/core/running-syntyche/`.
- The README, CONTRIBUTING and the encounter playtest template use the new name.

### Added — Dice pictures in primer Unit 4 (2026-12-26)

- Unit 4 shows its example rolls as pentagon dice: a black Complication die, white action and bonus dice, and a grey discarded die.
- The dice use the Polymath font by Jesse Ross, added in `fonts/polymath/` under the SIL Open Font License 1.1. The credits page names it.
- The print build workflow loads the font.

### Changed — Chapter I teaches play first (2026-12-26)

- `docs/2d12System/chapter-1-primer.typ` adds Learn to Play, a teaching-first primer in Units 1–11, inside Chapter I. The reading routes take the place of unit 12.
- Chapter I now opens with Start Here, then Learn to Play, then About This Book, Notation and Terminology.
- "Joining tonight" now points to units 1–5 and 8, with Tarin or a supplied character.
- The primer teaches the existing rules. Where it differs from a full rule, the full rule applies.

### Added — Teaching-first primer, units 10–12 (2026-12-26)

- `docs/design/Rules Audit/simplicity-flow/teaching-first-primer-units-10-12.typ` is a Pass 3 draft covering a conflict, what continues afterwards and reading routes.
- It is a design draft, not rules text. The core book is unchanged.

### Added — Teaching-first primer, units 7–9 (2026-12-26)

- `docs/design/Rules Audit/simplicity-flow/teaching-first-primer-units-7-9.typ` is a Pass 3 draft covering complications, fictional elements and resources.
- It is a design draft, not rules text. The core book is unchanged.

### Changed — Optional Modules moved before the appendices (2026-12-26)

- The Optional Modules chapter now follows Generic Focuses. It was Chapter III and is now Chapter VII.
- Adversaries is now Chapter III, Generic Descriptors IV, Generic Playbooks V and Generic Focuses VI.
- The introduction's chapter table and the README reading order use the new numbers. No rule wording changed.

### Added — Teaching-first primer, units 1–3 (2026-12-26)

- `docs/design/Rules Audit/simplicity-flow/teaching-first-primer-units-1-3.typ` is a Pass 3 draft covering what play looks like, a proposed pregenerated Tarin, and what to agree before a roll.
- It is a design draft, not rules text. The core book is unchanged.

### Fixed — Tarin's tag in the ledger example (2026-12-26)

- Core Rules §13.2 and the teaching-first pilot spread use *My Hands Have a Mind of Their Own* from the Light-Fingered Descriptor, in place of *quick hands*, which is on no tag list.
- No numbers or outcomes changed.

### Added — Teaching-first volley spread (2026-12-26)

- `docs/design/Rules Audit/simplicity-flow/teaching-first-volley-spread.typ` is a two-page Pass 2 prototype that walks through the three volleys of the Core Rules §13.1 example by §10.6 step number, with a labelled what-if complication.
- It is a design prototype, not rules text. The core book is unchanged.

### Added — Teaching-first pilot spread (2026-12-26)

- `docs/design/Rules Audit/simplicity-flow/teaching-first-pilot-spreads.typ` is a one-spread Pass 2 prototype for reading the dice and outcome, and turning success into results.
- It is a design prototype, not rules text. The core book is unchanged.

### Changed — Volley order in scripted conflicts (2026-12-26)

- The order of resolution drops its separate post-roll choices step. Invoke resolves with dice manipulation, and extra Power is bought after Woe buyoff.
- The GM triggers a scenery Danger at the reveal.
- Independent actions resolve concurrently.
- The order now includes supplementary Specials, reactions and end-of-volley Specials.

### Changed — Order of Resolution moved beside the interaction matrix (2026-12-26)

- Core Rules §10.15, Order of Resolution, is now §10.6, straight after the interaction matrix in §10.5.
- The former §§10.6–10.14 are now §§10.7–10.15. §§10.16–10.18 keep their numbers.
- The conflict quick reference uses the new section numbers.
- No step or rule wording changed.

### Fixed — Running-dry status timing (2026-12-26)

- Core Rules §6.1 and the Glossary: a running-dry status is taken straight away, then you finish the action or Resistance that caused the cost.
- §6.1: the new status doesn't penalise the roll that caused it.

### Added — Teaching-first structure Pass 1 blueprint (2026-12-26)

- Added `docs/design/Rules Audit/simplicity-flow/teaching-first-blueprint.md`: reading routes, a primer outline, supplied-character needs, diagram briefs, a coverage checklist and open items. Design note only; no rules, wording or structure changed.

## Older entries

Entries before 2026-12-26 are in [`docs/changelog/`](docs/changelog/README.md).
