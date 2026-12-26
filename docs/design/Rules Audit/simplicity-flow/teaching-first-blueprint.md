# Teaching-first structure: Pass 1 blueprint

- Status: design note. Nothing here is an operative rule.
- Date: 2026-12-26
- Implements: Pass 1 of `teaching-first-structure-notes.md` (PR #32).
- Source read: `main`, `docs/2d12System/`.
- Not done: no Typst changes, builds, layout tests or reader tests.

Section references are to the Core Rules. This note points to rules and doesn't restate them as new ones.

## 1. Reading routes

| Reader | Read in order | Then consult |
|---|---|---|
| New player | Start Here, Learn to Play, Create Your Character | Rules in Detail, player reference sheets |
| Player joining tonight | Primer units 1–5 and 8, with a supplied character | Units 6, 7 and 9 as they come up |
| New GM | Start Here, Learn to Play, §2, §4, §8, §9 | §10, Adversaries |
| Experienced player | Task lookup | Rules in Detail, Quick Reference, Glossary |
| Character builder | §3 | Descriptors, Playbooks, Focuses |
| Campaign planner | Optional Modules introduction | Only the modules in use |

## 2. Primer outline

Target: 18 pages, inside the note's 16–20 range. The page counts are estimates to test, and the final length is still your decision.

| # | Unit | Pages | The reader can | Teaching example | Full rule | Left for later |
|---|---|---|---|---|---|---|
| 1 | What play looks like | 1 | Say who describes, decides, rolls and records; say when a roll is needed | Short table exchange (new) | §2 sequence, §2.2 | Automatic success |
| 2 | Your character at a glance | 2 | Find pools, Edge, skills, tags and abilities | Supplied character | §3, §3.2–3.6 | Creation choices |
| 3 | From intention to a roll | 1.5 | Agree goal, approach, permission, requirement, Difficulty and danger | §13.2 setup | §2.1, §2.2, §8.1 | Versus tests |
| 4 | Read the dice | 1 | Keep the right two dice and total them | §13.2 cases, plus one bonus die | §2.1, §2.4 | §2.8 dice manipulation |
| 5 | Read the outcome | 1.5 | Tell success from complication; name all six outcomes | Matrix | §2.5 | §2.7 Risky rolls, marked optional |
| 6 | Turn success into results | 2 | Generate Power, buy Effects, record partial progress | §13.2 cases 1 and 2 | §2.5, §5, §7 | Full Effect interactions |
| 7 | Handle trouble | 2 | Buy off, mitigate or Resist, in order | §13.2 case 3 | §2.6, §6 | GM-bought and NPC complications |
| 8 | Fictional elements | 1.5 | Choose tag, status, Situational Condition or Truth | One scene, four labels | §5.1, §5.2, §8 | Stacking tracks |
| 9 | Resources | 1.5 | Name each resource's owner, use and timing | Resource map | §3.6, §4, §6.1, §9 | Escalation |
| 10 | A conflict | 2.5 | State stakes, set Disposition, script, resolve one exchange | §13.1 warehouse gate | §10.1–10.7, §10.15 | Area effects, scenery, creature exceptions |
| 11 | Continuing | 1 | Record what persists and what recovers | §13.1 "Afterward" | §6.5–6.8, §10.11–10.13 | Permanent harm detail |
| 12 | What next | 0.5 | Pick a reading route | Route table | — | — |

## 3. Supplied character

Build the character through §3 as written. Don't invent values for the primer.

It needs:

- one tag that helps on the taught action and one that can be compelled;
- a skill for the ledger example and a skill for the conflict example;
- Effort Level 1;
- at least one Edge in a pool used for Effort or Resistance;
- one circle, one contact, Beliefs, a Goal and an Instinct.

§13.2 already gives Tarin Stealth +2, *quick hands* and Effort Level 1, but not a full sheet. Completing Tarin would keep one character through units 2–7 and 10. That choice is open.

## 4. Diagram briefs

Every teaching diagram has a fixed place beside its text. Don't use `art-fill`, which can drop it. Each needs alt text and must read in greyscale.

### A. Two questions from one roll (units 4–5)

- Left: keep the Complication die and the highest other action die; discard the rest.
- Question 1: does the total meet the Difficulty?
- Question 2: is the Complication die lower, higher or matching?
- Join both in the six-outcome matrix from §2.5.

### B. Power as a budget (unit 6)

Goal: copy the ledger. Requirement: a 3-segment clock. Standard 15, Stealth +2. Use the §13.2 rolls unchanged.

| Panel | Complication die, other die | Total | Power | Result |
|---|---|---|---|---|
| Enough | 4, 12 | 18 | 3 | Clock filled |
| Short | 3, 11 | 16 | 2 | 2 of 3 segments |
| Complication | 9, 7 | 18 | 3 | Clock filled; minor complication accepted |
| Failure with a Benefit | 3, 8 | 13 | 0 | Clock empty; an opening |

Beside it: a complication can't cancel or empty a purchased Effect.

### C. Complication timing (unit 7)

1. State each complication and its severity.
2. Choose Woe buyoff for each.
3. Assign post-success Power and fund the agreed Effect.
4. Spend surplus Power on mitigation.
5. Resist what remains, once each, where permitted.
6. Resolve and record.

Mark on the diagram that no more Power can be bought once Resistance begins (§2.6). Scripted conflicts add the permitted-Effect reservation.

### D. Fictional elements by function (unit 8)

| Element | Written as | On the action | Full rule |
|---|---|---|---|
| Tag | *quick hands* | Power on a success; no roll modifier | §2.5, §3.4 |
| Personal status | *wounded −2* | Roll modifier within its scope | §5.1 |
| Situational Condition | *smoke cover 2* | Roll modifier by rating | §5.2 |
| Truth | unrated fact | Possible, certain or needs something first | §8 |

Add duration and removal for each. Keep exceptions next to their row: signed notation alone grants no modifier.

### E. Conflict as sequence and state change (unit 10)

Use §13.1: intents and stakes, Disposition 8 against 8, both scripts, one row per volley, then the running totals (guards 5, PCs 7) and the lasting *sprained shoulder −3*. Show backers and the injury trade as labelled side notes.

## 5. Coverage checklist

Tick an item when the primer teaches it and links to its full rule.

- [ ] When an action needs a roll (§2.2)
- [ ] What is agreed before rolling (§2.1)
- [ ] Which dice are retained (§2.1)
- [ ] Bonus dice, the cap of 2, and Effort (§2.4)
- [ ] How success and complication are determined (§2.5)
- [ ] What Power buys, and what happens to unspent Power (§2.5, §5)
- [ ] Why success can give partial progress (§2.5)
- [ ] Buyoff, mitigation and Resistance (§2.6, §6)
- [ ] Tags, statuses, Situational Conditions and Truths (§5, §8)
- [ ] Pools, Tychē Points, Weal and Woe (§3.2, §4, §9)
- [ ] Compels (§4)
- [ ] Running dry (§6.1)
- [ ] When to use a conflict (§10.1)
- [ ] Disposition, scripting and interactions (§10.2, §10.5)
- [ ] Defeat, concession and compromise (§10.12, §10.13)
- [ ] What persists and recovers (§6.5, §6.6)

## 6. Open items

Decide these one at a time.

1. **§10.15 step 11.** "Make permitted post-roll choices" isn't defined, and it comes before complications are named in step 12. §2.6 assigns post-success Power after buyoff choices. Needs a ruling before diagram E shows volley timing.
2. **Scenery Danger.** §10.8 lets the GM trigger a listed Danger for 1 Woe, but §10.15 has no step for it.
3. **Supplied character.** Complete Tarin, or build a new one.
4. **Primer length.**
5. **Optional Modules.** Before or after character options.
6. **Task lookup.** In the book, on a reference sheet, or both.

Items 1 and 2 came from an earlier volley audit and are still visible on `main`. Items 4–6 are the note's own open decisions. Diagrams C and E also overlap the queued conflict-flow and complication-aid work, so build each aid once and reuse it.

## 7. Next step

Pass 2: the dice and outcome spread (diagram A) and the Power and ledger spread (diagram B). Neither depends on items 1 or 2.
