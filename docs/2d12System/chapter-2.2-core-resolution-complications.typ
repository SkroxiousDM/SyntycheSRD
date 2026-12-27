#import "common.typ": *

=== 2.6 Complications and Responses <core-doubles>
State each concrete complication and its original severity before choosing a response. Judge severity by impact in the current fiction, not its name. A delay matters only when time matters; exposure matters only when someone can act on it. A complication can't cancel or empty a purchased Effect.

#figure(table(columns: (21%, 58%, 21%),
  table.header([Severity], [Fictional impact], [Woe buyoff]),
  [Minor], [Changes the next decision or creates a limited problem], [1],
  [Moderate], [Significantly changes the scene or creates a substantial follow-up problem], [2],
  [Major], [Dramatically escalates the situation or creates serious, lasting trouble], [3],
))

Resolve each distinct complication separately:
+ Choose whether to cancel it with a Woe buyoff at its original severity.
+ If not, spend eligible surplus Power on mitigation, if desired.
+ Resist the remaining consequence once, if permitted and desired.
+ Resolve what remains.

#strong[Power bought after success.] Power bought with Effort (@core-bonus-dice-effort) or Weal (@core-weal) after a success is assigned once every complication has been described and the Woe buyoff choices made. It joins the action's Power and can fund Effects, mitigation or both. No more Power can be bought once Resistance begins.

Before resources are committed, the GM explains what reduction changes in the fiction. Each distinct complication receives its own severity, buyoff decision, mitigation and possible Resistance. Don't charge twice for different descriptions of the same consequence.

#strong[Woe buyoff.] Give the GM 1/2/3 Woe for minor/moderate/major to cancel the whole complication without spending Power or reducing the purchased Effect. Once Power mitigation or Resistance begins against it, buyoff is unavailable. Use original severity, not reduced severity.

#strong[Power mitigation.] Each Power reduces one severity band: major → moderate → minor → none. Partial mitigation is allowed: major to moderate costs 1 Power, major to minor costs 2, and major to none costs 3. A complication reduced to none doesn't occur.

Retain enough Power to fund the required Effect agreed before rolling; don't shrink that Effect to free Power for mitigation. Only surplus Power is available. Surplus generated and purchased Power share the action's budget. Multiple purchases can reduce the same complication, subject to normal Effort costs, timing and limits. There is no separate mitigation cap.

On a successful scripted action, choose permitted Effects and reserve their costs before mitigation. Fund at least one permitted Effect; it needn't be the action's primary purchase. Scripting an action category doesn't itself commit Power to its primary Effect or require a numerical target before rolling. Preserve any minimum requirement agreed before rolling. Insufficient Power leaves no surplus; a cheaper purchase doesn't satisfy that requirement or free Power for mitigation. Eligible additional Power purchases may supply more. Don't spend Power twice; a flourish or fictional opening isn't a funded Effect. This reservation requirement applies only to Power mitigation, not Woe buyoff or eligible Resistance, and grants no Power or purchases to failed, tied or trumped actions (@core-costs-failures-complications).

Reserve Effect Power and declare mitigation before supplementary declarations close. Cancellation leaves purchases spent, frees no Power for mitigation and doesn't reopen declarations. Preserve expressly later ability windows, including Self-Repair (Running Syntyche @adv-shared-special-timing).

#strong[Narrative Resistance.] After mitigation, or without spending Power first, Resist a remaining imposed narrative complication once to reduce it by one band, including minor to none. Describe a fitting response and choose its pool. The GM states the reduced consequence before the player commits. Use the normal Resistance roll and pool cost (@core-resistance-harm-recovery); the roll determines cost, not whether reduction occurs. Each distinct complication requires its own roll and payment and can be Resisted only once.

For an incoming harmful status, use normal 2-tier Resistance instead; don't apply both reductions from one Resistance. Complication severity isn't status tier: major doesn't automatically mean tier-3 harm. Resistance's dice and multiple-12 cost procedure are unchanged.

#strong[Boundaries.] Cancelling or reducing a complication doesn't reverse failure, revoke purchased Effects, award replacement Woe or create a replacement cost. Mitigation and Resistance address consequences as they unfold; they don't erase already-resolved events. Unavoidable costs and protected payments remain excluded, including explicitly accepted concession terms or an injury trade (@core-costs-failures-complications). Choosing an imposed complication instead of its buyoff doesn't turn it into a protected payment. Mitigation and narrative Resistance address eligible complications, not an opponent's ordinary purchased Disposition effect.

#strong[GM-bought complications.] The GM may spend Woe to add a complication to a player's roll after it resolves and before the player chooses a response, whatever the outcome, paying 1, 2 or 3 Woe for minor, moderate or major severity (@core-woe). Add no more than one to a roll. State the concrete consequence and its severity first; it must arise from the established danger or situation. Resolve it like any other complication, including buyoff, mitigation and Resistance. The GM's Woe isn't refunded if the player buys it off.

