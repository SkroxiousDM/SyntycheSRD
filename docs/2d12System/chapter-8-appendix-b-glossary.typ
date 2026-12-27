#import "common.typ": *

#chapter("Glossary",
  [An alphabetical reference to the core rules, character options, equipment, adversaries and optional modules. Entries explain terminology rather than catalogue individual abilities. Module-specific entries identify their module. Full procedures and explicit exceptions remain in the referenced rules.],
  numbered: false, label-text: "Appendix A", group: "References")

#let glossary-entry(term, body) = block(above: 0.65em, below: 0pt, breakable: true)[
  #text(font: display-font, weight: 700, term)#h(0.35em)#body
]

#columns(2, gutter: 6mm)[
#set text(size: 10.5pt)
#set par(leading: 0.55em, spacing: 0.6em)

== A
#glossary-entry("Advance.", [A permanent improvement purchased with 6 XP. Options include raised or new skills, pools, Edge, bought-back Refresh, Effort Level, tags, Specialisations, abilities and removing a Scar. See also Advancement; XP. Core Rules @core-spending-xp.])
#glossary-entry("Advancement.", [Character development through XP and Advances. Some improvements open at your 3rd, 6th, 9th or 12th Advance; each still costs an Advance. Core Rules @core-advancement.])
#glossary-entry("Adversary.", [Opposition represented by a simplified entry with action ratings, Grit, #emph[Strong in] and #emph[Poor in] conflict types, tags and listed features. Ordinary adversaries have no character pools or generic Effort. Woe funds only listed purchases; it grants no generic purchase of additional Power. See also Grit; Rank; Role; Special. Running Syntyche @adv-principles; Core Rules @core-doubles.])
#glossary-entry("Affliction.", [A harmful condition with an ongoing or unusual cause, such as disease, poison, possession or a curse. Its source determines worsening, treatment and recovery rather than the ordinary injury-healing intervals. Core Rules @core-treatment-healing.])
#glossary-entry("Anchor skill.", [A playbook's defining skill, which must occupy a +3 or +4 position in the starting skill pyramid. Core Rules @core-skill-pyramid.])
#glossary-entry("Area effect.", [An effect reaching everyone within its established area unless specified otherwise. Ordinary conflict loss applies once to shared Disposition with its additional-participant bonus; explicit statuses resolve separately against affected targets. Core Rules @core-area-effects.])
#glossary-entry("Armour.", [Protection against imposed physical harm. PC armour adds tier reduction when the wearer Resists; ordinary adversaries use their own reduction procedure. It does not normally reduce Disposition loss or protected payments. Generic Playbooks @pb-armour-shields.])
#glossary-entry("Artifact.", [In Module A, a reusable special item with tags, usually an ability, and a depletion rating. Powerful artifacts require attunement. See also Attunement; Depletion rating. Module A.2.])
#glossary-entry("Asset.", [A concrete resource, person, position or capability supporting an action. Permission, Tag Power, a Situational Condition, Help and Superiority each require their own justification; an asset does not automatically grant them all. Core Rules @core-superiority; Module E.6.])
#glossary-entry("Asset tag.", [In the faction modules, a tag describing a resource the faction controls or can access. Each relevant asset supplies +1 Power, maximum +2, rather than a roll modifier. Module E.2.])
#glossary-entry("Attack.", [Outside scripted conflicts, an Effect inflicting a harmful status at 1 Power per tier. As a scripted action, it instead removes opposing Disposition equal to committed Power +1, requiring at least 1 committed Power. It inflicts no status without explicit permission. Core Rules @core-effects; @core-actions-effects.])
#glossary-entry("Attunement.", [In Module A, the bond required by an artifact marked ★. Each attuned artifact costs 1 Refresh while attuned; a PC may attune to two at most. Module A.2.])
#glossary-entry("Automatic success.", [Replaces an otherwise permitted action's roll, not its permissions, stakes or scripted interaction. Use its specified Power plus applicable Tag Power unless already included; add no margin or critical bonus. Grants no extra turn or rescue of a trumped action. Independent consequences still apply. Core Rules @core-outcomes; @core-scripting-volleys.])

