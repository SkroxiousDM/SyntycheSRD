#import "common.typ": *

== Learn to Play <core-learn-to-play>
#columns(2, gutter: 5mm)[
These units teach one session's worth of rules in order, using one character, Tarin. They summarise. Where a summary and a full rule differ, the full rule wins.

=== Unit 1: What Play Looks Like

Play is a conversation. The GM describes, you say what your character does, you roll if needed, and the situation changes.

#figure(table(columns: (22%, 39%, 39%),
  table.header([], [Players], [GM]),
  [*Describes*], [What their characters try, and how], [The world, its people and what happens],
  [*Decides*], [Their characters' choices and risks], [The Difficulty, the danger and what opponents do],
  [*Rolls*], [For their characters], [For opposition, where a rule calls for it],
  [*Records*], [Their own pools, statuses and points], [Woe, opposition and established facts],
))

Roll only when the outcome is *uncertain* and it *matters*. Otherwise the action simply happens.

Tarin is in a customs office. He needs a copy of a shipping ledger.

- *GM:* "The clerk has stepped out. The ledger lies open on his desk."
- *Player:* "I close the office door so the draught won't turn the pages."
- *GM:* "Done. No roll."
- *Player:* "Then I copy the ledger before the clerk gets back."
- *GM:* "That's uncertain, and it matters. Let's agree what it takes."

Full rule: Core Rules @core-core-resolution and @core-difficulty-ladder.

=== Unit 2: Your Character at a Glance

Tarin's character fits in one sentence: "I am a *Light-Fingered Explorator* who *Always Has an Escape Plan*." The three parts are his Descriptor (temperament), Playbook (role and methods) and Focus (distinctive pursuit).

*Pools* are what you spend to try harder or resist harm. *Edge* makes a pool cheaper to use.

#figure(table(columns: (40%, 30%, 30%),
  table.header([Pool], [Points], [Edge]),
  [Sōma (strength, endurance)], [11], [1],
  [Mētis (speed, stealth)], [13], [2],
  [Psychē (wits, notice)], [9], [0],
  [Pneuma (will, presence)], [9], [0],
))

A *skill* adds to your roll. A skill not listed adds nothing.

#figure(table(columns: (22%, 78%),
  table.header([Rating], [Skills]),
  [+4], [Survival],
  [+3], [Athletics, Notice],
  [+2], [Fight, Investigate, Stealth],
  [+1], [Endure, Lore, Persuade, Shoot],
))

- *Specialisation:* Athletics (Climbing), a free die when it directly applies.
- *Knowledge:* River Trade Routes; Customs Paperwork.
- *Effort Level:* 1. He can use Effort once on a roll.
- *Tychē Points:* 3 at the start of each session.

A *tag* is a short truth about your character. When it helps, it gives Power on a success. When it causes trouble, the GM can offer you a Tychē Point to accept that trouble. Tags never change the roll.

#figure(table(columns: (50%, 50%),
  table.header([Tag], [Helps Tarin]),
  [_My Hands Have a Mind of Their Own_], [handle things without drawing notice],
  [_Unattended Means Unclaimed_], [spot something useful to take],
  [_I Bring People Through_], [find and pace a route for others],
  [_The Land Leaves Signs_], [follow trails and read changes],
  [_I Know How I Am Leaving_], [find exits and plan a withdrawal],
  [_I Never Stake Everything_], [keep something in reserve],
))

- *Tracker.* When he buys Discover while tracking or reading signs, he gets two answers.
- *Exit Strategy.* In each new scene, he may ask one free question about exits or escape routes.
- *Gear:* spear (+1 Maneuver tag) and hatchet (+1 Attack tag), a tinderbox and a whistle. Normal load.
- *World Belief:* "Locked gates decide who goes free. I have been shut in, so I will open a way out for those who can't."
- *Self Belief:* "Nobody should be left without a way out. I will keep a fallback for my companions, even when it costs me."
- *Other Belief:* "Mira takes on too much alone. She stands up for us, so I will have her way out ready."
- *Goal:* "Copy the shipping ledger. It is done when I leave with the copy."
- *Instinct:* "When I enter a room, I find the way out first."
- *Circle:* River Boatmen. *Contact:* Nell, a ferry pilot.

