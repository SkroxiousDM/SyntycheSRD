#import "common.typ": *
#chapter("Running Syntyche", [Build opposition on an index card, budget the fight, script it, and run it through the conflict system. Terse reference for the GM.], epigraph: [Every adversary has one thing it is clearly best at. Show the table the Tell.])

#import "adversaries-common.typ": statblock

== 1. Principles <adv-principles>
#columns(2, gutter: 6mm)[
- #strong[No pools.] Ordinary adversaries don't track Sōma, Mētis, Psychē or Pneuma. #strong[Grit] sets what they can bring to their side's starting Disposition. #strong[Shrugs] are free Resists. Rivals built as full PCs use their PC resources and applicable exceptions.
- #strong[Tags give Power.] Ratings don't include tags. On a success or a won versus roll, each relevant power tag adds +1 Tag Power, to a maximum of +2 per action, as it does for PCs (Core Rules @core-outcomes). Power from a Role trait or a Special counts towards the same maximum, except Heavy Hitter (@adv-building-adversary, Step 3) and Savage Bite (@adv-kind-packages). A failure or lost versus roll gives none. PCs can Discover, Suppress and compel an adversary's tags.
#colbreak()
- #strong[Woe is fuel.] Ordinary adversaries buy bonus dice (1 Woe each, max +2 including free dice) and fire Specials with Woe. They never use Effort and can't overrun Woe costs.
- #strong[One best action.] Every card has one clearly best action and a #strong[Tell] that hints at it. Give the players something to script around.
- #strong[Index-card size.] If it doesn't fit on a card, cut it.
]

== 2. The Card <adv-card>
```
NAME — Kind · Rank · Role                                Grit N
Strong in: type N · Poor in: type N · Shrugs N · Armour N
Attack +N · Defend +N · Feint +N · Maneuver +N · Other +N
Harm: status (source)
Power tags: … · Weakness tags: …
Kind: traits from the Kind package
Role: role trait
Specials: Name (Woe cost): effect
Tell: the visible sign before it uses its Best action
Wants: what it is after in this scene
```
#figure(table(columns: (16%, 84%),
  table.header([Field], [Meaning]),
  [Grit], [Sets the adversary's ratings and its Disposition value. It isn't a personal track.],
  [Strong in], [One conflict type, or up to two for a Great or Paramount adversary, where its Disposition value is 2 × Grit.],
  [Poor in], [One conflict type where its Disposition value is half Grit, rounded up.],
  [Shrugs], [Free Resists per scene; each cuts an incoming status by 2 tiers. Extra Shrugs cost 1 Woe. Subject to the one-reduction limit below.],
  [Armour], [−1 tier of physical harm per point; subject to the one-reduction limit below.],
  [Ratings], [Bonus on each conflict action. Other covers rolls outside a conflict.],
  [Harm], [Status inflicted by a successful Attack outside a conflict. Tiers equal Power.],
))

In every other conflict type, its Disposition value is its Grit.

#strong[Reduction and payments.] Ordinary NPCs apply at most one eligible reduction per imposed status application (Core Rules @core-npcs-harm); don't stack Armour and repeated Shrugs against the same status. Neither reduces ordinary shared Disposition loss or protected payments. General immunity, prevention and redirection likewise can't cancel accepted injury trades, running-dry statuses, agreed concession costs or other accepted payments (Core Rules @core-costs-failures-complications). Later treatment or healing follows its own rules and refunds no benefit.
#pagebreak()
== 3. Building an Adversary <adv-building-adversary>
#columns(2, gutter: 6mm)[
=== Step 1 — Concept and Kind
One line: who it is and what it wants. Pick a #strong[Kind]: Human, Beast or Guardian (@adv-kind-packages), or a Kind supplied by the setting.

=== Step 2 — Rank
]