== B
#glossary-entry("Backing.", [Supporting a side at conflict setup through a meaningful contribution and accepting its stakes. Each eligible backer adds +1 starting Disposition. Backing costs no pool points and is not Help. Core Rules @core-setup.])
#glossary-entry("Belief.", [A conviction paired with a commitment to act. Each PC has a World, Other and Self Belief. Beliefs guide decisions and can justify compels, but supply no modifier or Power. Core Rules @core-beliefs-goals-instincts.])
#glossary-entry("Bodies.", [Members represented by a minion-group entry. Outside conflicts, Attacks can remove Bodies under the minion rules; ordinary conflict loss does not. The group is one participant, not one per Body. Running Syntyche @adv-minion-bodies.])
#glossary-entry("Bonus die.", [An additional action d12. Always retain the designated Complication die and highest single other action die. At most two bonus dice from all sources, including free dice. Resistance dice and the separate Risk die use their own procedures. Core Rules @core-bonus-dice-effort.])
#glossary-entry("Boon.", [In Module A, a one-use item or effect of tier 1–6. Usually no roll: its tier supplies one Power budget for its listed Effects. Fixed written benefits instead happen as stated. Module A.1.])
#glossary-entry("Boon Limit.", [In Module A, the number a PC can safely carry, normally two. Extras generate Woe and risk a Volatile result at scene end. Module A.1.])
#glossary-entry("Boosted skill.", [In Module F, a marked skill that restores 1 point to the paying pool after Buying an Insight. Recovery is after payment, not a discount, and does not prevent running dry. Module F.4.])
#glossary-entry("Burned tag.", [A relevant tag made temporarily unusable to gain +1 Power on a success, outside the usual +2 Tag Power cap. Recover it through the applicable downtime or milestone procedure. Core Rules @core-tags.])
#glossary-entry("Buy.", [In Module F, gain one Insight without rolling by paying 4 − relevant pool Edge, minimum 1. Pay in full. See also Insight; Probe. Module F.2.])

