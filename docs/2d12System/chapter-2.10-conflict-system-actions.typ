#import "common.typ": *

=== 10.7 Actions and Effects <core-actions-effects>
Describe how the action pursues your side's objective.
#figure(table(columns: (12%, 22%, 22%, 22%, 22%),
  table.header([Action], [Purpose], [Fight], [Argument], [Chase]),
  [Attack], [Advance the objective directly], [Press an opening], [Establish a decisive point], [Close distance],
  [Defend], [Restore or protect your position], [Regroup behind cover], [Answer an objection], [Recover a safe route],
  [Feint], [Exploit misdirection], [Draw and bypass a response], [Bait a revealing answer], [Fake a route],
  [Maneuver], [Establish an advantage], [Flank or obstruct], [Shift an audience's attention], [Block a path],
))
#columns(2, gutter: 6mm)[
==== Three Separate Layers
#figure(table(columns: (25%, 75%),
  table.header([Layer], [What it measures]),
  [Disposition], [The side's ability to continue pursuing this objective.],
  [Pools], [A character's capacity for Effort, abilities and Resistance.],
  [Statuses], [Lasting or temporary effects that have actually happened to a character.],
))
Losing one doesn't automatically reduce the others. Ordinary Attack and Feint remove Disposition only, not Pools or statuses.

Armour and Resistance don't reduce ordinary Disposition loss unless an explicit rule says otherwise. Defend restores Disposition, not Pools, statuses, equipment or established losses.

==== Attack
Commit at least 1 Power to remove opposing Disposition equal to the Power committed, plus 1. Apply the +1 base loss once per action, not per purchase. With no Power committed to this effect, remove no Disposition.

==== Defend
Restore 1 Disposition per Power committed, up to your side's starting value (@core-shared-disposition-participation). With no Power committed to this effect, restore none unless a specific ability grants recovery independently.

==== Feint
Use Attack's Power commitment and Disposition-loss calculation. Feint resolves independently against Defend, is trumped by Attack, and opposes Feint or Maneuver in a versus test.

==== Maneuver
Spend Power on these effects:
#figure(table(columns: (24%, 12%, 64%),
  table.header([Effect], [Cost], [Result]),
  [Impede], [1], [The opposing side's next acting participant takes −3 on their action roll.],
  [Gain Position], [1], [Your side's next acting participant gains one bonus die on their action roll.],
  [Disarm], [3], [Disable a specific weapon, shield, asset or key tag for the rest of the conflict. It can't disable worn armour.],
  [Create a Truth], [2], [Establish a justified scene Truth (@core-establishing-recording), applying explicit discounts and the normal minimum cost.],
  [Create a Situational Condition], [2 per rating], [Establish a rated external advantage or problem (@core-situational-conditions), applying explicit discounts and the normal minimum cost.],
))
Buy Impede, Gain Position and Disarm no more than once each per Maneuver; later successful actions may buy them again. Creating a hazard grants no immediate hazard attack or extra action.

==== Temporary Effects and Ongoing Conditions
Impede and Gain Position apply to the affected side's next scripted action, including across an exchange boundary. If that action is trumped or otherwise makes no roll, the effect expires unused. Record a pending effect like any temporary fact (@core-effects): #emph[Gain Position] --- tactical benefit, +1 bonus die --- your side's next scripted action roll --- expires on that action, unused if it is trumped or makes no roll.

Neither applies to unrelated Resistance, a Risk die or incidental rolls. Gain Position counts toward the normal bonus-dice cap.

// PLAYTEST: One pending Gain Position per side, regardless of source.
Additional grants don't stack, refresh or extend pending Gain Position.

Impede isn't a tiered status. Multiple pending Impedes don't stack, increase its penalty or extend its duration. Restore doesn't remove it merely because Restore removes statuses. Impede doesn't itself restrain, immobilise or render someone helpless.

An ongoing hindrance needs its own name, tier or rating, scope and removal condition (@core-effects), and Impede and other tactical effects don't become statuses or #colbreak()Conditions automatically. For example: #emph[entangled −2] --- personal status, tier 2 --- movement and actions requiring free limbs --- ends when the net is cut or the target escapes. State fictional restrictions directly; a helpless body or inaccessible weapon isn't shorthand for temporary Impede.

==== Disarming and Denying Options
Identify the disabled asset and explain how. Disabling one asset removes an action category only if it was the side's only plausible means of performing that action. A replacement may restore access when the fiction permits. Switching equipment doesn't itself change a script.

==== Supplementary Effects Reference
A successful action may buy its primary effect and the permitted supplementary Effects below, using one Power budget. No primary purchase is mandatory. On a success, choose the permitted Effects and reserve their costs before spending Power on complication mitigation (@core-doubles). Fund at least one permitted Effect; it needn't be the primary purchase. Preserve any minimum Effect agreed before rolling.

Fictional relevance is required, but doesn't unlock prohibited purchases or harmful-status purchases on ordinary Attacks or Feints. General prices and treatment rules remain in @core-effects.
// ART: A sword knocked from its owner's grip, caught in mid-air between two fighters.
#art-fill(min: 6cm, file: "46-core_rules-supplementary_effects.jpg")[A sword knocked from its owner's grip, caught in mid-air between two fighters.]
]
#figure(table(columns: (15%, 20%, 23%, 42%),
  table.header([Effect], [Permitted actions], [Price / limit], [Scope]),
  [Weaken], [Explicit ability only; any action], [As permitted by the ability and @core-effects], [Not a cheaper Disarm. Use Maneuver's priced Disarm to disable an asset.],
  [Create], [Maneuver], [2 Power per Truth, 2 per Situational Condition rating; explicit discounts and minimum cost apply], [Establish a justified scene Truth or Situational Condition.],
  [Enhance], [Defend or Maneuver], [Normal tier price (@core-effects)], [A helpful personal status; normal scope and stacking. Harmful statuses need an explicit harm permission.],
  [Restore], [Defend], [Normal tier price (@core-effects)], [Normal scope, stacking and treatment limits. Maneuver has no default permission.],
  [Discover], [Any successful action], [1 Power per question; repeatable], [Only answers that follow from this action, not unrelated or remote investigation.],
  [Tick], [Attack or Maneuver], [1 Power per segment; repeatable], [A separate established clock genuinely advanced by the action, not a duplicate Disposition track.],
  [Disrupt], [Maneuver], [3 Power; once per Maneuver], [Cancel or delay an established prepared action outside the committed script, or remove 1 available GM Woe.],
  [Extra Feat], [Any successful action], [Normal price (@core-effects); once per action unless expressly overridden], [One related secondary accomplishment within the action's scope, not another turn, roll or scripted action.],
))
#columns(2, gutter: 6mm)[
#strong[Exceptions.] Other actions require explicit permission. An exception grants only its named purchase, trigger, cost, frequency and scope; a procedure replacing ordinary Maneuver effects retains that restriction. Each ability that grants an exception states its own limits.