#strong[NPCs.] State the consequence and original severity first. The GM may cancel it by spending existing Woe equal to original severity: minor 1, moderate 2, major 3. Pay in full before mitigation; Woe can't be overrun. Declining or being unable to cancel generates no Woe. Otherwise the NPC may spend surplus action Power after Effect reservation, reducing one band per Power. Once mitigation begins, cancellation is unavailable. Treat distinct complications separately, using one shared action Power budget.

These permissions grant ordinary NPCs no pool-based Effort, narrative Resistance or generic Woe purchase of additional Power. Existing explicit abilities, status-reduction procedures and full-PC resource rules retain their permissions. Cancellation or mitigation doesn't reverse failure, cancel an opposing purchased Effect or bypass scripted-conflict limits.

Interpose redirects only an eligible incoming status, not its underlying complication or separate consequences. Hold the Line reduces only its permitted ordinary Disposition loss, not complication severity. Neither grants permission to inflict a status or additional Disposition loss.

#emph[Example:] an action generates 3 Power and requires 2 for its goal. A major narrative complication triggers. The player may first give the GM 3 Woe to cancel it. Instead, they reserve 2 Power, spend the surplus 1 to reduce major to moderate, then Resist once to reduce moderate to minor and pay the rolled pool cost. Resolve the funded Effect and remaining minor consequence. Eligible Power purchases could mitigate further before Resistance. Cancelling this complication wouldn't cancel a separate Risky complication.

=== 2.7 Risky Rolls (Optional) <core-risky-rolls>
Some rolls aren't harder, just more dangerous. Before a roll, the GM may call it #strong[Risky 1], #strong[2] or #strong[3].

- #strong[Risk die.] Roll one extra d12 of a different colour with the others. It's never kept, doesn't add to the total and doesn't count toward the bonus dice maximum.
- #strong[Complication.] If the Risk die shows the rating or lower, an independent complication triggers on any outcome, including Critical Success. Assign its severity separately; Critical Failure doesn't automatically make it major. Use @core-doubles for buyoff, mitigation and Resistance.
- #strong[Raising the stakes.] The GM may spend #strong[1 Woe] to make a roll Risky 1, or to raise its rating by 1 (maximum 3). Settings may make some hazards Risky by default.

#figure(
  [#table(
    columns: (22%, 34%, 44%),
    align: (auto,auto,auto,),
    table.header([Rating], [Risk die shows], [Chance of a complication],),
    table.hline(),
    [Risky 1], [1], [about 8%],
    [Risky 2], [1--2], [about 17%],
    [Risky 3], [1--3], [25%],
  )]
  , kind: table
  )

=== 2.8 Dice Manipulation <core-dice-manipulation>
An ability keeps its own trigger, cost, timing and limits. The procedure below governs action-roll manipulation; it doesn't expand ability eligibility or replace Resistance's own procedure. An explicit ability rule overrides this shared procedure.

#strong[Choosing a reroll.] When an ability lets you reroll and keep the better result, the player whose character made the roll chooses either the original roll or the reroll as a whole, even when another character grants it. Use the chosen roll's total, retained-die comparison, outcome and resulting Power. Don't combine dice, totals or comparisons from different rolls.

I Planned for This and Ace use complete-roll selection. Invoke remains replacement-only; it doesn't gain a keep-original option. Existing triggers, costs, frequency limits and prohibitions on undoing resolved consequences remain unchanged.

#strong[Face changes.] An explicit face change replaces a retained die's value for that action. Use the replacement for both total and retained-face comparison. Skill and roll modifiers affect only the total, never die faces. Die identity doesn't change: a Complication die remains the Complication die. Don't swap roles or reconsider the retained pair or discarded bonus dice.

Perfect Strike can change either retained die. Matches created by a face change use the normal critical procedure: no automatic success and no override of a versus tie. Changing one die of a match can remove its critical. The final retained faces determine the comparison. Face changes leave the separate Risk die unchanged.

A face change belongs only to its roll. Keeping that roll preserves the change; replacing it loses the change, which doesn't carry to new dice. Apply each later face change to the current value of the chosen retained die. A further use on the chosen or replacement roll requires the ability's own trigger, timing and limits; rerolling doesn't refresh an ability or grant another use.

#strong[Sequential manipulation.] Resolve eligible abilities one at a time:
+ Choose an eligible ability and pay its cost.
+ Resolve that ability completely before choosing another.
+ Complete any reroll replacement or complete-roll selection before further manipulation. Never combine rolls.
+ Recalculate total and retained-face comparison using the current retained faces. Check further eligibility against the current result.
+ Repeat while choosing eligible abilities. Finish all manipulation before Effects or consequences begin resolving. Don't reopen the action roll afterward unless an explicit rule permits it.

Costs remain spent even if a later manipulation replaces the affected roll or removes its benefit. A generic action reroll leaves the separate Risk die unchanged unless a rule explicitly permits rerolling it; the original Risk result remains. Invoke is such a rule: it rerolls any Risk die, and the new result replaces the old (@core-tyche-points).

#emph[Example:] change a retained die, then use an ability offering a reroll and a choice of which complete roll to keep. Choose between the modified original roll and the reroll before using another manipulation ability. Keeping the original preserves its face change; keeping the reroll loses it. Further manipulation requires another eligible use and its normal cost.