== C
#glossary-entry("Campaign Truth.", [A foundational setting or campaign fact, normally agreed at session zero. Changing one requires a major arc, not a scene-scale Create purchase. See also Scale; Truth. Core Rules @core-scale.])
#glossary-entry("Capstone (◆).", [A playbook's final ability. Available from your 12th Advance with at least four abilities from that playbook; costs an Advance but no Refresh. A character may have only one. Core Rules @core-spending-xp.])
#glossary-entry("Case clock.", [In Module F, the six-segment #emph[They Know We Know] clock tracking opposition response to noise or delay, including a Probe complication that costs time or makes noise. Completion prompts decisive action, not disappearance of required clues. Module F.5.])
#glossary-entry("Check.", [In Modules B and D, permission for a Players' Turn activity or downtime endeavour. Earned through the specified tag- or Scar-based expedition penalty, or granted by the module's free allowance. A Check permits an attempt, not automatic success. Modules B.4 and D.2.])
#glossary-entry("Clean Success.", [A successful action with the Complication die lower than the other retained die. Generates normal success Power and no comparison-based complication. Independent triggers still apply. Core Rules @core-outcomes.])
#glossary-entry("Clock.", [See Progress clock.])
#glossary-entry("Clock stage.", [A named intermediate step in a long project, distinct from a character-development milestone. Module D.5.])
#glossary-entry("Cohesion.", [A faction Quality measuring loyalty, legitimacy, discipline and shared identity. Permanent Cohesion 0 creates a Fracture crisis; effective Cohesion reduced to 0 by Strain does not. Modules E.2 and E.12.])
#glossary-entry("Compel.", [An offer of meaningful trouble arising from a tag, Scar, Belief or Instinct. Accept for 1 Tychē Point, or refuse by paying 1. It changes the situation, not an automatic numerical penalty or a resolved success. An accepted compel's complication has no severity and can't be bought off, mitigated or Resisted; the GM gains no Woe for it. Core Rules @core-tyche-points.])
#glossary-entry("Complication.", [Trouble arising from an established danger when a rule triggers it. State its concrete consequence and minor, moderate or major severity before choosing a response. The GM may add one Woe-bought complication per roll after it resolves and before the player responds, paying 1/2/3 Woe for minor/moderate/major. Original-severity Woe buyoff precedes Power mitigation and eligible Resistance. Complications cannot cancel or empty purchased Effects; scripted-conflict limits still apply. Core Rules @core-doubles; @core-costs-failures-complications.])
#glossary-entry("Complication die.", [The designated action d12 that must always be retained. Compare its final face with the highest other action die retained alongside it to classify the outcome. Separate from the optional Risk die. Core Rules @core-roll; @core-outcomes.])
#glossary-entry("Compromise.", [A cost or limitation attached to victory, determined by the winner's final Disposition relative to its original adjusted start. Minor, Significant and Major describe negotiated outcomes, not automatic injuries. Core Rules @core-compromise.])
#glossary-entry("Concession.", [A negotiated end proposed before the next roll. State the opponent's gains, retained interests and every accepted cost. Accepted terms replace further resolution unless they say otherwise. Core Rules @core-defeat-mutual-defeat-concession.])
#glossary-entry("Condition.", [See Situational Condition. Grind hardships use their own rules, not ordinary rated Conditions. Module B.3.])
#glossary-entry("Conflict.", [A sustained struggle whose stakes, active opposition and meaningful tactical choices justify scripting. Each side has an intent, shared Disposition and a three-action script. See also Exchange; Script; Volley. Core Rules @core-when-use-conflict.])
#glossary-entry("Conflict action tag.", [An equipment tag supplying Tag Power to a named action, such as #emph[+1 Attack]. It is not a roll modifier and cannot duplicate the same item's general tag benefit. Generic Playbooks @pb-gear-as-tags.])
#glossary-entry("Conflict type.", [The form of struggle, such as Fight, Chase, Argument or Negotiation, determining setup and action skills. Core Rules @core-conflict-types.])
#glossary-entry("Contact Truth.", [A relationship with a named person and what it makes possible. It grants no automatic Standing, reputation tag, free Help or extra turn. Core Rules @core-starting-resources; Module D.7.])
#glossary-entry("Core clue.", [In Module F, information needed to reach another scene or understand the case. A fitting skill at +1 or higher finds it without cost or roll; missing expertise must not make it permanently inaccessible. Module F.1.])
#glossary-entry("Cornered.", [A boss phase that triggers once, at the end of a volley, when every escort is cleared or the side's total is at or below half its fixed starting value. A boss that started without escorts uses only the half trigger. Running Syntyche @adv-boss-phases.])
#glossary-entry("Create.", [Spend 2 Power for a justified scene Truth, or 2 per Situational Condition rating. +1 Power allows it to outlast the scene, subject to its ending condition. Core Rules @core-effects.])
#glossary-entry("Critical.", [An action outcome from matching final retained dice: Critical Success on success, Critical Failure on failure. Double 1s and double 12s have no special action overrides. Exact versus ties receive no comparison-based critical. Resistance uses a separate procedure. Core Rules @core-outcomes; @core-resistance-harm-recovery.])
#glossary-entry("Critical Failure.", [A failed action with matching final retained dice. Generates no Power and triggers one major complication within the named danger and stakes. Cancelling or reducing the complication does not turn failure into success. Core Rules @core-outcomes; @core-doubles.])
#glossary-entry("Critical Success.", [A successful action with matching final retained dice. Adds +1 Power to normal success Power and a fitting flourish, not an unpaid Effect. Independent complications still apply. Core Rules @core-outcomes.])

