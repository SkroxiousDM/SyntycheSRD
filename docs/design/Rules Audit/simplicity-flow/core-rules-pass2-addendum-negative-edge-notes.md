# Core Rules Pass 2 addendum: negative Edge and Effort cost

Status: draft for author review. Adds notes only. No rulebook source, patch, PDF or CHANGELOG change is included, and nothing here has been applied to the rules.

This addendum follows `core-rules-pass2-notes.md`. It covers §3.2 and §6 (pass 2 scope) and also §2.4 (pass 1 scope), because the Effort question runs across them.

Source: `SkroxiousDM/2d12GameSystem`, branch `main`, `docs/2d12System/`.

## 1. Scope

- Question: what happens to Effort cost when a pool's Edge is below 0.
- In scope: `chapter-2.2-core-resolution.typ` §2.4, `chapter-2.6-resistance-harm-and-recovery.typ` (Negative Edge), `chapter-3-module-b-the-grind-and-travel.typ` (condition table), starting pools in `chapter-2.3-character-creation.typ` §3.2 and the six generic Playbook stat blocks.
- Out of scope: Resistance's own negative-Edge procedure, the Descriptors chapter, Focuses and abilities that mention Edge.

## 2. Approved author decision

**Reading B.** Effort cost is 3 points minus the pool's Edge, with a minimum of 0, and the arithmetic runs literally when Edge is negative.

| Pool Edge | Effort cost per use |
|---|---|
| +2 | 1 |
| +1 | 2 |
| 0 | 3 |
| −1 | 4 |
| −2 | 5 |

Record this as an approved correction awaiting application. The current §2.4 wording ("minus that pool's Edge (min 0)") doesn't say whether "min 0" limits the cost or the Edge value.

## 3. Where negative Edge comes from

Edge is 0 or higher at creation (3 points, maximum 2 in any one pool). Negative Edge comes only from penalties to a pool's Edge. The ones found in the files reviewed:

- *Exposed* (cold, heat, wet): −1 Sōma Edge (Module B).
- *Shaken*: −1 Pneuma Edge, and Fear statuses go up 1 tier (Module B).

Core Resistance names the same two as examples of an Edge penalty. Reaching Edge −2 needs two stacked penalties on one pool; no rule reviewed stacks them. The existing `// PLAYTEST:` note on negative Edge already asks how often stacked penalties reach −2.

## 4. Starting pools check

Base pools total 36 in every generic Playbook (checked). Creation adds 4 chosen points and +2 from the Descriptor, so creation can only raise a pool.

| Playbook | Base pools (Sōm / Mēt / Psy / Pne) |
|---|---|
| Bellator | 12 / 10 / 6 / 8 |
| Furcifer | 8 / 12 / 8 / 8 |
| Savant | 7 / 8 / 13 / 8 |
| Interlocutor | 7 / 9 / 9 / 11 |
| Explorator | 11 / 11 / 7 / 7 |
| Adept | 7 / 8 / 9 / 12 |

Findings:

- The lowest possible starting pool is 6 (Bellator Psychē).
- Starting Effort Level is 1, so one Effort use per roll is the most a new character can buy.
- At Edge −2 one use costs 5, which a 6-point pool still pays.
- **Conclusion: Reading B needs no change to starting pool values or caps.**

## 5. Mechanical implications

- Penalties reduce sustained Effort, not access. Example: a Savant's Sōma of 7 at Edge 0 pays 3 per use, so 2 uses. Under *Exposed* it pays 4, so 1 use.
- Effort must be paid in full, so a half-spent pool under a penalty can be locked out of Effort.
- Resistance is unaffected. It doesn't subtract Edge from its cost and has its own negative-Edge procedure.
- The effect reaches any cost that subtracts Edge. This hasn't been audited (see §7).

## 6. Proposed wording (not applied)

Location: §2.4 Bonus Dice and Effort, Effort row of the Source/Cost table.

Current: "3 points from the relevant pool, minus that pool's Edge (min 0), per use"

Proposed addition after the table, as a labelled sentence: "Negative Edge raises the cost: Effort costs 4 at Edge −1 and 5 at Edge −2. Resistance has its own procedure for negative Edge (§6)."

Wording is for approval only. Do not apply until the author approves this note and the diff.

## 7. Unresolved questions

### Editorial query: Edge-based costs beyond Effort

- Location: abilities, Playbooks, Focuses and modules that subtract or reference Edge.
- Type: ambiguity
- Problem: Reading B was approved for Effort. Other costs that mention Edge haven't been searched.
- Decision needed: whether Reading B extends to Tychē, Help and ability costs.

### Editorial query: Starting pool range

- Location: `chapter-2.3-character-creation.typ` §3.2 ("Four pools, each roughly 6–14").
- Type: contradiction
- Current wording: "each roughly 6–14", with a 36-point base, 4 points to distribute and +2 from the Descriptor.
- Problem: all 6 extra points in one pool give 12 + 6 = 18 (Bellator Sōma) or 13 + 6 = 19 (Savant Psychē). No per-pool limit appears in §3.2.
- Possible readings: a per-pool cap exists elsewhere (for example in the Descriptors chapter), or "roughly" is intentional.
- Mechanical impact: none from Reading B. It affects creation balance only.
- Decision needed: confirm or add a limit, or reword the range.

## 8. Checks

Performed:

- Read §2.4, §6 (Resistance), §3.2 and the Module B condition table.
- Read six Playbook base pools and confirmed each totals 36.
- Searched the repository for Edge penalties.

Not performed:

- Typst build or render.
- Read of the Descriptors chapter, Focuses, and ability text for other Edge references.
- Playtest or probability modelling of Effort at negative Edge.
- Any edit to rulebook source, CHANGELOG, or PDFs.