Full rule: Core Rules @core-character-creation; Generic Descriptors, Playbooks and Focuses.

=== Unit 3: From Intention to a Roll

Before the dice, agree six things.

#figure(table(columns: (34%, 66%),
  table.header([Agree], [For Tarin]),
  [*1. Goal:* what you want], [A copy of the ledger.],
  [*2. Approach:* how you do it], [He copies quickly and quietly at the desk, using Stealth.],
  [*3. Permission:* can you try?], [Yes. The ledger is open, and he can write.],
  [*4. Requirement:* what the whole goal takes], [A 3-segment clock, _Copy the Ledger_. Fewer segments give a partial copy.],
  [*5. Difficulty:* the target], [Standard 15.],
  [*6. Danger:* what could go wrong], [The clerk returns and spots him.],
))

A *clock* is a row of boxes that you fill as you make progress. Common targets are Routine 9, Easy 12, Standard 15 and Hard 18.

Then check what applies. Tarin's Stealth is +2. No status or Condition applies. His tag _My Hands Have a Mind of Their Own_ can give 1 Power if he succeeds. He could spend Effort for a bonus die (3 − 2 Edge = 1 Mētis) but chooses not to. The requirement can't change after the roll.

Full rule: Core Rules @core-roll, @core-difficulty-ladder and @core-effects.

=== Unit 4: Read the Dice

Roll two d12s. One is your *Complication die*; make it a different colour. Always keep *the Complication die*, whatever it shows, and *the highest other die*. Discard the rest. Add the two kept dice, your skill and any modifiers. Meet or beat the Difficulty to succeed.

#figure(table(columns: (17%, 61%, 22%), align: horizon,
  table.header([Roll], [Dice], [Total]),
  [Two dice], [#die("4", "Complication", comp: true)#die("12", "Action")], [4 + 12 + 2 = *18*],
  [With a bonus die], [#die("4", "Complication", comp: true)#die("5", "Discarded", keep: false)#die("11", "Bonus")], [4 + 11 + 2 = *17*],
))

You can add at most two bonus dice. You can't keep a lower die to make the kept pair match.

Full rule: Core Rules @core-roll, @core-bonus-dice-effort and @core-dice-manipulation.

=== Unit 5: Read the Outcome

The two kept dice answer two questions.

+ *Did you succeed?* Compare the total with the Difficulty.
+ *Which outcome?* Compare the Complication die with the other kept die, faces only. The table's first column shows how the Complication die compares.

#figure(table(columns: (24%, 38%, 38%),
  table.header([Die], [Total meets 15], [Total below 15]),
  [*Lower*], [*Clean Success* \ #die("4", "Complication", comp: true, small: true)#die("12", "Action", small: true) \ You succeed.], [*Failure with a Benefit* \ #die("3", "Complication", comp: true, small: true)#die("8", "Action", small: true) \ You fail, but get an opening.],
  [*Higher*], [*Success with Complication* \ #die("9", "Complication", comp: true, small: true)#die("7", "Action", small: true) \ You succeed, and something goes wrong.], [*Failure with Complication* \ #die("8", "Complication", comp: true, small: true)#die("3", "Action", small: true) \ You fail and suffer a complication.],
  [*Matching*], [*Critical Success* \ #die("8", "Complication", comp: true, small: true)#die("8", "Action", small: true) \ 1 extra Power and a flourish.], [*Critical Failure* \ #die("5", "Complication", comp: true, small: true)#die("5", "Action", small: true) \ A major complication.],
))

The GM may also call a roll Risky, which adds a separate die (@core-risky-rolls). That rule is optional.

Full rule: Core Rules @core-outcomes.

=== Unit 6: Turn Success into Results

Only a successful roll makes *Power*.

#figure(table(columns: (78%, 22%),
  table.header([You get], [Power]),
  [For succeeding], [1],
  [For each full 3 points above the Difficulty], [+1],
  [For each relevant tag, at most 2], [+1],
  [For a Critical Success], [+1],
))