== D
#glossary-entry("Danger.", [An explicitly established hazard or listed harmful outcome, not something inferred from a high tier or rating. Record exposure, consequence and avoidance or mitigation. Core Rules @core-dangers-conflicts.])
#glossary-entry("Danger clock.", [A clock tracking an approaching threat, advanced by its trigger, deadline or permitted Woe spend. Ordinary failed conflict actions do not automatically tick it. Core Rules @core-progress-clocks.])
#glossary-entry("Declare.", [Spend 1 Tychē Point for a minor scene fact. It can supply permission or an asset, but cannot resolve an action, buy numerical statuses or Conditions, or rewrite larger-scale Truths. Core Rules @core-tyche-points.])
#glossary-entry("Defeat.", [A side loses at 0 Disposition or when nobody can pursue its objective. Defeat is not automatic injury or death. See also Compromise; Mutual defeat; Taken Out. Core Rules @core-defeat-mutual-defeat-concession.])
#glossary-entry("Defend.", [A scripted action restoring 1 shared Disposition per Power committed, up to the original adjusted start. It does not normally restore pools, heal statuses, repair gear or return Taken Out participants. Core Rules @core-actions-effects.])
#glossary-entry("Definitive care.", [The procedure, facility, specialist or explicit healing effect needed to lower a life-threatening tier-6 injury. Stabilisation alone stops the deadline, not the injury. Core Rules @core-dying-stabilisation.])
#glossary-entry("Depletion (recovery category).", [Exhaustion, strain or temporary overload recovered through depletion rests. Restoring its pool and clearing its status are separate uses of recovery. Core Rules @core-rest-recovery.])
#glossary-entry("Depletion rating (artifact).", [In Module A, the chance of an artifact becoming unusable after use: roll d12, and deplete it on the rating or lower. Module A.2.])
#glossary-entry("Descriptor.", [The adjective in the character sentence: +2 points to one pool, two fixed double-sided tags and a suggested Instinct. Core Rules @core-sentence.])
#glossary-entry("Disarm.", [A 3-Power Maneuver purchase disabling a named weapon, shield, asset or key tag for the rest of the conflict. It can't disable worn armour. It removes an action category only if that asset was the side's sole plausible means of performing it. Core Rules @core-actions-effects.])
#glossary-entry("Discover.", [Spend 1 Power per true, useful GM answer. In conflicts, questions must follow from the successful action, not unrelated or remote investigation. Core Rules @core-actions-effects.])
#glossary-entry("Disposition.", [A side's shared total measuring its ability to pursue its conflict objective, not individual health. A boss side divides it into shares. Losing it does not automatically drain pools or inflict statuses. Core Rules @core-actions-effects.])
#glossary-entry("Disrupt.", [Spend 3 Power to cancel or delay an established prepared action, or remove 1 available GM Woe. It cannot generically cancel, reveal, replace or delay committed scripted actions. Core Rules @core-actions-effects.])
#glossary-entry("Doubles.", [Matching final retained action-die faces, including matches created by explicit face changes. Use the normal critical procedure; matches do not override opposing totals or exact ties. Resistance's multiple-12 procedure is separate. Core Rules @core-outcomes; @core-resistance-harm-recovery.])
#glossary-entry("Double-sided tag.", [One description that can support actions and cause meaningful trouble, not separate strength and weakness tags. See also Compel; Tag. Core Rules @core-tags.])
#glossary-entry("Downtime.", [In Module D, safe time between expeditions for recovery, preparation, projects and relationships. Checks buy endeavours; arrival is not a general resource reset. Module D.1.])
#glossary-entry("Dying.", [Life-threatening tier-6 physical harm under lethal stakes starts a three-segment death clock. Stabilisation stops it; definitive care addresses the injury. Core Rules @core-dying-stabilisation.])

== E
#glossary-entry("Edge.", [A pool rating reducing Effort costs and adding Resistance dice. It adds nothing directly to ordinary skill or recovery rolls. Core Rules @core-pools-edge; @core-rest-recovery.])
#glossary-entry("Effect.", [A result purchased with Power. Purchased Effects determine what happens; success does not automatically grant an unpurchased goal. Core Rules @core-effects.])
#glossary-entry("Effort.", [Pay 3 − relevant pool Edge, minimum 0, for one bonus die before rolling or +1 Power after success, including eligible automatic success. Normal Effort limits apply. Lost, tied and trumped actions do not qualify for post-success purchases. Core Rules @core-bonus-dice-effort.])
#glossary-entry("Effort Level.", [Maximum Effort uses on one roll. Starts at 1; advancement can unlock 2 and 3. Core Rules @core-bonus-dice-effort; @core-spending-xp.])
#glossary-entry("Endeavour.", [In Module D, focused downtime activity purchased with a Check: Recuperate, Prepare, Make and Mend, Investigate, Develop, Connect or Sustain. Module D.4.])
#glossary-entry("Ending condition.", [The duration or event ending an effect. An early-removal condition does not extend its stated duration. See also Scope. Core Rules @core-effects.])
#glossary-entry("Enhance.", [Spend 1 Power per tier for a helpful personal status. Normally available on Defend or Maneuver in conflicts. Core Rules @core-effects; @core-actions-effects.])
#glossary-entry("Escalation.", [A special item or action tag generating Woe on its listed trigger. It supplies no Power and does not count toward the tag cap. Core Rules @core-escalation.])
#glossary-entry("Escort.", [Any participant on a boss side other than the boss. A minion group counts as one escort. An escort holds its own share of Disposition and is cleared when that share reaches 0, or if it starts with none. Running Syntyche @adv-bosses-escorts.])
#glossary-entry("Exchange.", [Three volleys of a scripted conflict. If it continues, both sides commit a new exchange. Core Rules @core-scripting-volleys.])
#glossary-entry("Extra Feat.", [Spend 1 Power for a related secondary accomplishment within the action's scope. No extra turn or roll, duplicate primary Disposition effect, or disguised prohibited purchase. Core Rules @core-actions-effects.])

