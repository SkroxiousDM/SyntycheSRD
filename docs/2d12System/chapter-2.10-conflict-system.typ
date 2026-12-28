#import "common.typ": *

== 10. Conflict System <core-conflict-system>
// One two-column block holds all of §10. The included parts carry no wrapper of their own.
#columns(2, gutter: 6mm)[
Use a scripted conflict for a consequential struggle in which opposing sides can make several meaningful tactical decisions. A conflict might be a fight, chase, argument, negotiation, infiltration, battle, supernatural contest, or struggle against a dangerous environment.

Each side declares an intent, establishes its starting Disposition, and secretly chooses three actions. Reveal and resolve those actions one volley at a time. Continue until one side wins, both sides are defeated, or the participants agree to a concession.

#strong[Disposition] measures a side's ability to keep pursuing its objective. It isn't health, ammunition, morale alone, or a count of individual participants.

=== 10.1 When to Use a Conflict <core-when-use-conflict>
Use a scripted conflict when all three conditions are present:
- The outcome matters enough to deserve sustained attention.
- An opponent or significant force can actively resist the intended outcome.
- Several meaningful tactical choices could change how the struggle ends.

Otherwise, use an ordinary roll or resolve the situation without rolling. A named opponent, a dangerous situation, or a large group doesn't automatically require a conflict.

==== Each Side Needs an Objective
State what each side wants to accomplish, not merely what it wants to prevent. Suitable objectives include:
- Hold the bridge until the refugees cross.
- Capture the courier before she reaches the harbour.
- Convince the council to release the prisoners.
- Escape the hunters without revealing the refuge.
- Reach shelter before the storm cuts off the pass.

An objective may be defensive. Holding the bridge until the refugees cross gives the defenders something concrete to achieve. Merely stopping the enemy usually needs more definition.

Environmental opposition also needs a stated outcome: the storm strands the travellers, the fire consumes the archive, or the river carries away the crossing.

=== 10.2 Setup <core-setup>
Complete these steps before scripting:
+ Declare intent and stakes.
+ Choose the conflict type.
+ Establish participants and sides.
+ Calculate starting Disposition.
+ Apply Superiority to both sides and resolve any setup defeat (@core-superiority).
+ Record the adjusted starting Disposition.
+ Establish the acting order and script the first exchange.

==== Intent and Stakes
Each side states what it gains by winning. Establish what losing allows the opposition to do and whether capture, death, permanent injury, exposure, or another lasting consequence is possible.

Discuss what withdrawal or concession could look like.

Intent limits victory. Defeating a side whose objective is to hold a doorway doesn't automatically let the winner kill everyone, seize unrelated possessions, or achieve another objective.

==== Lethal Stakes
Establish lethal stakes before the roll or exchange that could produce a lethal outcome.

Stakes may change when circumstances change, but never retroactively. Explain the new danger and allow affected participants to respond before resolving it.

Lethal stakes make death possible, not automatic (@core-defeat-mutual-defeat-concession).

==== Participants
A participant must be able to contribute to the side's objective. #strong[Backing] the side at setup commits a character to that side's stakes. Helping an action during the conflict likewise makes the helper a participant if they were not already involved.

A character who can't meaningfully contribute may remain outside the conflict. Don't include them merely to increase Disposition. Companions and groups follow @core-shared-disposition-participation.

==== Starting Disposition
The leader normally rolls #strong[2d12 + Disposition skill + highest Edge in that skill's pool]. Divide the result by three, rounding down. Then:
- Add +1 per eligible backer. Backing isn't Help: it costs no pool points and gives no bonus die. Before the leader rolls, each backer explains a meaningful contribution and commits to the side's stakes. A free-Help ability adds nothing more unless it says so.
- Apply flat starting-Disposition bonuses and penalties from abilities, creature rank, conditions, and similar effects; these have no stacking cap.
- Apply a minimum of 1.
- Apply opposing Superiority (@core-superiority).

Record the adjusted total. It stays fixed for the conflict as the recovery cap and compromise reference, even if participants later leave (@core-shared-disposition-participation).

#strong[Adversary exception.] Sides built with Threat use the Running Syntyche setup procedure instead of the leader's Disposition roll.

==== Continuing the Same Conflict
Set fresh Disposition only for a genuinely new conflict with a materially different objective or changed circumstances. Passing through a doorway, changing tactics, or turning a Fight into a Chase doesn't by itself begin a new conflict. Carry forward:
- Current and starting Disposition.
- Used injury trades.
- Taken Out participants.
- Existing injuries, Situational Conditions, Truths, and other continuing effects.

If the type changes, establish the new action skills before the next exchange. Don't reapply setup bonuses merely because the type changes.

