# Teaching-first structure: design note

- Status: proposal. Nothing here is an operative rule.
- Date: 2026-12-25
- Scope: Core Rules structure, introduction, navigation and visual teaching aids.
- Source reviewed: `main`, `docs/2d12System/`.
- Files read: `chapter-1-introduction.typ`, `chapter-2.2-core-resolution.typ`, `chapter-2.13-example-of-play.typ`, `qr-sheet-core-resolution.typ`, `the-2d12-system-v2-core-rulebook.typ`, `common.typ`.
- Not performed: no mechanical audit, no builds, no rendered-page inspection, no reader testing.

## 1. Purpose

Make Syntyche easier to learn and navigate by teaching the whole game first and offering the detailed rules afterward as reference. The mechanics stay as they are. This note proposes changes to sequence, presentation and navigation only.

## 2. Comparison: what to borrow

Ironsworn (Tomkin, 2018 rulebook) is the model for the instructional structure, not for mechanics, setting or chapter order. These observations are paraphrased from the rulebook itself.

- A short opening chapter introduces the full operating cycle before character creation begins.
- That chapter uses annotated examples of a character sheet, a move, dice procedures and progress tracks.
- A "flow of play" diagram connects individual mechanics into one loop.
- A closing "what's next" list gives a route through the rest of the book.
- The Moves chapter says it is for reference and points to a separate printable summary.
- Later chapters restate the same material in more depth.

Three layers follow from this:

| Layer | Reader's question | Treatment |
|---|---|---|
| Learn | How does the game work? | Connected explanation, annotated examples, diagrams |
| Understand deeply | How does this work in this situation? | Complete procedures, interactions, limits, exceptions |
| Reference | What is the cost or next step? | Compact tables, checklists, direct links |

## 3. Findings on the current source

- Core Resolution (§2) already comes before Character Creation (§3). The issue is not ordering of those two chapters.
- `chapter-2.2-core-resolution.typ` opens with a useful action sequence, but its early pages also carry Effect requirements, bonus dice and Effort, Power, complication buyoff, mitigation, Resistance, automatic success, versus tests and scripted-conflict exceptions. It serves as both teaching text and exception reference.
- `chapter-1-introduction.typ` explains the book (chapter map, notation, terminology) more than it shows play. Terms such as Refresh, Capstone, Edge and the four pools appear before they are used.
- Navigation infrastructure already exists: three-level contents, chapter-divider contents, running headers, labelled section references, Quick Reference, Glossary and the player reference sheets.
- §13.2 "Four Outcomes of One Goal" is the strongest early teaching example. The Kade example in §13 uses Effort Level 2 and several branches, so it suits consolidation better than first contact.
- `art-fill` in `common.typ` draws nothing when too little space remains. It is unsuitable for any diagram a reader needs.

## 4. Proposed structure

Reader-facing divisions. These are not instructions to renumber existing sections.

| Division | Purpose | Reading guidance |
|---|---|---|
| Start Here | Explain play, materials, responsibilities, reading routes | Read first |
| Learn to Play | Teach the ordinary play cycle with a supplied character | Read in order |
| Create Your Character | Character creation with informed choices | Follow when making a character |
| Rules in Detail | Complete procedures and interactions | Read as needed; reference during play |
| Running Syntyche | Adjudication and opposition, drawing on existing GM-facing rules | GM preparation and reference |
| Character Options | Descriptors, Playbooks, Focuses | Browse and select |
| Optional Modules | Campaign-specific additions | Read only those in use |
| References and Game Aids | Quick references, glossary, index, printable aids | Consult during play |

Two structural moves:

1. Move Optional Modules out of the path between the core game and the character options.
2. Separate "understanding a character sheet" from "choosing every part of a character." A supplied character lets readers see what pools, tags, skills and abilities do before they choose. Its details must come from the approved character-building rules.

Implement the new teaching sequence first. Move or renumber existing reference sections only after it works.

## 5. Primer outline

Working budget: 16 to 20 pages. This is a prototype target, not a finding.

"Complete" means a reader can explain: when an action needs a roll; what is agreed before rolling; which dice are retained; how success and complication are determined; what Power buys; why success can yield partial progress; how complications are answered; how a conflict differs from an ordinary action; and what persists afterward.