== F
#glossary-entry("Faction.", [An organized group pursuing a shared purpose. Module E uses Qualities, assets, reach, projects and relationships rather than PC pools. Module E.1.])
#glossary-entry("Failure.", [A final total below Difficulty, or a losing versus total. Generates no Power, including Tag Power, and no automatic failure Woe. Final retained faces determine Failure with a Benefit, Failure with Complication or Critical Failure. Exact ties and trumped actions receive none of these outcomes. Core Rules @core-outcomes; @core-scripting-volleys.])
#glossary-entry("Failure with a Benefit.", [A failed action with the Complication die lower than the other retained die. Generates no Power. The GM names a useful fictional opening, not accomplishment of the failed goal or a free mechanical benefit. Core Rules @core-outcomes.])
#glossary-entry("Failure with Complication.", [A failed action with the Complication die higher than the other retained die. Generates no Power and triggers a complication whose severity follows its fictional impact. Cancelling or reducing it does not accomplish the failed goal. Core Rules @core-outcomes.])
#glossary-entry("Favour.", [In Module E, an acknowledged promise recording debtor, creditor, service, limits, notice, timing and settlement. It is not unlimited debt or control over the debtor. See also Obligation. Module E.7.])
#glossary-entry("Feint.", [A misdirection action using Attack's Disposition-loss calculation. Independent against Defend, trumped by Attack, versus Feint or Maneuver. Core Rules @core-actions-effects.])
#glossary-entry("Floating clue.", [In Module F, a clue placed at an appropriate source the group investigates, rather than fixed to one easily missed location. Module F.6.])
#glossary-entry("Focus.", [The character sentence's verb phrase: two fixed tags, a PC connection and tiered abilities describing a distinctive pursuit or capability. Generic Focuses @foc-what-focus-gives-you.])
#glossary-entry("Focus tier.", [One of three ability levels. Tier 1 is free at creation; Tier 2 opens at your 3rd Advance and Tier 3 at your 6th. Higher-tier abilities require purchase. Generic Focuses @foc-what-focus-gives-you.])
#glossary-entry("Fracture.", [Module E's four-segment crisis clock at permanent Cohesion 0. Completion transforms or breaks the organization; people and assets do not vanish. Module E.12.])
#glossary-entry("Free.", [Waives only the specified cost, not timing, permission, action requirements, caps, risk or other limits. Generic Playbooks @pb-ability-notation.])

== G
#glossary-entry("Gain Position.", [A 1-Power Maneuver purchase granting one bonus die to the side's next scripted action. Only one may be pending per side. A no-roll action consumes it unused. Core Rules @core-actions-effects.])
#glossary-entry("GM’s Turn.", [Module B's expedition phase, when obstacles and action rolls advance the Grind; not a scripted conflict turn. Module B.1.])
#glossary-entry("Goal.", [A concrete current objective with an observable completion point: what the character wants next, rather than why they act. Core Rules @core-beliefs-goals-instincts.])
#glossary-entry("Grind.", [Module B's accumulating pressure of time, exertion and hostile circumstances. Its repeating clock imposes hardships as it fills. Module B.2.])
#glossary-entry("Grind hardship.", [Hungry & Thirsty, Weary, Exposed, Shaken, Sick and Broken, gained in that order under Module B. Each has specific effects and removal requirements, no ordinary tier, no stacking and no Resistance. Module B.3.])
#glossary-entry("Grit.", [An adversary's number from its Rank, which sets its action ratings and Disposition value. Not an individual health track. Running Syntyche @adv-card.])

== H
#glossary-entry("Haven.", [In Module D, shelter, food and sufficient safety to begin downtime. Arrival does not automatically refill pools, heal injuries or remove Scars. Module D.1.])
#glossary-entry("Healing interval.", [Qualifying recovery time removing one lasting-injury tier after appropriate care and removal of its cause. Length depends on current tier. Core Rules @core-treatment-healing.])
#glossary-entry("Help.", [A relevant ally pays 1 pool point to add one bonus die and shares the consequences. Free Help waives only that cost. Helping is not a scripted turn. Core Rules @core-bonus-dice-effort; @core-scripting-volleys.])

#include "chapter-8-appendix-b-glossary-i-z.typ"

#art-fill(min: 6cm, file: "62-glossary-open_book.jpg")[An open book on a lectern, its ribbon trailing into shadow.]
]