You spend Power on *Effects*, which are what your action accomplishes. Tarin buys *Tick*: 1 Power fills 1 clock segment. Power you don't spend becomes *Weal*, which the party shares (at most 6).

After a success you can spend Effort for +1 Power, within your Effort Level. It can't turn a failure into a success.

#figure(table(columns: (27%, 15%, 18%, 40%), align: horizon,
  table.header([Dice], [Total], [Power], [Result]),
  [#die("4", "Complication", comp: true, small: true)#die("12", "Action", small: true)], [18], [3], [*Enough.* The clock fills. He has the copy.],
  [#die("3", "Complication", comp: true, small: true)#die("11", "Action", small: true)], [16], [2], [*Short.* 2 of 3 segments: only part of the ledger.],
  [#die("9", "Complication", comp: true, small: true)#die("7", "Action", small: true)], [18], [3], [*Complication.* He has the copy, and the clerk returns early.],
  [#die("3", "Complication", comp: true, small: true)#die("8", "Action", small: true)], [13], [0], [*Failure with a Benefit.* No copy, but the clerk's key ring hangs by the door.],
))

#sidebar("A purchased Effect stays")[
  A successful roll isn't the goal. The Effects you buy are what you achieve, and a complication can't cancel or empty them.
]

Full rule: Core Rules @core-outcomes and @core-effects.

=== Unit 7: Handle Trouble

Tarin rolls 9 on the Complication die and 7: a total of 18 and *3 Power*, with a complication. The GM says what happens and how bad it is *before* anyone responds: "The clerk returns early and starts asking questions. This is *minor*."

#figure(table(columns: (24%, 58%, 18%),
  table.header([Severity], [Impact], [Buyoff]),
  [Minor], [Changes your next decision or makes a limited problem], [1 Woe],
  [Moderate], [Changes the scene or makes a large new problem], [2 Woe],
  [Major], [Escalates sharply or causes lasting trouble], [3 Woe],
))

Answer in this order.

#figure(table(columns: (55%, 45%),
  table.header([Step], [Tarin]),
  [*1. Hear it* and its severity.], [Minor: the clerk asks questions.],
  [*2. Buy it off?* Give the GM Woe to cancel it all.], [He declines to pay 1 Woe.],
  [*3. Assign Power.* You may buy more with Effort or Weal. Fund your Effect first.], [All 3 Power goes to the clock.],
  [*4. Mitigate.* Each spare Power lowers it one step.], [He has none spare.],
  [*5. Resist* what remains once, lowering it one step.], [He declines.],
  [*6. Record it.*], [The clerk is asking around.],
))

No more Power can be bought once Resistance begins. To *Resist*, roll 2 dice plus your Edge in the fitting pool and read the highest. You pay that pool without subtracting Edge.

#figure(table(columns: (36%, 22%, 14%, 14%, 14%),
  table.header([Highest die], [Two or more 12s], [9–12], [5–8], [1–4]),
  [Pool cost], [0, and clear a tier-1 status], [1], [2], [3],
))

Resisting a harmful status lowers it by 2 tiers.

Full rule: Core Rules @core-doubles and @core-resistance-harm-recovery.

=== Unit 8: Fictional Elements

Four kinds of fact can matter to a roll. Each does a different job.
  
Suppose Tarin has a cut hand and poor light, and rolls 4 and 12: 4 + 12 + Stealth 2 − _cut hand_ 2 − _dim lamplight_ 2 = *14*. He needs 15, so he fails. One status and one Condition both count. Among several of the same kind, use only the highest helpful and the highest harmful.

Full rule: Core Rules @core-tags, @core-personal-statuses, @core-situational-conditions and @core-truths.
  
#figure(table(columns: (30%, 42%, 28%),
  table.header([Element], [On the roll], [Ends when]),
  [*Tag* \ who you are \ _My Hands Have a Mind of Their Own_], [1 Power on a success. No modifier.], [It stays.],
  [*Personal status* \ a state you are in \ _cut hand −2_], [−2 to actions that need that hand.], [Treated and healed.],
  [*Situational Condition* \ an outside circumstance \ _dim lamplight 2_], [−2 to reading and copying.], [Someone brings more light.],
  [*Truth* \ an established fact \ _the office has one door_], [No modifier. It decides what is possible.], [The fact changes.],
))