// PLAYTEST: Grit, Disposition values and formula ratings.
#figure(table(columns: (20%, 8%, 18%, 19%, 10%, 11%, 14%),
  table.header([Rank], [Grit], [Strong / other / poor], [Best / Fair / Weak], [Shrugs], [Weakness tags], [Specials]),
  [Minion group (3--6 Bodies)], [3], [6 / 3 / 2], [+2 / +1 / −1], [Bodies], [1], [1 group trait],
  [Minor], [3], [6 / 3 / 2], [+2 / +1 / −1], [0], [1], [1],
  [Established], [5], [10 / 5 / 3], [+4 / +2 / +0], [1], [1], [2],
  [Great], [8], [16 / 8 / 4], [+6 / +3 / +1], [2], [2], [3],
  [Paramount], [12], [24 / 12 / 6], [+8 / +4 / +2], [3], [2], [4],
))
#columns(2, gutter: 6mm)[
Rank is how dangerous it is #emph[now]. It sets every number on the card except Armour and the number of power tags.

Settings supply any Kind-specific construction exceptions; don't add a setting bonus again when its listed Grit already includes it.

#strong[Other Grit values.] Divide Grit by 3 and round up to find the Fair rating. Best is twice Fair, and Weak is Fair − 2.

#strong[Strong and poor conflicts.] Choose one conflict type the adversary is strong in and one it is poor in (Core Rules @core-conflict-types). A Great or Paramount adversary can be strong in a second type. Base both on who it is: a duellist is strong in a Fight, and a proud lord may be poor in an Argument.

#strong[Armour.] Set Armour by what it wears or what covers it, not by Rank.

#figure(table(columns: (72%, 28%),
  table.header([Protection], [Armour]),
  [None], [0],
  [Light armour or thick hide], [1],
  [Heavy armour or plating], [2],
))
Armour never goes above 2. For an unusually tough adversary, such as a dragon or war machine, add 1 Shrug to its Rank's number, or 2 if it's exceptional.

#strong[Tiers.] Minion groups are the mob. Minor and Established are rivals. Great and Paramount can serve as bosses, but Rank alone doesn't grant Boss Phases. Explicit phased-boss designation follows @adv-eligibility-fixed-designation.

Use +4 as a starting-PC benchmark: a top skill, since tags supply Power rather than a roll bonus. It isn't a universal maximum. With one bonus die, that PC wins a versus roll about this often against an adversary that rolls no bonus dice:

#figure(table(columns: (28%, 14%, 14%, 14%, 14%, 16%),
  table.header([Adversary rating], [+0], [+2], [+4], [+6], [+8]),
  [PC win chance, ties split evenly], [81%], [72%], [62%], [50%], [about 39%],
))
Each Woe die you add moves the odds back toward the adversary. These are roll benchmarks, not encounter-win predictions; versus totals, the Complication die, critical outcomes and ability-created matches follow Core Rules @core-outcomes and @core-scripting-volleys. The listed benchmarks aren't current encounter-balance validation.

==== Paramount limits <adv-paramount-limits>
A Paramount adversary can be beaten, but not every victory is open from the start. These limits apply in every conflict type, to anyone who opposes it.

// PLAYTEST: Paramount outcome limits.
- #strong[A win can drive it off, but can't kill or capture it.] Permanently destroying a construct or spirit counts as killing it.
- #strong[A win can gain concessions from it, but can't make it give up what its card says it Wants.]

#strong[Getting past a limit.] The PCs must know one of its weaknesses and have a real means to use it. Knowing that the Drowned King fears his true name isn't enough; they also need the name.

#strong[Set the goal at setup.] The PCs can't raise their goal during the conflict. If they set out to drive it off, killing or capturing it takes a new conflict. If they set out to kill or capture it, learning the weakness during the fight counts.

Tell the players about a limit before they commit to a goal it blocks.

=== Step 3 — Role
The Role names the Best action and gives one trait. Assign Fair to two other actions and Weak to the last. A Beast or simple machine has no Feint: it gets Best, Fair, Fair.

