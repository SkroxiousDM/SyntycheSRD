# Changelog

All notable changes to Syntyche will be documented here.

Format loosely based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). Dates are ISO 8601 (YYYY-MM-DD).

## [Unreleased]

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
- **Still to come:** the design notes.

### Changed — Character sheet armour and load (2026-12-27)

Part 4 of the adversary rework ([Issue #44](https://github.com/SkroxiousDM/SyntycheSRD/issues/44)). All numbers are PLAYTEST and haven't been simulated.

- **Character sheet:** heavy armour shows −1 Mētis Edge for Effort and Resistance, and the load line shows that it stacks with *Heavy load*.
- **Still to come:** the checklist and design notes.

### Changed — Blank adversary card (2026-12-27)

Part 4 of the adversary rework ([Issue #44](https://github.com/SkroxiousDM/SyntycheSRD/issues/44)).

- **Blank card:** added *Cornered* and *Desperate* boxes and a *Strong in* / *Poor in* line; removed Threat and Guard.
- **Printable Game Aids:** removed the note that Threat equals Grit.
- **Still to come:** the character sheet, checklist and design notes.

### Changed — Player conflict sheet and glossary (2026-12-27)

Part 4 of the adversary rework ([Issue #44](https://github.com/SkroxiousDM/SyntycheSRD/issues/44)). All numbers are PLAYTEST and haven't been simulated.

- **Player conflict sheet:** Guard removed; Disarm includes shields and never works on worn armour.
- **Glossary:** updated Adversary, Disarm, Disposition, Grit and Phased boss; removed Guard and Threat; added Cornered, Escort and Paramount limits.
- **Still to come:** the character sheet, blank card, checklist and design notes.

### Changed — Limits and armour (2026-12-27)

Part 3 of the adversary rework ([Issue #44](https://github.com/SkroxiousDM/SyntycheSRD/issues/44)). All numbers are PLAYTEST and haven't been simulated.

- **Guard** (Core Rules §2, §10; Running Syntyche §6.8): removed from the rules text. Independent actions use Standard 15.
- **Paramount limits** (Running Syntyche §3; pointer in Core Rules §10.13): a win can drive a Paramount adversary off and gain concessions, but can't kill or capture it, or make it give up its Wants, unless the PCs know a weakness and have a means to use it.
- **Heavy armour** (Generic Playbooks §2.1, §2.3): gives −1 Mētis Edge for Effort and Resistance, and now stacks with *Heavy load*.
- **Disarm** (Core Rules §10; Running Syntyche §3): lasts for the rest of the conflict, including against power tags, and can't disable worn armour.
- **Still to come:** the glossary, quick reference sheets, character sheet, blank card, checklist and design notes.

### Changed — Bosses and escorts (2026-12-27)

Part 2 of the adversary rework ([Issue #44](https://github.com/SkroxiousDM/SyntycheSRD/issues/44)). All numbers are PLAYTEST and haven't been simulated.

- **Bosses** (Running Syntyche §9.1, §9.2): Established adversaries can now be Phased Bosses. A boss side divides its Disposition into shares, with its own turn, recovery, area and reinforcement rules. Any exit strikes that participant's share.
- **Cornered** (§9): the Half phase is renamed. It also triggers when every escort is cleared.
- **Reinforcements** (Core Rules §9, §10.10; Running Syntyche §6.5): each adds 1 to current Disposition and costs 1, 2 or 3 Woe by Rank. Hired Guns, House Guard Bands and the Hound Pack now cost 1 Woe.
- **Exceptions for boss sides** noted in Core Rules §6.4, §10.10 and §10.17.
- **Example Exchange** (§9.9): rewritten with the Bounty Veteran as a boss in a Deadly fight.
- **Still to come:** Paramount limits, other mentions of Guard and Threat, the glossary, checklist, blank card, quick reference sheets and design notes.

### Changed — Building adversaries: new starting Disposition, tags and difficulty (2026-12-26)

Part 1 of the adversary rework ([Issue #44](https://github.com/SkroxiousDM/SyntycheSRD/issues/44)). All numbers are PLAYTEST and haven't been simulated.

- **The card** (Running Syntyche §2): Guard and Threat are gone. *Strong in* and *Poor in* name the conflict types where the adversary's Disposition value is 2 × Grit, or half Grit rounded up. Any other type uses Grit.
- **Rank** (§3): ratings follow one formula, and every minion group uses the same card numbers. Great and Paramount adversaries can be strong in two types. Armour comes from gear, to a maximum of 2. Rank no longer limits power tags.
- **Tags** (§1, §3): each relevant power tag gives +1 Tag Power, to a maximum of +2 per action, and +1 starting Disposition. Suppressing a tag removes both. Role and Special Power counts towards the maximum, except Heavy Hitter and Savage Bite (§4), which don't stack with each other.
- **Setup** (§6.1): a side starts at its highest participant value, +1 per other participant and +1 per relevant power tag on that participant. Grit is no longer added up.
- **Encounter Difficulty** (§5, was Encounter Budget): compare the side's starting Disposition with the party's expected start. This replaces the Threat budget.
- **Minion Bodies** (§6.6): Bodies don't change Grit or starting ratings.
- **Templates** (§8): all eight cards updated, and set slightly closer together so they still fit one page.
- **Still to come:** bosses and escorts, reinforcements, Paramount limits, other mentions of Guard and Threat, the §9.8 example, the glossary, the blank card and the quick reference sheets.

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

### Added — Teaching-first structure design note (2026-12-25)

- Added `docs/design/Rules Audit/simplicity-flow/teaching-first-structure-notes.md`: a proposal for a visual primer, reading guidance, page-aware references and a task-based lookup in the Core Rules. Proposal only; no rules, wording or structure changed.

### Fixed — Print PDF too large to upload (2026-12-25)

- The print edition grew to about 48 MB with the new art, and GitHub refused the upload, so the PDF in `pdf/` stopped updating after pictures 43–67 were added.
- `scripts/commit_signed.py` now sends files over 30 MB with git push, on a temporary branch that it deletes afterwards. GitHub still signs the commit on `main`.
- No wording, rule, layout or picture changed.

### Changed — Hatching instead of grey wash in twelve pictures (2026-12-25)

- Pictures 28, 31 and 36 in `docs/2d12System/art/` are redrawn with hatching and stippling in place of grey wash. The compositions are unchanged.
- Pictures 06, 13, 25, 26 and 40 are cleaned up to remove faint grey and tinted paper. The drawings are unchanged.
- The generic Adept, Bellator, Explorator and Furcifer portraits are redrawn the same way, to match the Savant and Interlocutor. Poses, clothing and gear are unchanged, except that the Bellator's shield no longer has dark stains.
- File names are the same, so no layout changed. No wording or rule changed. The print edition stays at 200 pages.

### Added — Art for every remaining placeholder (2026-12-25)

- Pictures 43–67 in `docs/2d12System/art/` replace the last 25 art placeholders: Core Rules §2–§14, Optional Modules, Adversaries, Descriptors, Equipment Rules, the Bellator, Furcifer, Savant, Interlocutor and Explorator equipment pages, the Focuses Made a Bargain With Something Old and Is More Than Human, and the Glossary.
- The pictures are AI-generated in black ink, with hatching and stippling instead of grey wash. Each has a PNG original and the JPG used in the book.
- No wording or rule changed. The print edition stays at 200 pages.

### Changed — Shorter art prompts file, with the last two Focuses added (2026-12-25)

- Prompts 66 and 67 in `docs/2d12System/art/2d12-art-prompts.md` cover Made a Bargain With Something Old and Is More Than Human. Every art placeholder in the core book now has a prompt.
- The prompts file now lists all 67 subjects in one table, with the shared style text once at the top. No subject changed.
- No wording, rule or layout changed.

### Changed — Art placeholders beside short columns (2026-12-25)

- Three gaps in the middle of a page now have a labelled art placeholder: beside Core Rules §10.16, under §12.4, and beside the end of Adversaries §5.
- `art-fill` in `docs/2d12System/common.typ` takes an optional `height`, with a match in `web/common.typ`, so a box can fill a short column when another section follows on the page.
- Prompts 63–65 for the new pieces are in `docs/2d12System/art/2d12-art-prompts.md`.
- No wording or rule changed. The print edition stays at 200 pages.

### Changed — Art placeholders in the print edition (2026-12-24)

- Twenty large blank areas in the core book now have a labelled art placeholder: eleven in Core Rules and Optional Modules, one each in Adversaries, Descriptors and the Glossary, and one each in Equipment Rules and the Bellator, Furcifer, Savant, Interlocutor and Explorator equipment pages.
- Placeholders now print, and each box covers the whole space its picture will fill. `art-fill` in `docs/2d12System/common.typ` changed. The web edition shows each one as a note.
- Adversaries, §7.15. The war-band leader picture was hidden for lack of room. It now shares a page with the palisade picture.
- Prompts 43–62 for the new pieces are in `docs/2d12System/art/2d12-art-prompts.md`.
- No wording or rule changed. The print edition stays at 200 pages.

### Changed — Four Descriptors on every page (2026-12-24)

- Generic Descriptors, §3. The bullets are slightly closer together, so all 24 Descriptors fit on six pages, four to a page. Weathered no longer sits alone on a seventh.
- The chapter's closing picture now fills the space under the §2 Quick Reference table, in the PDF and the web edition.
- No wording or rule changed.

### Changed — Focus art moved to the top right (2026-12-24)

- Generic Focuses, §3–§8. Each Focus now shows its own square picture at the top right, inside the margins, with the heading, quote, PC link and tags to its left and the abilities table underneath. The pictures at the bottom of those pages are gone. The closing picture is unchanged.
- Made a Bargain With Something Old and Is More Than Human have no art yet. The PDF shows a square placeholder, in print too, and the web edition shows a note.
- Never Leaves Anyone Behind: the second tag's text is now indented like the others.
- New helper `focus-art-side` in `docs/2d12System/common.typ`, with a matching one in `web/common.typ`. No wording or rule changed.

### Fixed — Web edition: apostrophes in plural possessives (2026-12-23)

- Core rulebook web edition only. "Players' Turn" and similar phrases showed a closing double quotation mark instead of an apostrophe, and "'s" after a section reference showed an opening one. `web/build_html.py` now writes them as apostrophes. The Typst source and the PDF are unchanged.

### Changed — Web edition uses the book fonts (2026-12-23)

- The website now loads Cinzel and EB Garamond itself, so the web edition matches the PDF fonts on every device. Titles, headings and table headings use Cinzel. Body text, menus and contents lists use EB Garamond.
- The change is in the website repository. No rulebook source or rule changed.

### Fixed — Combining Modules: split bullet (2026-12-23)

- In Optional Modules, Combining Modules, the "Downtime with Factions" bullet broke in two at a column break. The web edition now shows it as one bullet, and the PDF indents the second half to match. The words are unchanged.

### Changed — Print layout is now the default (2026-12-23)

- `print-mode` in `docs/2d12System/common.typ` is now on by default. Pass `--input print=false` for the colour layout.
- A plain compile now uses the original art. `scripts/build-print-pdf.sh` passes the new `--input grey-art=true` to use its greyscale copies, so the published rulebook looks the same.
- The two player quick reference sheets are now greyscale on white, with the same light grey bars as in Appendix C. The published character sheet was already greyscale.
- README, Building the PDFs, covers the new default. No rule changed.

### Fixed — Straight and reversed quotation marks (2026-12-23)

- Quotation marks and apostrophes in the rulebook are now curly throughout. 283 of them were escaped in the source, so they showed as straight marks in the PDF and the web edition.
- "Shove ’Em Off" now starts with an apostrophe, not an opening quotation mark.
- The Glossary terms "GM’s Turn" and "Players’ Turn" have curly apostrophes too.
- No wording or rule changed.

### Removed — Colour core rulebook PDF (2026-12-23)

- Removed `pdf/the-2d12-system-v2-core-rulebook.pdf` and the *Build core rulebook* workflow that made it. The A4 print edition, `pdf/the-2d12-system-v2-core-rulebook-print-a4.pdf`, is now the only published PDF of the core rulebook.
- The web edition, README and CONTRIBUTING now point to the print edition.
- The colour layout stays in the Typst source, so a colour copy can still be built by hand (see README, Building the PDFs). The character sheet and quick reference sheets are unchanged.
- No rule changed.

### Fixed — Table headings that touched or overlapped (2026-12-23)

- Cinzel is wider than the old heading font, so some table headings ran into each other. Columns are wider in Core Rules §2.2, §2.6 and §3, Modules A, B, C, D, E and G, the playbook equipment tables and the Conflicts quick reference sheet.
- The Difficulty table on the Core Resolution quick reference sheet now has two pairs of columns instead of four. Its numbers are unchanged.
- No rule changed.

### Fixed — Web edition: "&" in contents lists (2026-12-23)

- Core rulebook web edition only. Headings with "&" showed as `&amp;` in the contents page and the "In this chapter" lists, such as Module B, The Grind & Travel. `web/build_html.py` now escapes them once. Links, the Typst source and the PDF are unchanged.

### Changed — Heading font is now Cinzel (2026-12-23)

- Headings and display type in the core rulebook, character sheet and quick reference sheets are set in Cinzel instead of Source Sans 3. Body text stays in EB Garamond.
- The PDF workflows now download Cinzel. Until this fix, they fell back to Libertinus Serif for headings.
- The credits page, README, CONTRIBUTING and source file notes name the new font.
- No rule changed.

### Changed — Cyphers renamed Boons (2026-12-23)

- Module A is now Boons & Artifacts. "Cypher" is now "Boon" and "Cypher Limit" is now "Boon Limit" throughout the core rulebook and the character sheet, always capitalized: Introduction, Recovery, Design Notes, Optional Modules, Modules A and D, Savant, Knowledge Focuses, Glossary and character sheet.
- The Glossary entries Boon and Boon Limit move to B.
- `chapter-3-module-a-cyphers-and-artifacts.typ` is now `chapter-3-module-a-boons-and-artifacts.typ`, and the label `<mod-cyphers>` is now `<mod-boons>`. In the web edition, links to the old Module A headings change.
- Credits to the Cypher System are unchanged. Older entries, design notes and playtest files keep the old term.
- No rule changed. Setting books that mention cyphers need the same rename. Notes: `docs/design/Rules Audit/simplicity-flow/boons-rename-notes.md`.

### Fixed — Web edition: bold Glossary terms (2026-12-22)

- Core rulebook web edition only. `web/build_html.py` now wraps each Glossary (Appendix B) defined term in bold, as in the PDF. The Typst source and the PDF are unchanged.

### Changed — Picture 38, Savant and Interlocutor art redrawn (2026-12-22)

- Redrew the scholar and carved tablet at the end of the Focus *Remembers What Was Forgotten*. The old picture looked too photographic beside the rest of the art. The scholar is still the Savant, and matches his new portrait.
- Redrew the Savant and Interlocutor playbook portraits.
- All three are pen and ink, matching the line work of the whispering broker in the Social Focuses (picture 39).

### Fixed — Closing art in the web edition (2026-12-22)

- The web edition now shows the six closing illustrations it was missing: one each at the end of Optional Modules, Adversaries, Generic Descriptors, Generic Playbooks and Generic Focuses, and the closing vignette at the bottom of the contents page.

### Changed — "Version 2" label removed (2026-12-22)

- Removed "Version 2" from the rulebook cover, credits and PDF title, the character sheet, quick reference sheets, blank adversary cards, web edition and README.
- File names keep `v2` so links and builds keep working. Older entries, design notes and playtest files are unchanged.
- No rule changed.

### Changed — Signed PDF updates (2026-12-22)

- Commits that the four PDF workflows make on `main` are now signed by GitHub. The new script is `scripts/commit_signed.py`.
- A PDF update no longer fails when another change reaches `main` during the build. It is added on top of that change.

### Changed — Signed web edition updates (2026-12-22)

- Commits that the web edition workflow sends to the site are now signed by GitHub, so its pull requests meet the site's signed-commit rule. The new script is `web/push_signed.py`.

### Changed — Repository links (2026-12-22)

- The licence credit line, web edition links and web edition workflow now use the new repository name, `SyntycheSRD`.

### Changed — Module C.7 labels (2026-12-22)

- C.7 is now **Session Zero: Shared Ties**. The map, entry types, steps and advice have new names, and letters replace the shapes. Object and Place share a letter, so the rule against repeating a type works as before. No procedure changed.
- Updated the matching references in C.8, E.1A and the Glossary (*Ties map*, formerly *Entanglements*).
- Reworded the steps in C.8 and E.1A that closely followed *Situations for Tabletop Roleplaying*. No procedure changed.

### Fixed — Module count in the Introduction (2026-12-22)

- Chapter I now says nine optional modules and lists Modules G, H and I.

### Fixed — Overprinted cypher table (2026-12-22)

- Module A now starts on a new page, so the last rows of the sample cypher table no longer print over each other.

### Changed — SRD licence and source credits (2026-12-22)

- The core rulebook's text and art, character sheet, quick reference sheets and blank adversary cards are now released as the **Syntyche SRD** under CC BY 4.0. Design notes, playtest material and code are not covered. The full text is in `LICENSE`.
- Credited *Entanglements* by Ewen Cluney as the source of Module C.7, and named Levi Kornelsen as the author of *Situations for Tabletop Roleplaying*, with the permission note and link its 2022a edition asks for.

### Changed — The game is now Syntyche (2026-12-22)

- The game, formerly *The 2d12 System*, is now **Syntyche** (SIN-tih-kee), a 2d12 roleplaying system: rulebook cover, credits, introduction, running heads, character sheet, quick reference sheets, blank adversary cards, web edition, README, CONTRIBUTING and STYLE-GUIDE.
- The cover, credits, Introduction and README give the pronunciation, and the cover and credits add the subtitle *A 2d12 roleplaying system*.
- File and folder names (`docs/2d12System/`, `the-2d12-system-v2-core-rulebook.*`) are unchanged so links and builds keep working. Older entries and design notes keep the old name.
- No rule changed. The roll is still 2d12 + Skill + Modifiers vs. Difficulty.

### Changed — Core-only repository (2026-12-22)

- This repository now holds only the core rulebook, its sheets, art, web edition, core design notes and playtest engine. Settings, adventures, early drafts and the Version 1 archive are kept separately, along with the changelog entries that cover only them and all entries through 2026-10-30.
- The Git history starts fresh here. Commit hashes and pull request numbers in older entries and design notes refer to the earlier repository.
- No rule changed. README, CONTRIBUTING, the playtest feedback form and the encounter recalibration template no longer refer to moved files.

### Added — Core Rulebook art 33–42: Focuses (2026-12-22)

- `docs/2d12System/art/`: added ten AI-generated illustrations, each as `.png` and `.jpg`, for the ten Focuses placeholders that had no art: Combat (33, 34), Stealth and Precision (35, 36), Knowledge (37, 38), Social (39, 40) and Wilderness (41, 42). Six show playbook characters: the Bellator (33), Furcifer (35, 36), Savant (38), Interlocutor (39) and Explorator (41).
- `docs/2d12System/art/2d12-art-prompts.md`: added prompts 33–42. The intro now says 42 placeholders.
- `chapter-6.3` to `chapter-6.7`: the ten `art-fill` calls now use the `.jpg` files. Two briefs changed to match the art: the safe is now a strongbox and the vehicle a wagon.
- Art shows only where 6 cm or more of the page is free. **39 shows in neither PDF**, and 40 shows in the screen edition only. The other eight show in both.
- Corrected the "Core Rulebook artwork wiring" entry below, which listed only two of the ten placeholders.
- No rules change. Both editions build locally with Typst 0.15.0, and their page counts are unchanged (188 screen, 204 print). CI rebuilds the PDFs on `main`.

### Changed — Core Rulebook art 06: rounded ears (2026-12-22)

- `docs/2d12System/art/06-focuses-intro.png` and `.jpg`: the portraits with the quill and the sun shield now have ordinary human ears instead of pointed ones. Only the ears and the hair and background right around them changed, using AI image editing. The file name is the same, so no Typst source changed.
- No rules change. Both editions build locally with Typst 0.15.0. CI rebuilds the PDFs on `main`.

### Fixed — Stray hyphens in seven ability names (2026-12-22)

- `docs/2d12System/chapter-6.3-combat-focuses.typ`: "Unbreak-able Line" is now "Unbreakable Line".
- `docs/2d12System/chapter-6.4-stealth-and-precision-focuses.typ`: "Over-watch" is now "Overwatch" and "Contin-gency" is now "Contingency".
- `docs/2d12System/chapter-6.5-knowledge-focuses.typ`: "Master-work" is now "Masterwork", "Interro-gator" is now "Interrogator" and "Recon-struction" is now "Reconstruction".
- `docs/2d12System/chapter-6.8-weird-focuses.typ`: "Unshake-able" is now "Unshakeable".
- No rules change. The screen and print editions build locally with Typst 0.15.0. CI rebuilds the PDFs on `main`.

### Changed — Core Rulebook art 03: playbook characters at the table (2026-12-22)

- `docs/2d12System/art/03-core_rules-example_of_play.png` and `.jpg`: the four players are now the Bellator, Savant, Interlocutor and Explorator from `art/playbooks/generic/`, in new poses. The image is AI-generated.
- The room, table, miniatures and corrected dice keep their places. The file name is the same, so no Typst source changed.
- No rules change. Both editions build locally with Typst 0.15.0. CI rebuilds the PDFs on `main`.

### Fixed — Core Rulebook dice in art 01, 03 and 26 (2026-12-22)

- `docs/2d12System/art/`: redrew the dice in `01-core_rules-resolution`, `03-core_rules-example_of_play` and `26-appendix_a-quick_reference` (`.png` and `.jpg`). Each die is now a true twelve-sided die with pentagon faces, no repeated numbers and opposite faces adding up to 13.
- Only the dice and the small areas around them changed. File names are the same, so no Typst source changed. This covers the art 01 and 26 redraw noted under "Core Rulebook artwork wiring" below, for the dice only.
- No rules change. Both editions build locally with Typst 0.15.0. CI rebuilds the PDFs on `main`.

### Added — Core Rulebook art 27, 28, 29, 31 and 32 (2026-12-22)

- `docs/2d12System/art/`: added AI-generated illustrations, each as `.png` and `.jpg`, for art prompts 27 (field kit), 28 (adversary in the doorway, with the six playbook characters), 29 (six faces), 31 (hands at work) and 32 (two dice). With art 30, prompts 27–32 all have art.
- `docs/2d12System/the-2d12-system-v2-core-rulebook.typ`: the five matching `art-fill` calls now use the `.jpg` files.
- Art shows only where 4.5 cm or more of the page is free. At the current layout, 28 and 32 show in both editions, 27 in the screen edition only and 29 in the print edition only. **31 shows in neither PDF**: the Generic Focuses chapter ends with under 2 cm free.
- No rules change. Both editions build locally with Typst 0.15.0, and their page counts are unchanged (188 screen, 204 print). CI rebuilds the PDFs on `main`.

### Added — Core Rulebook art 30: Generic Playbooks campfire (2026-12-22)

- `docs/2d12System/art/30-generic_playbooks-closing_fill.png` and `.jpg`: added the AI-generated illustration for art prompt 30, the closing fill after Generic Playbooks. It shows the six playbook characters from `art/playbooks/generic/` sharing one map around a campfire.
- `docs/2d12System/the-2d12-system-v2-core-rulebook.typ`: the `art-fill` call after Generic Playbooks now uses the `.jpg`. Its minimum free height is 4 cm instead of the default 4.5 cm, because the screen edition has just under 4.5 cm free there. The image prints about 4.3 cm tall in the screen edition and about 8.9 cm in the print edition.
- Not changed: the shared `art-fill` helper.
- No rules change. Both editions build locally with Typst 0.15.0, and the screen edition's text and page count are unchanged. CI rebuilds the PDFs on `main`.

### Added — Core Rulebook art prompts 27–32 (2026-12-22)

- `docs/2d12System/art/2d12-art-prompts.md`: added prompts 27–32 for the six chapter-end `art-fill` placeholders in `the-2d12-system-v2-core-rulebook.typ` that have no image yet: after Optional Modules, Adversaries, Generic Descriptors, Generic Playbooks and Generic Focuses, plus the closing vignette above the end mark. Each prompt uses the placeholder's existing brief followed by the shared style block. The intro now says 32 placeholders.
- Not changed: the six `art-fill` calls in the rulebook entry file, the shared style block, the negative prompt and prompts 1–26. No art was generated, so the six calls still draw a screen-only placeholder and are omitted from the print edition.
- No rules change. Not built; no Typst source changed. CI rebuilds the PDFs on `main`.

### Fixed — Web edition: one paragraph per Glossary entry (2026-12-22)

- Core rulebook web edition only. `web/build_html.py` now puts each Glossary (Appendix B) entry in its own paragraph. The Typst source and the PDF are unchanged.

### Fixed — Core Rulebook artwork wiring (2026-12-22)

- `chapter-6-focuses.typ`: the Focuses intro art call (art 05) was malformed and would not compile. It now names `05-focuses-intro.jpg` and carries its brief.
- `chapter-2.10-area-and-limits.typ`, `chapter-5.5-savant.typ`, `chapter-6.3-combat-focuses.typ`: art 02, 04 and 07 now point to the `.jpg` versions, like the other 23. All 26 art calls use `.jpg`.
- `common.typ`: `art-fill` now passes its brief to the image as plain text for the alt text, because Typst rejects content there. `_plain-text` moved above `art-fill`; its body is unchanged. No visible change beyond images with `file:` compiling.
- Not changed: ten placeholders in the Focuses chapters (6.3–6.7, two each) stay screen-only, with no art. An earlier version of this entry listed only the two in 6.3; art 33–42 now fill all ten. Art 01 and 26 still need to be redrawn. The core PDF builds locally; CI rebuilds it on `main`.
- 
### Fixed — Web edition build (2026-12-17)

- `web/build_html.py`: chapter references (`@chapter-descriptors[Chapter]` and the other two Step 5 links) now read "Chapter V" and link to the chapter page. The web `chapter()` accepts `ref-label`.
- The web build had been failing on Appendix C (Printable Game Aids) and the Author's Note, which Pandoc can't read. Both are now left out of the web edition and stay PDF-only.
- Built locally with Pandoc 3.7.0.2; the unit tests pass.

### Changed — Core Rules §3: Step 5 links to the character-option chapters (2026-12-16)

- Character Creation at a Glance, step 5 (`chapter-2.3-character-creation.typ`): Descriptor, Playbook and Focus now point to Chapter V, Chapter VI and Chapter VII. The link to §3.1 is removed from that step.
- `chapter()` in `common.typ` takes an optional `ref-label`; the Descriptors, Playbooks and Focuses chapters set `chapter-descriptors`, `chapter-playbooks` and `chapter-focuses`. No visible change to the chapter pages. Compiled with Typst 0.15.0 (without the book fonts); CI rebuilds the PDF.

### Removed — US Letter paper size from the print edition and character sheet (2026-12-15)

- The print edition is A4 only. Removed the US Letter build from `scripts/build-print-pdf.sh` (the paper argument now accepts only `a4` and defaults to it) and `build-core-print.yml`, and the Letter-only 92% scaling of the quick reference sheets in `qr-sheet-style.typ`. `print-paper` in `common.typ` is always `a4`.
- CI now writes only `pdf/the-2d12-system-v2-core-rulebook-print-a4.pdf` and deletes the old `pdf/the-2d12-system-v2-core-rulebook-print.pdf` on its next run.
- The standalone generic character sheet (`generic-character-sheet.typ`) is now A4 instead of US Letter. It is still two pages and no content changed.

### Added — Core Rulebook print edition (2026-12-15)

- New print-friendly build of the core rulebook from the same Typst source, switched on with `--input print=true` (`print-mode` in `docs/2d12System/common.typ`). Greyscale palette on white paper; the cover, chapter dividers and sidebars drop their dark fills; table headers use a light grey fill with dark text; art placeholders are omitted; playbook art is lightened greyscale.
- Duplex layout: inside margin 24 mm, outside 14 mm, and each chapter divider opens on a right-hand page. A blank inside-front-cover page follows the cover, so the credits open on a right-hand page, and blank pages at the end bring the page count to a multiple of 4 for booklet printing. Paper is A4.
- New `scripts/build-print-pdf.sh` makes the greyscale art copies in `build/print-art/` and compiles the PDF. New workflow `build-core-print.yml` writes `pdf/the-2d12-system-v2-core-rulebook-print.pdf` and `-print-a4.pdf` after a merge. New `.gitignore` for `build/`.
- Appendix C is renamed Printable Game Aids (`chapter-9-appendix-c-printable-game-aids.typ`, was `chapter-9-appendix-c-blank-adversary-cards.typ`) and now holds, in both editions: the generic character sheet (2 pages), the two one-page player quick reference sheets (The Core Resolution Roll, Scripted Conflicts) and the four blank adversary cards on one portrait page in a 2 × 2 grid. In the print edition each aid starts on a right-hand page, so the sheets print double-sided.
- The character sheet's pages moved to `generic-character-sheet-pages.typ` as a function, so the book can embed them in its own palette and fonts. `generic-character-sheet.typ` still builds the standalone sheet. The quick reference sheets are functions in the same way. The standalone sheets render unchanged; the standalone `blank-adversary-cards.typ` sheet stays A4 landscape.
- The Author's note no longer has a chapter divider page. It opens on an ordinary page under its own heading with no running header.
- No rules change. Apart from Appendix C and the Author's note, the screen edition's text and layout are unchanged.
### Fixed — Core Rulebook Table First-Column Overflow (2026-12-15)

- Widened the first columns of three tables in `chapter-5-playbooks.typ` so their text no longer runs into the next column: What a Playbook Gives You (§1.1, 17% to 23%), Rules References Used in Abilities (§1.3, 14% to 22%) and Load (§2.1, 9% to 14%).
- Started Weal and Woe (§9) on a new page in `chapter-2.9-weal-and-woe.typ`. At the foot of a page, the last Weal row overlapped the row above and the footer. No rule text changed.

### Added — Core Rulebook Appendix C, Blank Adversary Cards (2026-12-11)

- New Appendix C in the core rulebook, after Appendix B (Glossary): a divider page and one A4 landscape page with four blank adversary cards (`docs/2d12System/chapter-9-appendix-c-blank-adversary-cards.typ`, section *Four Cards*, label `<app-blank-adversary-cards>`).
- New standalone sheet `docs/2d12System/blank-adversary-cards.typ`: the same four cards on one A4 landscape page, styled like the generic character sheet.
- Both use the shared card in `docs/2d12System/blank-adversary-card.typ`. Each card follows Adversaries §2, The Card: Name, Threat, Kind, Rank and Role; boxes for Grit, Guard, Shrugs / Bodies and Armour; boxes for Attack, Defend, Feint, Maneuver and Other; and write-on lines for Harm, Power, Weakness, Kind traits, Role trait, Specials, Tell and Wants.
- No rules change.

### Added — Player quick reference sheets (2026-12-11)

- Two new one-page A4 player sheets for The 2d12 System core rulebook, separate from Appendix A (Quick Reference). They cover the main flow of play only and leave out GM-only material.
- `docs/2d12System/qr-sheet-core-resolution.typ`: the Core Rules §2 action sequence, modifiers, Difficulty ladder, odds, bonus dice and Effort, outcomes and Power, Effect prices (§5), Weal spends (§9.1) and complication responses with Resistance (§2.6, §6).
- `docs/2d12System/qr-sheet-conflicts.typ`: Core Rules §§10.1–10.13 from setup to compromise: conflict types, setup and Superiority, scripting and rotation, action interactions, Power spending, conflict limits, accepting injury, defeat, compromise and concession.
- `docs/2d12System/qr-sheet-style.typ` holds the shared page style, using the rulebook palette and fonts from `common.typ`.
- New workflow `build-quick-reference-sheets.yml` builds both sheets into `pdf/` on `main`. CONTRIBUTING's What CI does table lists it.
- No rules changed. Two Playtest Values are marked on the sheets: Woe-bought bonus dice and one pending Gain Position per side. Rule changes to §2, §5, §6, §9.1 or §§10.1–10.13 now need these sheets updated too.

### Changed — CONTRIBUTING brought up to date (2026-12-11)

- Submitting a Change: contributors check layout locally but no longer commit PDFs. A new What CI does section lists the five workflows, the `[skip ci]` PDF commits on `main` and the web edition PR to SkroxiousDM/SkroxiousDM.
- Where Things Live now covers the split chapter files, both character sheets (fixing the old character-sheet path), `docs/playtest/`, `docs/Playtest tools.md`, the drafts folder and `web/`. `pdf/` is marked as CI-only.
- Commit scopes added: `playtest`, `web` and `ci`. Modules use `core`.
- A new Optional Modules section covers file naming, the next free letter, the Optional Modules chapter updates, PLAYTEST marking, design notes, feature branches and the CHANGELOG entry format.
- A new AI editors section: agree the scope, get approval before changing the repository, decide design flags one at a time, and make one commit per changed file in multi-file passes. The one-commit-per-file rule also applies to everyone in step 5.
- When a change ripples: the search now includes both character sheets, the modules, the one-shots and the setting Markdown files.
- File size and splitting large files: a new 12-step procedure for splitting a file over 28,000 bytes. It covers finding large files, choosing split points and names, moving text unchanged, `#include` and Markdown index files, comparing before and after builds with `pdftotext`, one commit per file in a build-safe order, and the CHANGELOG entry and PR.

### Added — Module H: True Names (2026-12-11)

- New optional module, Core Rules Module H, for use with Module G (Spellcraft). A True Name is a one-sentence statement of a creature's central truth, usually beginning "I always" and running 1d6+2 words. It is recorded like a Truth about its owner but adds nothing to rolls, and it is never a core clue.
- Words are learned through Module F Insight (a Probe or Buy can give a Word), through a Name-Divining spell, or placed by the GM in sources, bargains and dangerous places.
- Guessing and commanding are Name spells under Module G casting. A guess is Standard 15 with 1 word missing, Hard 18 with 2, and Formidable 21 with 3 or more. A command needs a fully known name, which acts as a Taglock that isn't used up; a command related to the sentence is one step easier (−3 to the Difficulty).
- Exposure is defined only in H.4, not added to the Module G danger table. The GM names it in addition to the listed dangers. It is an ordinary complication: minor (the owner senses it is being named), moderate (the owner learns 1 word of the caster's name) or major (2 words). It counts as backlash under Module G's optional Corruption cost.
- Sharpening: when the owner obeys a command unrelated to its sentence, the GM adds a limitation of 1d6 words. The caster must relearn the name before commanding again, and Weal and Woe can't buy it.
- Optional Modules chapter: blurb, Combining Modules, Sources and includes updated. Adapted from "True Names in Elf Games" by W. F. Smith.
- Marked PLAYTEST (guess Difficulties, the related-command step and the Exposure severities). Not built or rendered; CI rebuilds the PDFs on `main`.
- Review notes: `docs/design/Rules Audit/simplicity-flow/true-names-pass1-notes.md`.

### Added — Module G: Spellcraft (2026-12-10)

- New optional module, Core Rules Module G. Spells combine an Element, an Art and a Conduit, adapted from *Witchery* (2022). Arts limit which existing Effects a spell can buy; no new Effects are added.
- Casting costs 1 Pneuma and rolls Arcana. Difficulty uses the Adept working table, the spell's Element supplies Tag Power, and any complication is a backlash drawn from a named danger.
- A session-zero Magic Truth sets spells' Risky rating (not Risky to Risky 3). Rotes cast as written add one free bonus die, like a Specialisation, within the +2 cap.
- Spellcraft replaces the Arcana Adept's Domain; spells count as workings for Adept abilities. Adds Witch Talent and optional Corruption (a double-sided corruption tag at 3 boxes, a Pneuma Scar at 6), Debt and Blood Price costs.
- Optional Modules chapter: blurb, Combining Modules and Sources updated, and Module G included.
- Marked PLAYTEST. Built locally to check layout; PDF not committed (CI rebuilds on `main`).

### Changed — Module C.5 and E.1A: World Turn outcomes and pacing (2026-11-26)

- C.5: World Turns use the Complication die and the core outcomes. A Success with Complication now generates full success Power, not Tag Power only. A Success with Complication or Failure with Complication gives a concrete setback appropriate to the action, resolved narratively; Woe buyoff, mitigation and Resistance don't apply off-screen. A failure generates no Power.
- C.5 pacing guide: a +2 faction now fills a 12-segment Site Truth clock in about 12 World Turns with no relevant asset tag, 8 with one and 6 with two (was 12, 7 and 5). Figures count matching dice as a Critical Success (+1 Power) and discard overflow.
- E.1A: the pacing note and table are recomputed on the same basis, so the +2 row and the C.5 guide agree.
- Not yet built or rendered.

### Fixed — Clean Getaway's free question is situational only (2026-11-22)

- Always Has an Escape Plan, Clean Getaway: the free Discover question covers the pursuers' route, method, or a present opening in the pursuit, and never reveals a weakness tag. A useful opening can be recorded as a Truth.
- Rebuilt core rulebook PDF.

### Changed — Bane applies once per scene (2026-11-22)

- Hunts the Things in the Dark, Bane: the extra Disposition or status tier now applies once per scene, to the first successful exploiting Attack. The weakness's own +1 Power applies as normal, and the free extra Discover rider is unchanged. Offsets weaknesses now supplying Power outside the tag cap.
- Rebuilt core rulebook PDF.

### Changed — Adversaries: Discovered weaknesses supply Power (2026-11-22)

- A Discovered weakness supplies +1 Power to a PC action that exploits it, outside the +2 Tag Power cap and on the same outcomes as Tag Power. Each exploited weakness adds +1. It lasts while the PCs know it and the fiction hasn't changed.
- Rebuilt core rulebook PDF.

### Changed — Adversaries: flat Tag Power and ratings without tags (2026-11-22)

- Adversary ratings no longer include tags: every Rank's Best / Fair / Weak drops by 2, and all eight template cards are updated. The starting-PC benchmark is now +4 (top skill), so versus odds are unchanged.
- Adversaries have a flat Tag Power of 1 wherever the core adds Tag Power: a win gives 2 Power plus margin, Success at a Cost gives 1.
- Suppressing a power tag removes that Tag Power for the scene on actions the tag explained (or switches off the Special it powers).
- A Discovered weakness no longer gives +1 on the roll (see the next entry for its replacement).
- Passive opposition is now 14 + rating, keeping the same Difficulties.
- Rebuilt core rulebook PDF.

### Changed — Module C: faction assets are asset tags (2026-11-21)

- C.8: a faction's obvious and less obvious assets are written as asset tags; together they still set its rating.
- C.5: World Turns use the core outcomes. Each relevant asset tag supplies +1 Power (max +2) and adds nothing to the roll; Success at a Cost gives only Tag Power. Adds a pacing guide for the 12- and 16-segment clocks.
- Rebuilt core rulebook PDF.

### Fixed — Weird Focus scope references use scope names (2026-11-21)

- Made a Bargain With Something Old: Patron's Gift permits Minor and Significant scope, Greater Gift permits up to Spectacular, and Ally Beyond grants a World-shaking favour, matching the Adept scope table instead of Difficulty names. Scope reach is unchanged.
- Rebuilt core rulebook PDF.

### Changed — Adept Ritual feeds Site and Region Truth clocks (2026-11-21)

- Ritual no longer creates Site or Region Truths by itself. For a lasting change, ritual Power buys Advance on that Truth's C.6 clock (12 segments for a Site, 16 for a Region).
- Ritual clock sizes now use the scope names: 4 for Dramatic or lower, 8 for Spectacular, 12 for World-shaking. Ascendant and Borrowed Might (Weird Focus) likewise say World-shaking instead of Heroic-scope.
- Rebuilt core rulebook PDF.

### Changed — Module E: requests succeed with strings on Success at a Cost (2026-11-21)

- E.5: Success at a Cost secures the agreed help whatever the Power, as a stated exception to the core rule that unbought Effects don't happen. Instead of the consequence-or-Woe choice, the faction attaches one string: a favour owed (E.7), a delay that matters, or −1 Standing. Tag Power or Effort can still buy extras.
- Rebuilt core rulebook PDF.

### Added — Module E: lending an asset tag to a PC roll (2026-11-21)

- E.6: at Standing +2 or better, a faction can commit one relevant asset tag to a PC roll it actually supports. It supplies +1 Power, counts toward the PC's +2 Tag Power maximum, and adds nothing to the roll. One lent tag per roll; it can't be combined with other support for the same contribution.
- E.2 and the E.14 table reference updated to match.
- Rebuilt core rulebook PDF.

### Changed — Site and Region Truth clocks enlarged to 12 and 16 segments (2026-11-21)

- Site Truth changes now take 12-segment clocks and Region Truth changes 16, for factions and PCs alike (C.5, C.6, C.7, D.5, E.1a, E.2, E.10). Offsets faster pacing from faction asset-tag Power.
- E.10 clock table gains a 16-segment tier; 8 segments now covers complex undertakings that create no lasting Truth.
- Reed Quay ferry-rights project is now 12 segments; the starting-cluster pacing table shows turns to fill 12 and 16.
- Core §2.7 notes the 16-segment Region Truth clock as a prescribed size.
- Rebuilt core rulebook PDF.

### Changed — Module E: faction asset tags and Tag Power (2026-11-21)

- Faction assets are now asset tags: each relevant tag supplies +1 Power (max +2) to the faction's own rolls and adds nothing to the roll (E.1, E.2, E.14).
- World Turn outcomes follow the core: Success gives Tag Power + 1 (+1 per full 3 over), Success at a Cost gives Tag Power + 0 plus a setback, Failure gives no Power; obstruction Power includes Tag Power (E.10).
- PC requests (E.5): help is a bought Effect with its price agreed before rolling; it is secured only if Power covers the price.
- Reed Quay example gains asset tags and a recomputed World Turn; starting-cluster pacing table recomputed for 0, 1 and 2 tags.
- Rebuilt core rulebook PDF.

### Changed — Tag Power, tracked outcomes and contextual tags (2026-11-21)

- Core Rules §2.1: declare the goal and agree its Effect requirement before rolling. Tags no longer modify the roll; Skill, statuses, Situational Conditions and named fixed modifiers do.
- Core Rules §2.5 and §5: each relevant tag supplies +1 Power (max +2 per action). Success gives Tag Power + 1 (+1 per full 3 over); Success at a Cost gives Tag Power + 0; Failure gives no Power. Purchased Effects are the action's result: success doesn't grant the declared goal by itself, and a consequence can't cancel an Effect already bought.
- Core Rules §3.4, §4, Descriptors, Focuses, Playbooks: power and weakness tags merge into single contextual tags that can supply Power or be compelled. Descriptors give 2 tags, Focuses 3. Refusing a compel still costs 1 Tychē. Burning is unchanged.
- Core Rules §6 Scars: a Scar is a lasting tag that supplies no Power and adds no roll penalty; it can still be compelled.
- Core Rules §10.5, §10.7, §10.10: versus winners add Tag Power; independent Success at a Cost gains Tag Power + 0; action tags such as +1 Attack supply 1 Tag Power to the named action.
- Example of play, Quick Reference, generic character sheet, Modules A, B, C.7, D and F, Advancement and Design Notes updated to match. Module B Checks use a self-imposed −1 fixed modifier justified by a tag or Scar.
- Not changed in this pass: adversary tags and their Discover and compel rules, Module E's World Turn outcomes.

### Changed — Core pass 6: simplicity, flow and dynamic references (2026-11-20)

- Whole core book: editorial pass for simplicity and flow. Truths are Title Case and Situational Conditions lower-case italics; the visible playtest marker is "(Playtest Value)"; references read "Core Rules §"; contractions in §10 and the Adversaries chapter.
- Repeated rules now have one home: ★/Capstone/Veteran (Generic Playbooks §1.2, Core Rules §12.2), protected payments (§10.7), Running Dry (§6.1), NPC pools (§10.14). §10.15 Order of Resolution is grouped into Setup, Each Volley and Ending.
- Adversaries: new §7 Special Rulings (old §§6.10--6.24); Templates is §8, Boss Phases §9, Quick Checklist §10. §6.3 lists differences from the core.
- Typst dynamic references: numbered headings carry labels and 557 § references use `@label`. A `show ref` rule in `common.typ` renders them; `web/build_html.py` resolves them to links (6 new tests). `CONTRIBUTING.md` explains the convention.
- Optional Modules: source credits move from headings to a Sources paragraph in Combining Modules; D.6a becomes D.7 and D.7 becomes D.8. The credits page adds Situations for Tabletop Roleplaying and corrects :Otherscape.
- Terms: "finishing procedure" throughout the core book; Weaken's cost cell names each price; Module B's Sick clears with Medicine vs. Hard 18.
- PLAYTEST rulings: milestones and major milestones are defined in §12, and Module D's project milestones become clock stages; "refused compels" leaves the §9.2 Woe list (the §2.4 Tychē cost stands); a Woe-bought die costs 1 Woe for the first and 2 for the second (§2.4, Quick Reference, character sheets); §2.1 says fixed modifiers such as Impede −3 and _sick_ −1 apply outside the two slots; Grind conditions become Grind hardships in the core book.
- Review notes: `docs/design/Rules Audit/simplicity-flow/core-rules-pass6-notes.md`.

### Changed — Truths and Conditions review decisions (2026-11-20)

- Core Rules §5, §10.6 and the Quick Reference: Create buys a Situational Condition at 2 Power per rating (was 1), and Weaken reduces one at 2 Power per rating. Weaken on a status tier or tag Suppress stays at 1 Power.
- Core Rules §5.2: building on the same circumstance sets a Condition one rating above the higher, never above 6. When a harmful Condition first reaches 6, the GM gains one free fitting consequence or a matching Truth that lasts as long as the Condition, whichever is more narratively appropriate, without spending Woe.
- Core Rules §5.3: the example table splits Obstructed into Concealed (helpful) and Obstructed (harmful).
- Core Rules §10.8: Floor Collapse now costs 2 Power, the same as Make a Hazard and a normal Truth.
- Modules A, B, D and E and the example of play: converted ratings drop to 2 per old Truth rank (relationship Conditions 4/2/—/2/4; strategic advantages 2 and 4; Poor Rest, Well Appointed, Short-Handed and terrain 2; Dim Lighting 2). Module A's cypher examples are recalculated, and the Phase key gains a Create (*unseen entry*) Effect. Module C.1's Condition example is now *Martial law*.
- Generic Playbooks and Focuses: Briefing costs 1 Power less than a normal Condition (minimum 1), and Analyze's discount now also covers Conditions. Jury-Rig, Lost Knowledge and Quick Change can create a helpful rating-1 Condition instead of their Truth. Rig the Field can add a rating-2 Condition to one of its Truths. Cheap Shot inflicts a tier-1 Personal status. Weather Sense lets you set the weather Condition's rating, 1 to 4. Trick Shot, Hunter's Eye, Infiltrator and Pathfinder drop their "doesn't bypass a Truth" or impossible-shot limits, which §8.5 already covers.
- Adversaries §6: Shape the Ground can create a harmful rating-1 Condition instead of a Truth.
- Kept after review: ±6 per modifier slot, the 1-per-scene danger Woe cap, the 2-point Truth limits, the 140-page length, and Shadow-Born, Silver Tongue, Many Faces, Belongs Anywhere, Back Door, Contingency, Rank, Cartographer, Master Key, Living Archive and Lockdown as written.
- All 22 open items in `docs/design/truths-conditions-review-flags.md` are now marked Decided.
- Generic Focuses §8: the Regeneration name gets soft hyphens so it no longer runs into the Effect column.
- Table overflow fixes: soft hyphens in Module C's *Underground ways* and in Cartographer and Discoverer (Generic Focuses §7, replacing the hard hyphen in Carto-grapher), and a wider d12 column in Module D's stay-event table.

### Changed — Four-field ability review decisions (2026-11-20)

- Generic Playbooks and Focuses: the 31 open questions from the four-field pass are settled, as listed in the Decisions table of `docs/design/four-field-ability-review-flags.md`. Changes include Briefing (a *Briefed* Situational Condition at 1 Power less per rating), Ward (depleting *warded-X*), Ritual (4-segment clocks for lower workings; cost once, Backlash every roll), Domain in the four-field format, Miracle Worker (ends Dying and erases the tier-6 Scar), Disarming (usable mid-fight at one step harder) and limits or clarifications for the rest.
- Core Rules §10.6, the Furcifer note and Bane no longer mention staking, a setting-specific term.
- `web/common.typ` gains an `ability()` stand-in so the web edition builds with the four-field abilities.

### Changed — Unranked Truths, Personal statuses and Situational Conditions (2026-11-20)

- Core Rules §8: Truths have no rank and no modifier. A Truth is a permission, prohibition, requirement, danger or world fact at Scene, Site, Region or Campaign scale, checked before Difficulty (§8.1). Creating one costs 2 Power, 2 Weal or 2 Woe.
- Core Rules §5.1--5.3: statuses on a person are Personal statuses (tiers 1--6). External numerical circumstances are Situational Conditions (ratings 1--6, 1 Power per rating), with the highest helpful and highest harmful applying to a roll and no stacking. Prepared, Supported, Trusted and Discredited move to the Condition examples; Obstructed is added.
- Core Rules §2.1, §2.4, §9, §10 and the Quick Reference: roll modifiers come from one status slot and one Condition slot; dangerous-circumstance Woe is capped at 1 per scene; Floor Collapse and Make a Hazard create dangerous Truths; Maneuver and supplementary Create rows list both purchases.
- Modules A--F and the adversaries chapter: former ranked Truths become Situational Conditions (at 3 per old rank) or unranked Truths, including Module E relationship Conditions, Module D Poor Rest, Well Appointed and Short-Handed, and Lockdown's Sealed Doors.
- Generic Playbooks and Focuses: Infiltrator, Silver Tongue, Many Faces, Pathfinder, Hunter's Eye, Weather Sense, Shadow-Born, Trick Shot, Back Door, Contingency and Belongs Anywhere are reworded for the new rules.
- Open questions are listed in `docs/design/truths-conditions-review-flags.md`.

### Changed — Four-field abilities, double-edged Descriptors and temporary-fact records (2026-11-19)

- Generic Playbooks §3--8 and Generic Focuses §3--8: all 54 playbook abilities and 120 Focus abilities now use the four-field format Trigger, Cost, Benefit, Limit, through a new `ability()` helper in `common.typ`. Generic Playbooks §1.2 explains the fields; Generic Focuses §1.3 applies them. Editorial only: costs, benefits, timing, frequency and exclusions are unchanged. Menacing's flee, surrender or freeze response now states its ending condition, and Legend of the Field's "while you stand" now reads "while you remain an active participant in the conflict".
- Generic Descriptors §1 and §3: each Descriptor has an identity line linking its power tag and weakness tag as two sides of one identity. Tags, compels and Tychē awards are unchanged; the line has no mechanical effect.
- Core Rules §5, §5.1, §5.2, §8 and §10.6, and the Quick Reference: temporary mechanical facts (statuses, Truths, Gain Position and similar benefits) are recorded as Name --- category/rating --- scope --- ending condition. The existing recording examples use the new order. Categories and mechanics are unchanged.
- Core Rules §12.3: the session-end Belief review asks "Which conviction did events reinforce, complicate, or overturn?" It is a reflection prompt with no XP or Tychē award.
- Remaining Momentum references in the README, CONTRIBUTING and the core `drafts/` folder now read Weal. The 2d20 comparison in Core Rules design notes keeps "Momentum (here called Weal)".
- Open questions found during the pass are listed in `docs/design/four-field-ability-review-flags.md`.

### Added — Core rulebook web edition workflow (2026-11-15)

- New `web/` build converts the core rulebook Typst source to one HTML page per chapter with Pandoc 3.7.0.2: `web/build_html.py`, the filter `web/rulebook.lua`, and web stand-ins for `common.typ` and `adversaries-common.typ` that keep text, tables, sidebars, stat blocks, playbook art and art-placeholder briefs while dropping print layout. Chapter order comes from the root rulebook's `#include` lines.
- New workflow `.github/workflows/build-core-html.yml` runs on core source or `web/` changes to `main`, uploads the HTML as an artifact and opens or updates a pull request in `SkroxiousDM/SkroxiousDM` replacing `rules/core/`. It needs the `SITE_PUSH_TOKEN` repository secret. No rules text changed.

### Changed — Adversaries procedures and setting neutrality (2026-11-07)

- Adversaries Boss Phases now use explicit fixed designation, Rank-based Special allocation, fixed shared-Disposition thresholds, final eligible end-of-volley checks and next-volley benefits. Desperate rating precedence, participation, suspension and lawful-return boundaries are explicit. Related summaries now follow settled core versus doubles/Woe, Power-spending, simultaneous setup-defeat and reinforcement recovery/compromise rules (`fef2b6f9f2d89ebe6dc5f38c8f5746b05ff484de`).
- The core Adversaries chapter was split first into two source files (`e5700156c7bffa1c4285392c38b673f8a50f67cc`), then into three (`b833e4097d81ec9b45a1a15e2cfa288478965816`). The original filename remains the entry point; it passes the statblock helper explicitly to part two, which loads part three. Existing section numbers and reading order are retained. Split-source preservation and committed file hashes were checked; this is not rendered-layout validation.
- Last Stand (§6.10) costs 2 Woe and postpones eligible defeat for exactly one final volley for both sides under normal scripting and rotation. Pending defeat cannot be rescued through Disposition recovery or reinforcement Grit. Extensions cannot chain, refresh exchange-limited abilities or activate a new phase.
- Fail-safe (§6.11) remains a separate 3-Woe final-defeat compromise effect. An eligible active Guardian detonates after any Last Stand extension and before finishing procedures, assigning burned-3 to PCs within established reach and destroying the Guardian. The compromise injuries are settled afterward, without early application to lower finishing Difficulty, an automatic compromise-grade increase or duplicate injury credit.
- Deferred Special injuries (§6.12) resolve separately paid applications in trigger order after the final outcome and permitted finishing procedures, regardless of victory, defeat, mutual defeat or concession. Pending records are not active statuses. Eligible Resistance/reduction precedes stacking; remaining injuries may subsequently receive eligible one-time compromise credit. Feed and Shock Field were integrated in `b833e4097d81ec9b45a1a15e2cfa288478965816`; Venom / Infection was reconciled in `6f9a68307a1f2d98fc950cb9b2077a64e15a8467`, with no second application from compromise and poison progression only once inflicted.
- Implementation records were reconciled for the Adversaries procedures in `d785d18402396c4702e739df3a18b8d5fd1b2eb6`. This entry and the accompanying tracker follow-up record the later setting-neutrality work without marking Phase 1 complete.
- These are scoped changes on `draft/conflict-system-rewrite`, not a merged or built release. Descriptor-reference and broader active-source/setting sweeps, remaining summary reconciliation, encounter calibration, compilation, PDF rebuilding, layout verification and playtesting remain pending.

### Changed — Scripted conflict implementation and compatibility reconciliation (2026-11-07)
- **Core Rules §10:** integrated the scripted-conflict rewrite and shared procedures in active Typst source (`ff43f679ca56a3ff53af183b8f0190529671af4c`). Current setup is floor((2d12 + Disposition skill + highest Edge in its pool) / 3), then +1 per eligible helper and flat modifiers at full value, minimum 1 before opposing Superiority. Superiority alone may reduce the result to 0. This supersedes the 2026-10-18 second-halving formula and minimum-1 Superiority wording below; those entries remain historical records. Shared Disposition is not health and has no individual shares or spill-over.
- **Batch 51, Core Rules §§2, 5 and 10:** setup Help is free and committed before the leader rolls, without an ordinary Help die or duplicate free-Help benefit. Versus tests compare totals even for exceptional doubles; winning double 12s add +2 Power instead of the ordinary +1 critical, while successful double 1s retain their complication. Versus losses, ties and trumped actions generate no ordinary-failure Woe; independent failure and separately triggered complications/costs retain their treatment (`b5b1827d42f6fad7b008d2ef7c222b0c46edf8f1`, `f9c2ca265b6231843854ca1ef6c95d46c6bb6c4f`).
- **Effects and conflict spending:** action-specific supplementary permissions and purchase limits now govern mixed spending. No primary purchase is mandatory; ordinary Attack/Feint loss requires at least 1 committed Power, with the +1 base loss once per action. Winning versus prevents the opposed normal effect even when all Power funds permitted supplementary Effects. Disrupt, Advance, Weaken and Extra Feat cannot bypass committed scripts, disputed objectives or protected payments. Status permission, Power and Disposition loss remain distinct.
- **Source assembly:** `chapter-2.10-conflict-system.typ` contains the introduction and §§10.1–10.7 and includes `chapter-2.10-conflict-system-aftermath.typ` for §§10.8–10.16. Area Effects and Interpose remain in their separate source at §§10.17–10.18. The split does not renumber sections or require a duplicate parent include (`b5b1827d42f6fad7b008d2ef7c222b0c46edf8f1`).
- **Batch 52, Generic Playbooks §4.1 Furcifer:** Opportunist and Deadly Precision share a participant-specific opening from relevant unawareness or pending Impede, checked before resolution. Opportunist grants +1 permitted Power once on success. Deadly Precision chooses +1 ordinary Attack Disposition loss with committed Power, or one qualifying single-target status purchase at half purchased tier rounded up; no Feint benefit, new status permission or discount to a shared area-status purchase. Stacking, automatic-success timing and finishing exclusions are explicit; the combined offensive increase remains unplaytested (`ca671c6a1e27c4a433cd9209e13a69658ec527c8`).
- **Named ability replacements:** Second Wind/Command (`50b06b39b200c16856299d659c0d4baeb8a6a770`), Smooth Recovery (`8583a3131ea8aaac96a3421c1631cc406ddff5d0`), withdrawal/evasion/escape (`b0c2c252c5770e1deff6f47f44ee865001f9ff77`), entry/identity/Taken Out interventions (`91464fd6d937fb59bf0b69a789bf3556f3807bc7`), and Borrowed Might/Ward the Threshold/The Reveal/Immunity (`76e59ce5762752b515640d2aabbbbbed7dc3cd26`) have scoped source replacements. These named exceptions are not blanket overrides for other abilities or creature finishing procedures.
- **Summaries and records:** core Quick Reference reconciled with Batches 51–52 (`ec778fc22c48789df1245cf828352835c2ec4a37`); compatibility ledger extended (`ceea15187019ba2d9ed34f9d5effd49e27945b0f`); dated ability audit and drafts README reconciled while preserving historical findings (`630f5367ab9eb56fa9fe08663a9a25c451299137`); Batch 51 decision status corrected (`41b8a5dfafc36b84c17d95a21ff313813b4f2ed2`). The ledger retains the detailed batches 13–49 compatibility record; this entry does not certify every affected source or repeat every historical clarification.
- These are integrations on `draft/conflict-system-rewrite`, not a merged or built release. Remaining reference/shared-guidance and setting checks, active-source sweeps, numerical recalibration, Typst compilation, PDF rebuilds, layout inspection and playtesting remain pending. Existing Legacy retirement, Bled and killing-strike records below remain in force; unrelated deferred rulings are not resolved by this reconciliation.