#strong[Objective and script limits.] Tick can't automatically convert segments into Disposition loss or bypass a still-disputed objective. If clock completion would settle the conflict, establish that relationship before scripting.

Disrupt can't generically cancel, replace, reveal or delay a committed scripted action; an ability or scenery procedure must expressly permit interference. Removing Woe can't reverse an existing spend or cancel an accepted payment.

Extra Feat can't duplicate primary Disposition effects, disguise a prohibited purchase, cancel an independent opposing action or achieve an objective outside the stakes.

#strong[Adversary Specials.] Specials that trigger on a successful action follow Running Syntyche @adv-shared-special-timing.

==== Offensive Bonuses
Additional Power, additional Disposition loss and additional status tiers are separate bonuses. Each applies only to the component it names; a bonus meant for more than one must say so. If an effect inflicts both Disposition loss and a status, the ability must name the component a bonus improves, or let you choose.

Attack bonuses don't apply to Feint or finishing procedures unless stated.

=== 10.8 Costs, Failures and Complications <core-costs-failures-complications>
Use normal Effort, Weal, Woe, Tychē Points, tags, Situational Conditions and Truths subject to these restrictions and the limits in @core-conflict-limits-reference.

==== Ordinary Failure
A failed independent test produces no action effect and no Power, including Tag Power. Resolve its outcome under @core-outcomes. Failure alone generates no Woe. It doesn't also authorise an unrelated GM move, automatic injury or additional Disposition loss: the failed and opposing actions establish the volley.

Losing or tying a versus test, or being trumped, likewise generates no automatic failure Woe. Apply this symmetrically to player and GM actors; costs already paid remain spent. Accepting, mitigating or Resisting a complication awards no replacement Woe. Woe buyoffs, ability costs, scenery Dangers and other explicit Woe rules still apply.

==== Complications in Conflicts
Complications from outcomes, Risk dice or Woe stay within the stakes and the action's scale (@core-doubles). They can't duplicate an opposing purchased Effect, freely change the script or cancel an independent action.

A comparison-based complication, including the major complication from a Critical Failure, can't impose additional Disposition loss or a harmful status unless an explicit rule permits it. Severity alone grants no such permission: a major complication doesn't automatically mean injury, immediate defeat or loss of the objective. Independent hazards, Risky triggers, abilities and other explicit rules keep only the consequence permissions they state.

Failure with a Benefit is a fictional opening only: no free purchase, Disposition change, script change or extra action. Cancelling or reducing a complication doesn't reverse failure or revoke a purchased Effect.

Power mitigation addresses the actor's eligible triggered complication, not an opponent's ordinary purchased Disposition effect. Reserve Power for permitted Effects first (@core-doubles). Woe buyoff and eligible Resistance don't require that reservation.

==== Explicit Risks and Harm
Abilities, hazards, Risky rolls, scenery Dangers and other explicit rules may impose their stated consequences. Resolve these separately from ordinary Disposition loss.
   
==== Protected Payments
#strong[What counts.] A protected payment is a consequence accepted in exchange for a benefit: an accepted injury trade (@core-accepting-injury), a running-dry status from paying a cost (@core-running-dry-statuses), an agreed concession cost (@core-defeat-mutual-defeat-concession), or any other cost accepted as payment. Choosing an imposed complication instead of its Woe buyoff doesn't make it a protected payment; mitigation and Resistance still address it where permitted (@core-doubles).

#strong[What can't touch it.] Resistance, armour, prevention, redirection, immunity and incidental clearing, including a double-12 result, can't prevent, reduce or remove a protected payment. Only an exception that names the protected payment can change it. Generic wording such as "cancel harm" isn't enough.

#strong[Disposition.] Generic wording such as ignore harm, cancel a consequence, take the hit or protect an ally doesn't affect shared Disposition. A rule must explicitly mention Disposition to reduce, redirect, restore or prevent its loss.

#strong[Afterwards.] Once recorded, a status can be treated or healed through the applicable procedure. Later healing doesn't refund the benefit, restore Disposition, refresh an injury trade or erase a Scar.
// Starts a new column, because the text above fills this one. Remove the break if the text grows.
#colbreak(weak: true)
// ART: A wounded guard holding a doorway alone while others escape behind.
#art-fill(min: 6cm, file: "47-core_rules-protected_payments.jpg")[A wounded guard holding a doorway alone while others escape behind.]
]
