#import "common.typ": *
#import "adversaries-common.typ": statblock

== 6. Running Adversaries <adv-running-adversaries>
#columns(2, gutter: 6mm)[
=== 6.1 Setup <adv-setup>
+ State intent, stakes and exits for both sides (Core Rules @core-setup). State whether death is possible before any roll.
+ Before calculating starting Disposition, record any eligible phased-boss designation and fixed Start/Cornered Special assignments (@adv-eligibility-fixed-designation). Designate at most one phased boss per side; designation adds no Threat or Woe.
+ Work out the side's starting Disposition:
  + Find each participant's value for this conflict type: 2 × Threat if it's strong in it, half Threat rounded up if it's poor in it, or Threat for any other type. Use the highest value on the side.
  + Add 1 for each other participant. A minion group is one participant.
  + Add 1 for each power tag relevant to this conflict on the participant whose value you used. If two are level, the GM chooses which one to use.
  + Apply Ambush (+2 when eligible) and other flat setup modifiers, then a minimum of 1, then opposing Superiority.

  Work out both sides' adjusted totals before you resolve setup. If only one is 0, its opponent wins at no cost within the stakes. If both are 0, resolve a mutual defeat. Neither result starts scripting or activates phases. Record the adjusted starting Disposition for the recovery cap and compromise. Don't add a setting bonus that the listed Threat already includes.
+ Use the current session Woe pool. At session start, initialize it to 2 Woe per PC. Add this encounter's Difficulty extras and eligible introduction Woe once; count campaign introduction Woe only once. Don't refill merely because a conflict begins.
+ Commit one three-action script for the side, assigning an eligible participant to each action. A minion group is one participant, not one actor per Body.

#emph[Example:] a Bounty Veteran and a Hired Gun face the party in a Fight. The Veteran is strong in a Fight, so his value is 10. The Hired Gun adds 1. Two of the Veteran's tags are relevant, #emph[silver-and-wood shot] and #emph[twenty years of hunts], for +2. Their side starts at 13.

=== 6.2 Scripting <adv-scripting>
Each exchange is three volleys. Commit three actions and their actors before the first reveal (Core Rules @core-scripting-volleys).
- Track rotation continuously across exchanges: every available participant acts before anyone repeats; no consecutive turns unless only one participant is available.
- Consider opening with the strongest eligible actor's Best action.
- Vary the script to avoid predictable patterns; repeating an action category is legal when actors and rotation permit it.
- Consider a Defend or Maneuver when the side's shared Disposition is under half its starting value. These are tactical suggestions, not mandatory scripts.
- Show the Tell before the Best action; telegraph an opening action before its reveal.
- Update rotation when a participant leaves or becomes unable to act. A boss side has its own turn rule (@adv-bosses-escorts). An unsuitable or unperformable assigned action grants no free actor replacement; normal script changes retain the assigned actor unless an explicit ability permits reassignment.
- Disarm disables the named asset, not automatically an action category. If another plausible approach remains, the assigned actor may use it; switching gear doesn't change the script. Otherwise the action may be lost. Before reveal, the GM may pay 3 Woe (2 with an eligible Leader) to change the unrevealed action, not its actor.

=== 6.3 Action Results <adv-action-results>
Adversary actions follow Core Rules @core-scripting-volleys[§]--@core-costs-failures-complications[]: Attack, Defend, Feint and Maneuver, versus tests, outcomes, supplementary Effects and automatic success. Only these points are specific to adversaries:

- #strong[Threat isn't personal.] Defend restores shared Disposition only. It doesn't restore a personal Threat track, heal statuses or return a Taken Out participant.
- #strong[Woe.] Failed independent actions, versus losses, ties and trumped actions generate no automatic failure Woe for either side. Explicit Woe triggers still apply (@adv-woe-economy).
- #strong[Resolution order.] Check eligible Last Stand before final settlement (@adv-last-stand). For a phased boss, check thresholds only after removal and victory are determined and the conflict continues without pending defeat (@adv-phase-checks-benefit-timing). Use @adv-shared-special-timing for shared timing and @adv-fail-safe[§§]--@adv-deferred-special-injuries[] for Special aftermath timing.

=== 6.4 Woe Economy <adv-woe-economy>
Gain Woe from player-bought dice, Escalation (+1), a dangerous circumstance becoming relevant (+1, at most 1 per scene; Core Rules @core-woe), and complication buyoffs at original severity: minor +1, moderate +2, major +3. Failed independent actions, versus losses, ties and trumped actions generate no automatic failure Woe, for either player or GM actors. Accepting, mitigating or Resisting a complication grants no replacement Woe. Explicit costs, scenery Dangers and other separately triggered rules retain their stated permissions (Core Rules @core-costs-failures-complications).