#figure(table(columns: (17%, 17%, 66%),
  table.header([Role], [Best], [Role trait]),
  [Brute], [Attack], [#strong[Heavy Hitter.] First successful Attack each exchange gets +1 Power, outside the +2 cap. It doesn't stack with Savage Bite. Resolve area effects under Core Rules @core-area-effects; don't multiply this bonus across shared Disposition. Outside conflicts, its Harm is +1 tier.],
  [Shooter], [Attack], [#strong[Dead Aim.] Free bonus die on its first Attack each scene.],
  [Bulwark], [Defend], [#strong[Interpose.] Once per exchange, it may intercept an ally's imposed status before Resistance or harm reduction, using its own normal reduction instead. Alternatively, use Hold the Line to reduce one successful opposing Attack's ordinary loss by 1. Both options share one use per exchange (@adv-interpose). Outside conflicts, it may likewise intercept fitting harm without a separate frequency limit. Follow the full timing, exclusions and area restrictions in @adv-interpose.],
  [Skirmisher], [Maneuver], [#strong[Hit and Run.] A successful Maneuver also removes 1 Disposition from the opponent.],
  [Controller], [Maneuver], [#strong[Shape the Ground.] Once per scene, Create a Truth, or instead a harmful rating-1 Situational Condition (#emph[choking smoke 1]), for 1 Woe or for 1 Power from a Maneuver.],
  [Trickster], [Feint], [#strong[Ambush.] If the PCs have not noticed it when the conflict begins, its side starts with +2 Disposition.],
  [Leader], [Defend or Maneuver], [#strong[Command.] While the Leader remains able to participate, minion groups on its side get +1 to all ratings, and changing its side's script costs 2 Woe (not 3).],
))
With two relevant power tags, Heavy Hitter or Savage Bite brings the total to +3. That's the most an adversary can add from tags, its Role and Specials.

=== Step 4 — Tags
Write as many power tags as the adversary needs and the card can hold. Rank sets the number of weakness tags.
- #strong[Power tags] say what the adversary is good at and why: faster than you can see, old-world steel, a hundred donors. They add nothing to the roll. A relevant power tag adds +1 Tag Power to an action (@adv-principles) and +1 to starting Disposition (@adv-setup).
- #strong[Weakness tags] are levers PCs can find with Discover: proud beyond reason, fears fire, fixed in place.
- #strong[Suppressing a power tag.] Weaken 1 or Called Shot suppresses it until the scene ends. Disarm 3 suppresses it for the rest of the conflict, when the tag is a weapon, shield or other asset it can disable; it never works on worn armour. While suppressed, the tag adds no Tag Power. If it added to starting Disposition, the side also loses 1 current Disposition. Starting Disposition, the recovery cap and the compromise reference don't change. If the tag powers a Special, the Special is off while the tag is suppressed.
- #strong[A Discovered weakness] supplies #strong[+1 Power] to a PC action whose approach exploits it, #strong[outside] the +2 Tag Power cap. It applies on the same outcomes as Tag Power (Core Rules @core-outcomes): any success, never a Failure or a lost versus roll. Each exploited weakness adds +1. It adds nothing to the roll, and it holds while the PCs know it and the fiction hasn't changed.
- #strong[Compelling a weakness] costs 1 Weal or 1 Tychē. The adversary acts on it and the GM gains 1 Woe.

Use the effect permissions of the procedure being resolved (Core Rules @core-effects, @core-actions-effects). A successful scripted action may buy relevant Discover; this summary grants no unrelated questions or additional status permission. General Weaken requires an explicit ability in conflicts; use Maneuver's priced Disarm for ordinary asset denial. Called Shot retains only its named permission and duration.

=== Step 5 — Specials, Harm, Tell, Wants
Pick Specials from the Kind menu up to the Rank limit. Price a new one:

#figure(table(columns: (12%, 88%),
  table.header([Woe], [What it can do]),
  [0], [Always-on trait, or a once-per-scene minor trick (Armour 1, step between shadows).],
  [1], [+1 Power or a free bonus die on one roll. A tier-2 status on one target. Cancel one PC trick. Named reserve reinforcement only under its priced package.],
  [2], [Create a Truth. A tier-3 status. Leave the scene. An area effect.],
  [3], [Changes the scene: a significant reinforcement under its package, recover 2 tiers or 3 Disposition, a danger-clock tick plus an effect.],
))

This is pricing guidance, not an unrestricted spend menu. Write a Special's trigger, action requirement, targets and component explicitly. Free waives only its listed cost; it grants no extra turn or rotation bypass. Additional Power, Disposition loss and status tiers are distinct, and a bonus doesn't apply to both loss and harm unless stated. Cancelling a trick doesn't cancel a protected payment (Core Rules @core-scripting-volleys[§]--@core-costs-failures-complications[]).

#strong[Area Rule] #emph[(Playtest Value)]#strong[.] Use Core Rules @core-area-effects. Establish the area and everyone it can reach; there is no automatic ally/enemy selection. An area Attack or Feint removes its committed Power + 1 from shared Disposition once, plus 1 per additional opposing participant affected. No individual shares or spill-over, except on a boss side: take the loss from the escorts the area reached, then other escorts, then the boss (@adv-bosses-escorts). A group represented by one rules entry counts as one participant, not one per Body. Explicit statuses apply at full purchased or listed tier to every affected character, with separate Resistance or NPC reduction. An ordinary conflict Attack gains no status merely for being an area effect. Apply both layers only when an explicit rule grants both. At most one participant may accept an injury trade against the combined loss of a single area Attack or Feint.
// ART: A field naturalist's sketchbook of strange creatures, each with notes on its weak points.
#art-fill(min: 6cm, file: "19-adversaries-area_rule.jpg")[A field naturalist's sketchbook of strange creatures, each with notes on its weak points.]
]

// PLAYTEST: Revised Specials and named reserve packages; use their full procedures.
== 4. Kind Packages <adv-kind-packages>
=== Human
- #strong[Morale.] Outside conflicts, a minion group or Minor flees or surrenders at half Bodies or when its leader is Taken Out, unless a Leader still stands.
- #strong[Can be talked to.] Persuade, Intimidate, bribes, Argument and Negotiation all work.
- #strong[Gear is in the ratings.] Write Armour separately.
- Build Great or Paramount rival hunters as full PCs.

#figure(table(columns: (22%, 14%, 64%),
  table.header([Special], [Woe], [Effect]),
  [Volley], [2], [Group or Shooter. An area Attack.],
  [Dirty Trick], [1], [Once per bearer per exchange after a successful assigned action, Impede the opposing next scripted action in a later volley (@adv-dirty-trick).],
  [Call for Help], [1 per copy], [Action-free named-reserve call. Use the caller-specific package, shared call window and arrival procedure (@adv-reinforcements[§§], @adv-caller-specific-reserve-packages[]).],
  [Covering Move], [1], [Once per bearer per exchange after a successful Maneuver, grant Gain Position to the next friendly scripted action in a later volley. Can't activate while pending or already declared (@adv-covering-move).],
  [Last Stand], [2], [Defeat-triggered. At an eligible defeat at 0 shared Disposition, postpone defeat for one final volley for both sides (@adv-last-stand). Once per side per conflict; no personal extra action.],
  [Fanatic], [0], [Ignores Morale.],
))

=== Beast
- #strong[No Feint.] Ratings are Best, Fair, Fair. The missing Feint is the trade-off.
- #strong[Can't be reasoned with.] No Persuade or Argument. Intimidate and fire work. Every beast starts with a weakness such as fears fire.
- #strong[Morale] as Human. Packs scatter when the pack leader falls.

#figure(table(columns: (22%, 8%, 70%),
  table.header([Special], [Woe], [Effect]),
  [Pack Tactics], [0], [Group trait. +1 Attack if another member of its side Attacked earlier this exchange.],
  [Pounce], [1], [Free bonus die on its first Attack in a scene. If it wins, apply Impede to the opposing side's next scripted action under Core Rules @core-actions-effects.],
  [Savage Bite], [1], [+1 Power on a successful Attack, outside the +2 cap. It doesn't stack with Heavy Hitter.],
  [Thick Hide], [0], [Armour 1.],
  [Venom / Infection], [2], [After a successful Attack during a conflict, pay 2 Woe to record one deferred #emph[poisoned −2] application against the target. Resolve it when the conflict ends under @adv-deferred-special-injuries, regardless of the outcome; compromise doesn't cause another application. Outside conflicts, inflict #emph[poisoned −2] on the hit instead, paying the same listed cost. Once inflicted, the poisoned status rises by 1 tier per scene until treated; a pending record doesn't progress. During a conflict, at most one recorded application per named Special per target across all sources (@adv-deferred-special-injuries).],
  [Howl], [1], [Action-free call to one shared reserve Hound Pack; exchange-end arrival, delayed by blocked routes without further payment (@adv-howl).],
  [Bolt], [2], [After a successful Maneuver, withdraw at volley end after Self-Repair. Can't bypass contested escape, pursuit or capture (@adv-bolt).],
))

=== Guardian
- #strong[Unfeeling.] Immune to fear, Intimidate, Persuade, Duel of Wills and Pneuma statuses. No Morale; it never flees.
- #strong[Protocol.] It scripts in a pattern. One Discover reveals its next exchange's script (@adv-guardian-protocol).
- #strong[Machine.] The glitched status lowers all ratings by its tier. A PC with access can use Tech as Attack (shutdown) or Maneuver (override).
- #strong[Simple machines] have no Feint. Thinking constructs Feint normally.

#figure(table(columns: (22%, 8%, 70%),
  table.header([Special], [Woe], [Effect]),
  [Suppressing Fire], [2], [An area Attack.],
  [Scan], [1], [Once per exchange, cancel one purchased Impede or Gain Position from a detectable opposing Stealth Maneuver, or reveal one detectable hidden opponent after own successful Maneuver (@adv-scan).],
  [Self-Repair], [1], [After successful assigned action, once per Guardian per exchange, repair up to 2 shared Disposition or physical-status tiers at volley end. No Disposition recovery from 0 (@adv-guardian-self-repair).],
  [Lockdown], [2], [Once per scene after successful Maneuver, create the scene Truth Sealed Doors over named existing controlled barriers (@adv-lockdown).],
  [Shock Field], [1], [When a PC loses a versus roll to it in melee, record one deferred #emph[jolted −2] application against that PC (@adv-deferred-special-injuries). This trigger isn't limited to Attack. During a conflict, at most one recorded application per named Special per target across all sources (@adv-deferred-special-injuries).],
  [Fail-safe], [3], [Defeat-triggered. At eligible final defeat at 0 shared Disposition, an active Guardian detonates before finishing procedures, assigning #emph[burned −3] to each PC within reach as an additional compromise injury (@adv-fail-safe). The Guardian is destroyed.],
  [Calls the Works], [2], [Action-free call to one shared reserve Gate Warden. Accepted command survives caller/link loss; blocked route delays arrival (@adv-calls-works).],
))

#strong[Special procedures and remaining scope.] Self-Repair uses @adv-guardian-self-repair; Protocol uses @adv-guardian-protocol; Last Stand uses @adv-last-stand; Fail-safe uses its separate compromise procedure in @adv-fail-safe; Shock Field, Venom / Infection and any setting Special that explicitly refers to it use the outcome-independent deferred-injury procedure in @adv-deferred-special-injuries. These are explicit Special exceptions, not ordinary Attack effects or permissions to cancel protected payments. A setting supplies its own additional Kind packages and Special entries; the shared procedures grant no unstated trigger, extra turn or actor reassignment. Dirty Trick, Covering Move, Scan, Lockdown, Bolt and the named reinforcement packages use @adv-shared-special-timing[§§]--@adv-caller-specific-reserve-packages[]. Their shared timing grants no additional action or activation permission.

== 5. Encounter Difficulty <adv-encounter-budget>
#columns(2, gutter: 6mm)[
// PLAYTEST: bands and expected start; not yet simulated.
Compare the adversary side's starting Disposition for this conflict (@adv-setup) with the party's expected start. Do this before Superiority. (Playtest Value)

#strong[The party's expected start.] Add 13 + the leader's Disposition skill + the highest Edge in that skill's pool. Divide by 3 and round down. Then add the expected backers and any flat modifiers. With a leader at skill +4 and Edge 2, and everyone else backing:

#figure(table(columns: (40%, 14%, 14%, 14%, 14%),
  table.header([Party size], [2], [3], [4], [5]),
  [Expected start], [7], [8], [9], [10],
))
#figure(table(columns: (24%, 24%, 14%, 38%),
  table.header([Difficulty], [Adversary start], [Extra Woe], [What to expect]),
  [Easy], [3 or more lower], [none], [Openers and light opposition.],
  [Standard], [Within 2], [none], [A fair contest that usually costs something.],
  [Hard], [3 to 5 higher], [+2], [The PCs need to play well. One bad Disposition roll can lose it.],
  [Deadly], [6 or more higher], [+4], [Signpost it. Flight, bargaining or burning Tychē are real outcomes.],
))
These bands are a starting point, not a promise. They don't count action ratings, so treat a Great or Paramount adversary as harder than its band suggests.