=== 10.3 Superiority <core-superiority>
Preparation can weaken an opposing side before the conflict begins. Gain 1 Superiority for each applicable category, to a maximum of 3:
- #strong[Know Thy Foe:] discover an exploitable weakness, motive, fear, or vulnerability.
- #strong[Know Thy Battlefield:] secure an advantageous position or understand circumstances that materially favour your approach.
- #strong[Know Thy Players:] establish a useful plan, alliance, resource, or other preparation.

Each category applies once and requires a distinct material advantage affecting the opposing side and the declared stakes. Rephrasing one advantage doesn't qualify it for several categories.

After all other starting-Disposition modifiers and the minimum of 1, reduce each opposing total by your Superiority, to a minimum of 0. Determine both adjusted totals before resolving the outcome. Superiority isn't tracked or spent afterward.
    
==== Overwhelming Preparation
- Only one side at 0: its opponent wins at no cost, within the declared intent and stakes. Don't script exchanges or calculate compromise.
- Both sides at 0: resolve mutual defeat (@core-defeat-mutual-defeat-concession), without scripting or a winner's compromise. Neither receives an outright or no-cost victory.
- Neither side at 0: record both totals and proceed to scripting.

Resolve setup defeat as recorded: don't restore a total to 1, reroll setup, or compare remainders or Superiority to break a tie. Only opposing Superiority can take a total below the minimum of 1.

Setup defeat inflicts no injury, pool loss or Taken Out by itself, and doesn't satisfy a creature's finishing requirement. Consequences follow the stakes and the victory or mutual-defeat outcome.

// PLAYTEST: retain the existing PC/opposition symmetry and eligibility flag.

==== Preparation and Other Benefits
An asset may retain its normal benefits while also contributing to Superiority. A map might justify preparation and later help an action. These benefits perform different jobs:
- Superiority represents preparation at setup.
- An action tag supplies Power to a particular action.
- A Situational Condition modifies relevant rolls; a Truth establishes what is possible.

Apply each only when its requirements are met. One asset doesn't automatically provide all four.

=== 10.4 Conflict Types <core-conflict-types>
The conflict type determines which skills establish Disposition and resolve actions.
#figure(placement: auto, scope: "parent", table(columns: (17%, 21%, 19%, 16%, 10%, 17%),
  table.header([Type], [Disposition], [Attack], [Defend], [Feint], [Maneuver]),
  [Fight], [Fight or Brawl], [Fight / Brawl / Shoot], [Athletics / Endure], [Deceive], [Notice / Stealth],
  [Chase], [Athletics or Drive/Pilot], [Athletics / Drive], [Athletics / Drive], [Stealth], [Notice / Survival],
  [Argument], [Persuade], [Persuade], [Will], [Deceive], [Empathy],
  [Negotiation], [Persuade], [Persuade], [Empathy], [Deceive], [Investigate],
  [Infiltration], [Stealth], [Stealth / Tech], [Deceive], [Craft], [Investigate],
  [Battle], [Lore, applied to tactics], [Fight], [Endure], [Deceive], [Lore],
  [Spirit Duel], [Arcana], [Arcana], [Will], [Deceive], [Lore],
  [Hack / Netwar], [Tech], [Tech], [Tech], [Deceive], [Investigate],
  [Survive the Wild], [Survival], [Survival], [Endure], [---], [Notice],
))
A dash means the action is unavailable. Settings may add types. Each needs a Disposition skill and a skill for every available action. Use the listed skill that fits the description. An action's name doesn't remove the need for a plausible approach.

=== 10.5 Scripting and Volleys <core-scripting-volleys>
Each exchange contains three volleys.

Each side secretly scripts three actions in order, assigning an eligible participant to each. Both sides commit their scripts before revealing the first volley.

Reveal the corresponding actions together, describe them, and resolve their interaction. Repeat for the second and third volleys unless the conflict ends.

If it continues, script another exchange.
==== Coordination and Rotation
A side may appoint a coordinator to record its script and acting order. The coordinator doesn't have exclusive authority over the group's decisions.
Rotation runs in rounds and carries across exchanges. Each round, every available participant acts once, in any order, and nobody acts in two volleys in a row unless they are the only one available. Helping doesn't count as a turn.    
Update rotation when someone joins, withdraws, or becomes unable to act. Assigning an action that later proves unsuitable doesn't permit a free replacement.

==== Changing a Script
Before revealing a volley, spend 2 Weal for the players' side or 3 Woe for the GM's side.

Replace one unrevealed action. Keep its assigned actor unless an explicit ability allows reassignment.

==== Action Interactions
#figure(placement: auto, scope: "parent", table(columns: (18%, 21%, 23%, 20%, 18%),
  table.header([Your action], [Attack], [Defend], [Feint], [Maneuver]),
  [Attack], [Independent], [Versus], [Attack independent; Feint trumped], [Versus],
  [Defend], [Versus], [Independent], [Defend trumped; Feint independent], [Versus],
  [Feint], [Feint trumped; Attack independent], [Feint independent; Defend trumped], [Versus], [Versus],
  [Maneuver], [Versus], [Versus], [Versus], [Independent],
))
#strong[Action completion.] Independent actions both resolve, even if one defeats a side or takes its actor out. Complete each action's costs, choices and effects before removing a participant because of that action; check victory after both independent actions finish.