#figure(table(columns: (68%, 32%),
  table.header([Spend], [Cost]),
  [Bonus die on an adversary roll], [1 per die, max +2 including free dice],
  [Fire a Special], [1--3],
  [Reinforcements], [1--3 by Rank (@adv-reinforcements)],
  [Change an unrevealed scripted action before reveal], [3 (2 with an eligible Leader)],
  [Tick a danger clock], [1 per segment],
  [Cancel an NPC complication before mitigation], [Original severity: 1/2/3],
  [Extra Shrug], [1],
  [Trigger a listed scenery Danger], [1],
))
Spend on the Best action early. Unspent Woe at session end is wasted tension. Failure grants no additional unrelated GM move or extra harm. Comparison-based complications, including Critical Failure, cannot impose harmful statuses or additional Disposition loss without explicit permission. They remain within the established danger and stakes and cannot cancel an independent action or change the script.

To cancel an NPC complication, pay existing Woe in full before mitigation; Woe cannot be overrun. Otherwise, the NPC may mitigate with surplus action Power after reserving its Effects (Core Rules @core-doubles). These permissions grant ordinary NPCs no Effort, narrative Resistance or generic Woe-to-Power purchase.

=== 6.5 Reinforcements <adv-reinforcements>
A reinforcement adds 1 to current shared Disposition only, even above the original adjusted starting value. Calling one costs 1 Woe for a minion group or Minor, 2 for Established, and 3 for Great or Paramount. Reinforcements don't raise starting Disposition, the normal recovery cap or the compromise reference (Core Rules @core-shared-disposition-participation, @core-compromise). Defend and other recovery restore only up to the original start unless explicitly overridden. At or above the cap, restore nothing and don't remove an existing excess; other permitted Defend purchases remain available. Removal subtracts nothing, except on a boss side, where a reinforcement joins as an escort with its own share (@adv-bosses-escorts). Joining participants enter continuous rotation under Core Rules @core-scripting-volleys; arrival grants no extra scripted action, free actor reassignment or setup recalculation. Only a genuinely new conflict establishes a new start. Boss phase references and thresholds remain fixed (@adv-setup-fixed-thresholds). During a Last Stand volley, reinforcement arrival remains legal under its own timing, but it can't raise the pending-defeat side above 0 (@adv-last-stand).

// PLAYTEST: Finite named shared reserves; action-free calls use a pre-reveal window.
Before setup record a side-wide roster with named cards and available copies. Each caller uses only its listed package. Check prerequisites before payment; pay fully and mark selected copies committed immediately. Committed or previously arrived copies are unavailable to all callers. Each copy enters once. Withdrawal, removal or defeat replenishes no reserve. Add no copies during the conflict without a scenario exception established before setup.

Activate action-free calls between volleys, before the next reveal. They can't interrupt rolls, action resolution or end-of-volley/exchange-end procedures. The initial call window follows resolution of setup defeat when the conflict proceeds to scripting, before the first reveal. Multiple activations require package permission, full payment and separate available copies. A call before volley three may arrive that exchange end; no new call may be inserted after volley three resolves to arrive immediately. Preserve all participation, communication, route and phase prerequisites. Last Stand opens no call window.

At an eligible exchange end, resolve arrivals after defeat determination and eligible phase checks (@adv-shared-special-timing). No arrival reverses finalized defeat, reopens the preceding phase check or creates an additional check. Preserve explicit recovery prohibitions, including Last Stand. Packages allowing route-delayed arrival check the route at that step; blocked copies stay committed without further payment. Don't infer unlisted timing, route or communication requirements for another package.

At conflict end, clear unresolved arrival records without refund or restoration to that conflict's reserve. Dispatched characters remain in the fiction. A later arrival is a new fictional event consistent with settlement, not retroactive reinforcement or automatic reopening. Don't reset reserves to resume the same contest as a fresh conflict. Establish any genuinely new conflict's reserve availability through its setup.

=== 6.6 Minion Bodies <adv-minion-bodies>
Minion groups have Bodies (3--6) instead of Shrugs. Bodies don't change a group's Threat or its starting ratings: a group of 3 and a group of 6 use the same card. Each successful Attack outside a conflict drops 1 Body. Extra Power spent on Extra Feat drops another. At half Bodies or fewer, ratings drop by 1. At zero, the group is gone. Morale usually ends it sooner. Ordinary conflict Disposition loss removes no Bodies and doesn't deplete an individual Threat share. A group represented by one entry is one participant for rotation and area-effect loss bonuses.