=== Unit 9: Resources

#figure(table(columns: (24%, 52%, 24%),
  table.header([Resource], [Use it to], [Keeps]),
  [*Pools* \ each PC], [pay for Effort, Help, Resistance and some abilities], [Spent until recovered],
  [*Tychē Points* \ each PC], [reroll or add +2 (Invoke), declare a minor fact, or Resist at no cost], [3 each session; at most 6],
  [*Weal* \ the party], [add dice or Power, ask a question, create a Truth and more], [At most 6; lose 1 each scene],
  [*Woe* \ the GM], [add complications, power opponents and escalate], [2 per PC each session],
))

A *compel* is an offer of trouble that fits a tag, a Scar, a Belief or your Instinct. "_Unattended Means Unclaimed_. The clerk's seal ring is right there. You pocket it."

- *Accept:* it happens, and Tarin gains 1 Tychē Point.
- *Refuse:* Tarin pays 1 Tychē Point. With none to pay, he accepts and gains the point.

You *run dry* when a cost empties a pool or is more than it holds. If Tarin has 1 Pneuma and must pay 2, he pays 1 and takes a harmful status of tier 1 + the 1 point he couldn't pay. It doesn't take him out or refill the pool.

Full rule: Core Rules @core-tyche-points, @core-weal-woe and @core-running-dry.

=== Unit 10: A Conflict

Use a *conflict* when the outcome deserves sustained attention, an opponent can resist, and several tactical choices could change the ending.

Kade, Mira and Tarin want to get their friend through a warehouse gate. Two guards want to hold them until help arrives. The stakes are capture and nonlethal injury. Each side has *Disposition*, its shared ability to keep going: 8 each. Each side then secretly picks three actions, in order, and who takes each.

#figure(table(columns: (24%, 76%),
  table.header([Action], [What Power does]),
  [*Attack*], [Removes opposing Disposition equal to the Power committed, plus 1],
  [*Defend*], [Restores 1 Disposition per Power, up to your starting value],
  [*Feint*], [Removes Disposition as Attack does],
  [*Maneuver*], [Buys an edge, such as a bonus die or −3 to the other side],
))

*Feint beats Defend and loses to Attack*; the beaten action isn't rolled. Two Attacks, two Defends or two Maneuvers are *independent*. Every other pair is *versus*: the higher total wins.

#figure(table(columns: (30%, 46%, 12%, 12%),
  table.header([PCs / guards], [What happens], [PCs], [Gds]),
  [*1.* Maneuver / Maneuver], [Independent. Mira gets a bonus die. The next PC takes −3.], [8], [8],
  [*2.* Mira Attacks / Defend], [Mira wins 15 to 13 with 2 Power. The guards lose 3.], [8], [5],
  [*3.* Tarin Defends / Feint], [Feint beats Defend. The guard can remove 3.], [7], [5],
))

Before that loss applies, Tarin accepts _sprained shoulder −3_: he holds the gate open while the others push through. This *injury trade* cancels 2 loss, so the PCs lose only 1. He can do it once per conflict.

Neither side is at 0, so both pick three more actions. A side loses at 0, or when nobody can pursue its goal. A side may also offer to concede between volleys.

Full rule: Core Rules @core-conflict-system and @core-accepting-injury.

=== Unit 11: Continuing

Suppose the PCs win with 4 of their 8 Disposition left. They lost half, so they owe a *Significant* compromise: one agreed cost on their victory. Tarin's shoulder can count toward it once.

#figure(table(columns: (24%, 38%, 38%),
  table.header([Track], [After the gate], [It comes back when]),
  [*Disposition*], [The fight is over], [A new conflict starts],
  [*Pools*], [Spent points stay spent], [You rest],
  [*Statuses*], [_sprained shoulder −3_ stays], [Treatment and healing time],
))

Ordinary treatment takes the shoulder to −2. One full day of safe rest then takes it to −1; one more full night removes it.

His Goal earns 1 *XP*. 6 XP buys an *Advance*.

Full rule: Core Rules @core-rest-recovery, @core-treatment-healing, @core-compromise and @core-advancement.
]