A trumped action makes no action roll, generates no Power and produces no normal action Effect. It isn't a Failure with a Benefit, Failure with Complication or Critical Failure, and its Complication die and Risk die aren't rolled. Describe the failed approach briefly. Trumping grants no replacement action or actor reassignment. Costs already paid remain spent; don't pay a cost whose payment trigger never occurs. A separate hazard or explicit consequence applies only if its own trigger occurs. Complications use @core-costs-failures-complications.

In short: Feint beats Defend and loses to Attack; two Attacks, two Defends or two Maneuvers are independent; every other pair is versus.

// PLAYTEST: Feint versus Maneuver is now a versus test (was independent). Check that Maneuver doesn't become the safe answer to every Feint.

==== Independent Tests
Roll against Standard 15, adjusted by explicit difficulty modifiers; statuses and Situational Conditions modify the roll (@core-roll), and Truths decide what is possible (@core-truths). Tags add nothing to the roll. Classify each action's outcome and Power separately under @core-outcomes, and don't compare the actors' totals. A failed action generates no Power. Complete both independent actions before checking defeat or mutual defeat.
==== Versus Tests
Both actors roll, retaining their Complication die and highest other action die (@core-roll). Compare final totals. The higher total wins and generates its Tag Power + 1 Power, plus 1 for every full 3 points of margin. The loser generates no Power, including Tag Power.

Each actor's own retained faces classify their outcome (@core-outcomes). The winner's Critical Success adds +1 Power. Matching dice never override a higher opposing total.
Winning prevents the opposing action's normal effect, even if all Power funds permitted supplementary Effects rather than loss or recovery. Cancelling or reducing the loser's complication doesn't turn their action into a success or prevent the winner's purchased Effects.

On an exact tie, neither action generates Power, produces its normal effect or receives a comparison-based benefit, complication or critical. Costs already paid remain spent. Independent complications, including a triggered Risk die, still resolve under @core-costs-failures-complications.

=== 10.6 Order of Resolution <core-order-resolution>
#strong[Setup]
1. Establish objectives, stakes, participants and exits.
2. Calculate starting Disposition and Superiority.
3. Determine both adjusted totals and resolve any setup defeat (@core-superiority).

#strong[Each exchange]
4. Script the exchange and assign actors.

#strong[Each volley]
Independent actions resolve concurrently: take each of steps 7–18 for both before moving to the next. Neither action waits for the other or changes its roll, and both finish before step 19.

5. Reveal the next volley. The GM may now trigger a listed scenery Danger for 1 Woe (@core-scenery-maneuvers); resolve its status at step 18.
6. Determine the interaction.
7. Pay pre-roll costs; resolve running dry (@core-running-dry).
8. Roll the action dice, and the Risk die if the action is Risky. A trumped action makes no roll.
9. Resolve Invoke and permitted dice manipulation, one ability at a time (@core-dice-manipulation).
10. Classify the outcome from the final retained faces and total, and determine Power (@core-outcomes).
11. Name each complication and its severity, including one the GM buys with Woe (@core-woe); offer Woe buyoff (@core-doubles).
12. After a success, buy any extra Power with Effort or Weal (@core-bonus-dice-effort, @core-weal). Reserve permitted Effects, then spend any surplus on mitigation (@core-doubles). Declare and pay for supplementary Specials (Running Syntyche @adv-shared-special-timing).
13. Resist eligible narrative complications, once each (@core-doubles). No more Power can be bought once Resistance begins.
14. Close supplementary declarations and purchases. Resolve permitted reactions, then uncancelled effects (Running Syntyche @adv-shared-special-timing).
15. Calculate Disposition loss separately from statuses.
16. Offer eligible injury trades.
17. Apply remaining Disposition loss.
18. Resist eligible statuses, stack what remains and resolve tier 6, including explicit creature exceptions.
19. Resolve end-of-volley Specials (Running Syntyche @adv-shared-special-timing), then check removal, victory and mutual defeat.
20. Before the next roll, allow concession proposals.

Repeat steps 5–20 for each volley, and step 4 for each new exchange, until a side is defeated or concedes.

#strong[Ending]
21. Resolve permitted creature finishing procedures before compromise.
22. Settle compromise or concession.
23. Recover each layer only through its own procedure (@core-rest-recovery).

Specific rules override general rules only on the subject addressed.

#include "chapter-2.10-conflict-system-actions.typ"

#include "chapter-2.10-conflict-system-aftermath.typ"

#include "chapter-2.10-area-and-limits.typ"
]