#emph[Example:] four PCs expect to start at 9. The Bounty Veteran and Hired Gun start a Fight at 13, which is 4 higher, so it's Hard. In a Negotiation, the Veteran is poor: 3, +1 for the Hired Gun, and +1 for #emph[a veteran hunter's reputation] gives 5. That's 4 lower, so it's Easy. Talking is the better plan, if the PCs think of it.

- #strong[Mix at least two Roles.] A Controller with a Skirmisher pack and a Minor Brute gives players script decisions.
- #strong[Keep actors to party size + 1 or fewer.] Put extra bodies into minion groups.
- #strong[Count Woe separately.] Session Woe (2 per PC) plus any setting-provided introduction Woe can stack fast. If the encounter already carries introduction Woe, treat Hard as Standard plus Woe.
- #strong[Disposition-cutting PC abilities] (such as −2 or −3 to the opposing side) apply after this comparison.
- #strong[Reinforcements] aren't included. Judge them by their Woe cost and arrival.
- #strong[Superiority] (Know Thy Foe, Know Thy Battlefield, Know Thy Players) lowers opposing Disposition by 1 per eligible distinct category, up to 3, after other setup modifiers and the minimum of 1. Only Superiority can reduce an adjusted start to 0. Determine both sides' adjusted totals first: if only one is 0, its opponent wins at no cost within the stakes; if both are 0, resolve simultaneous setup defeat as mutual defeat without scripting or a winner's compromise (Core Rules @core-superiority, @core-defeat-mutual-defeat-concession). Symmetry and eligibility remain (Playtest Value) (Core Rules @core-superiority).
- #strong[Variance warning.] The PCs' Disposition roll can change the matchup, but the adversaries' start is fixed. If the result makes the struggle unusually dangerous, signpost it and offer exits.

// PLAYTEST: Budget experiments, not calibrated difficulty labels.
Test legal opposition near a declared party profile's expected setup start, that expectation +2 and +4, before opposing Superiority. Record actual Grit where legal packages can't match. Retain Threat = Grit and rank construction. Keep builds, resources, tactics, interaction matrix, reserve packages, deferred cap and initial Woe fixed within matched comparisons; vary Woe separately. Record outcome, mutual defeat, compromise, volleys, Woe, repair, protection, phases, reserve Grit introduced and lasting costs. Track initial Grit, available reserve Grit, actual introduced Grit and call costs separately. No validated reserve-budget surcharge or numerical recalibration is established. Win rate alone is insufficient.
// Starts the right column, which the text above leaves empty. Remove the break if the text grows.
#colbreak(weak: true)
// ART: A set of balance scales, a lone sword outweighing a heap of small daggers.
#art-fill(min: 6cm, file: "65-adversaries-encounter_budget.jpg", height: 12.2cm)[A set of balance scales, a lone sword outweighing a heap of small daggers.]
]
#include "chapter-adversaries-part-2.typ"