| Unit | The reader understands | Main visual |
|---|---|---|
| What play looks like | Who describes, decides, rolls and records | Player/GM conversation diagram |
| Your character at a glance | Where relevant information lives | Annotated supplied sheet |
| From intention to a roll | Goal, approach, permission, requirement, Difficulty, danger | Worked declaration |
| Read the dice | Keep the Complication die and highest other action die | Labelled dice strip |
| Read the outcome | Total and retained faces answer different questions | Six-outcome matrix |
| Turn success into results | Generate Power, buy Effects, record what was achieved | Power allocation diagram |
| Handle trouble | Description, buyoff, mitigation, Resistance | Ordered flowchart |
| Fictional elements | Tags, statuses, Situational Conditions, Truths do different jobs | Comparison panel |
| Resources | Owner, timing, persistence | Resource map |
| A conflict | Stakes, Disposition, scripts, interaction, aftermath | Annotated exchange |
| Continuing | Recovery, lasting changes, next scene | Before-and-after record |
| What next | Character creation, detail, reference | Reading routes |

Risky rolls stay visibly optional. Dice manipulation and unusual ability interactions are marked as later detail, not removed.

## 6. Visual-aid briefs

A. **Two questions from one roll.** Total versus Difficulty answers "did it succeed?" Complication die versus the other retained die answers "which outcome?" Join them in the existing matrix.

B. **Power as a budget.** Reuse §13.2: goal "copy the ledger", requirement a 3-segment clock. Four panels: enough Power; insufficient Power; success with complication; Failure with a Benefit. Place the principle beside them: a complication can't cancel or empty a purchased Effect.

C. **Complication timing.** State each complication and severity; make buyoff choices; assign eligible post-success Power and fund required Effects; mitigate with surplus; Resist what remains where permitted; resolve and record. The diagram must preserve the timing in §2.6, including when no more Power can be bought.

D. **Fictional elements by function.** For each: notation, what it represents, whether it affects permission, a roll or Power, and which rule governs duration or removal. Keep exceptions attached. Signed notation grants no modifier by itself.

E. **Conflict as sequence and state change.** Use the warehouse-gate example: intentions and stakes, starting Disposition, scripts, one row per volley, interaction, roll and Power, resulting Disposition and persistent changes.

Rule: required diagrams get a fixed place beside their explanation. Decorative art can stay flexible.

## 7. Reading guidance and navigation

- Open each major division with one or two sentences telling readers how to use it (read in order, consult as needed, read only the modules in use).
- Give substantial rule sections an orientation block (when you use this, what to know first, the procedure, an example, related rules). Don't force it on short rules.
- Generate page numbers from the existing labels and print them with the section reference ("Core Rules §2.6, p. N"). Use them at first introductions, handoffs, forward references and index entries.
- Add a task-based lookup page: "I want another bonus die", "I succeeded but can't afford the whole result", "I rolled a complication", "We are starting a conflict", "What recovers after this scene?"
- Mark repeated material by purpose: Learn it, Full rule, At-table summary.
- Reuse shared source fragments for repeated summaries where practical. Mechanics must be identical; explanations can differ.

## 8. Implementation passes

| Pass | Deliverable | Scope |
|---|---|---|
| 1 | Teaching blueprint | Reading routes, primer outline, diagram briefs, coverage checklist (design notes only) |
| 2 | Pilot spreads | Dice/outcome spread and Power/ledger spread |
| 3 | Complete primer | Ordinary action, conflict, aftermath; introduction changes |
| 4 | Navigation | Generated page references, task lookup, reading guidance |
| 5 | Reference organization | Approved moves of modules, options, detail |
| 6 | Consistency and usability | Examples, references, summaries, print and web output |

Each pass follows CONTRIBUTING.md: Issue for scope (revisions), branch, one commit per changed file, CHANGELOG entry, PR with two approvals. Structural moves stay in separate PRs from wording changes.

## 9. Reader test

Give a new reader the primer and the supplied character. Ask them to:

1. Identify the retained dice.
2. Determine the outcome.
3. Explain a success with insufficient Power.
4. Fund an Effect and respond to a complication.
5. Follow one conflict exchange.
6. Record what persists.
7. Find an unfamiliar rule unaided.

Record errors, lookup paths and moments needing outside explanation. Test print and screen separately.

## 10. Risks and open questions

- Repeating rules in the primer and the detailed rules creates a second place for mechanics to drift. Shared fragments and a coverage checklist reduce this risk.
- Page-aware references depend on the build and must also work in the web edition.
- The primer needs a supplied character whose details come from approved creation rules.
- Open decisions for the maintainer: primer length; whether Optional Modules move before or after character options; whether the task lookup is printed in the book, a reference sheet or both.