=== 6.7 When Adversaries Win Or Lose <adv-when-adversaries-win-lose>
- #strong[Defeat.] A side loses at 0 Disposition or when nobody can continue pursuing its objective. Complete independent actions before checking victory. An eligible Last Stand may postpone defeat at 0 for one final volley (@adv-last-stand); finish that extension before finishing procedures or settlement. Defeat isn't automatic death or injury; outcomes stay within intent and stakes. Removal subtracts no Disposition, except on a boss side (@adv-bosses-escorts). If both sides are defeated in the same volley, or both start at 0 after Superiority, use mutual defeat, not a winner's compromise (Core Rules @core-superiority, @core-defeat-mutual-defeat-concession). Simultaneous setup defeat scripts no exchanges and doesn't itself inflict injury, drain pools, Take Out an individual or satisfy a finishing requirement.
- #strong[No injury trade.] Ordinary adversaries and minion groups can't use it (Core Rules @core-npcs-harm). A named rival built as a full PC can, subject to Core Rules @core-accepting-injury: once per character per conflict, at most one participant per Attack or Feint.
- #strong[Compromise.] Resolve deferred Special applications before ordinary existing-injury credit; include any eligible Fail-safe assignments under @adv-fail-safe. Neither procedure changes the ordinary compromise grade. Use the winner's original adjusted starting Disposition recorded at setup, unchanged by reinforcements. Remaining Disposition at or above that start means none lost; use the final remaining total, not cumulative loss or a separate reinforcement ledger. Use the starting Disposition lost: none = None; more than 0 but less than half = Minor; at least half but less than three-quarters = Significant; three-quarters or more = Major, without rounding. Negotiate one outcome-first package. Injury tiers 2/3/4 guide its severity, not automatic additions. Credit eligible existing injuries once. NPCs may use eligible reduction against imposed compromise statuses, not agreed payments; Resistance doesn't revoke the loser's concession or create a replacement injury cost (Core Rules @core-compromise).
- #strong[Concession.] Offer one before the next roll (Core Rules @core-defeat-mutual-defeat-concession); one third of starting shared Disposition is a tactical prompt, not a restriction. Propose concrete gains and retained interests suited to the opponent: humans may surrender, beasts may be distracted or allowed to flee, and a Boss may negotiate retreat. Guardians don't normally offer concessions. If accepted, apply the agreed terms without another roll or an additional compromise unless included. Recorded deferred Special applications remain imposed, Resistable Special effects under @adv-deferred-special-injuries; concession terms must acknowledge them and can't waive them or turn them into protected payments. Don't add an unstated retreat benefit or danger-clock tick.

=== 6.8 Outside Conflicts <adv-outside-conflicts>
- #strong[Passive opposition.] Difficulty = 14 + the adversary's relevant rating. A Minor's Defend (Fair +1) gives 15; an Established Steward's Defend (+4) gives 18. This outside-conflict procedure doesn't replace Standard 15 for independent conflict tests.
- #strong[Active opposition.] Roll versus: 2d12 + rating.
- #strong[Harm to adversaries.] Attack Power inflicts statuses as normal. Apply at most one eligible NPC reduction per application. Tier 6 applies the status's established scope and breaking-point procedure; explicit creature replacements apply only where stated. Apply any explicit creature-specific status ceiling from the setting. Don't introduce Disposition loss outside conflicts.

=== 6.9 Other Conflict Types <adv-other-conflict-types>
The same card runs any type in Core Rules @core-conflict-types. Swap Attack, Defend, Feint and Maneuver for that type's skills and keep the ratings, Threat and Woe costs. Rename Specials to fit: Covering Move becomes support for an ally's argument, Lockdown a sealed network in a Hack. A reskin still needs a plausible approach and can't widen intent, stakes or effect permissions.
#include "chapter-adversaries-part-2-special-rulings.typ"

// Starts a new column, because the text above fills this one. Remove the break if the text grows.
#colbreak(weak: true)
// ART: A towering stone guardian fitting its own broken arm back into place.
#art-fill(min: 6cm, file: "54-adversaries-guardian_self_repair.jpg")[A towering stone guardian fitting its own broken arm back into place.]
]

#include "chapter-adversaries-part-3.typ"
