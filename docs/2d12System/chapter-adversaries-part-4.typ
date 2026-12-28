#import "common.typ": *



== 9. Boss Phases <adv-boss-phases>
#columns(2, gutter: 6mm)[ 
// PLAYTEST: marker unified (M6)
Boss Phases change a designated adversary's available options and ratings as its side loses ground. They use shared Disposition, never a personal Threat track. Phase activation costs no Woe; using a Special or calling reinforcements still requires its listed cost and procedure. (Playtest Value)

=== 9.1 Eligibility and Fixed Designation <adv-eligibility-fixed-designation>
When preparing an adversary, the GM may mark an Established, Great or Paramount adversary as a #strong[Phased Boss]. Rank and the Leader role don't grant phases automatically. Before calculating starting Disposition, designate at most one eligible phased boss per side and record the designation on its card or conflict record. A side may have none. Don't add, transfer or replace a designation after setup, including through reinforcement arrival or removal.

Minion groups and Minor adversaries require an explicit eligibility exception. A full-PC rival requires an explicit phase-capable entry; fictional importance alone doesn't qualify it. Other adversaries retain their own ratings, Role traits and Specials but gain no phase benefit unless expressly included. Don't split a coordinated side merely to obtain more phase systems; separate sides need genuinely distinct objectives and independent participation.

Designation switches on shares and escorts (@adv-bosses-escorts) as well as phases. It adds no Threat, starting Disposition, Woe, turn, script change, reinforcement or unlisted Special, and grants no immunity to defeat or finishing procedures. Encounter cost and phase bonuses are (Playtest Value).

=== 9.2 Bosses and Escorts <adv-bosses-escorts>
// PLAYTEST: shares, escorts and boss turns; simplified simulation only.
A side with a Phased Boss divides its Disposition into #strong[shares]. Its other participants are #strong[escorts]. A minion group is one escort. PCs, and adversary sides without a boss, keep one shared total.

#strong[Split.] Set shares after Superiority.
- Escorts share what's left after the boss takes at least half the total, rounded up.
- No escort holds more than 2. The boss holds everything else.
- When points don't divide evenly, give each escort 1 first, then hand out second points.
- An escort with no share sits out and counts as cleared. It still counts toward the starting total.

#strong[Loss.] Loss comes off escorts first, then the boss. An escort at 0 is #strong[cleared] and leaves the rotation.

#strong[Taken Out and exits.] When a boss or escort is Taken Out, strike its remaining share from the side's Disposition. This applies to any exit, including withdrawal and Bolt. A Taken Out escort counts as cleared, and Defend and Self-Repair can't bring it back. If another rule returns a boss or escort, struck points don't come back unless that rule says so.

#strong[Boss turns.] The boss can always act once per exchange, even if rotation would say otherwise. While an escort stands, it can't act in two volleys in a row. Alone, it acts every volley.

#strong[Scripted actions.] A cleared escort's scripted action passes to another participant eligible under rotation. If there's none, the action is lost. A participant Taken Out by a status still loses its action.

#strong[Help.] Escorts give the boss no free bonus dice. The GM buys dice with Woe.

#strong[Recovery.] Defend and Self-Repair restore the acting participant first, then others one at a time, each up to its starting share. A cleared escort restored to 1 or more returns.

#strong[Area Attack or Feint.] Work out loss as usual (Core Rules @core-area-effects). Take it from the escorts the attack reached, then other escorts, then the boss.

#strong[Reinforcements.] A reinforcement joins as an escort with its own 1-point share, restorable to 1. The boss's share, thresholds and recovery cap don't change.

#strong[Defences.] Interpose redirects statuses only. Hold the Line reduces the side's total loss by 1 before you apply shares. A cleared participant can use neither. Last Stand still triggers when the side's total is 0.

#emph[Example:] a side starts at 14 with a boss and two escorts. The boss holds 10 and each escort holds 2. A loss of 3 clears one escort and takes 1 from the other.

=== 9.3 Setup and Fixed Thresholds <adv-setup-fixed-thresholds>
If setup ends in overwhelming preparation or simultaneous setup defeat, activate no phases. Otherwise record the boss side's adjusted starting Disposition after all modifiers and Superiority as the #strong[phase reference]. Record Cornered as half that value rounded down, and Desperate as one third rounded down. There is no minimum threshold.

The reference and thresholds stay fixed for this conflict. Recovery, reinforcements, removal and lawful return don't recalculate them. Changing location, tactics or conflict type in the same unresolved struggle doesn't reset them.

A reference of 1 gives thresholds 0 and 0; a reference of 2 gives 1 and 0; a reference of 3 gives 1 and 1. A threshold at 0 normally can't activate before defeat. If both thresholds are met at one eligible check, record Cornered first, then Desperate, with no intervening action window. Phase designation doesn't guarantee that every phase occurs.

=== 9.4 Special Ownership, Availability and Revelation <adv-special-ownership-availability-revelation>
Owned means listed on the card. Available means its phase and other prerequisites permit use. Revealed means the players have learned about it. A Tell, observation or information effect can reveal a locked Special without unlocking it.

The following restrictions apply to the designated phased boss, not automatically to every adversary on its side or to ordinary non-phased adversaries.

Ordinary activated Specials are #strong[phase-locked]. Record each one's Start or Cornered assignment before calculating starting Disposition; assignments stay fixed, regardless of setup results, scripts or changing circumstances.

#figure(table(columns: (40%, 30%, 30%),
  table.header([Ordinary Specials], [Start], [New at Cornered]),
  [1], [1], [0],
  [2], [1], [1],
  [3], [1], [2],
  [4], [2], [2],
))

The table counts ordinary activated Specials only. Passive and defeat-triggered Specials use the separate schedule below. All count toward the card's normal Special limit unless an existing rule expressly excludes them; phase eligibility adds no slots. All table-allocated ordinary Specials are unlocked after Cornered. Desperate grants no additional Special unlock.

- #strong[Start:] Start-assigned ordinary Specials are available when the conflict proceeds beyond setup. Passive Specials operate from Start under their own listed conditions.
- #strong[Cornered:] Cornered-assigned ordinary Specials unlock; defeat-triggered Specials unlock and are revealed. They become usable from the next volley, including a later volley in the same exchange. After volley 3, that means the next exchange's first volley.
- #strong[Missed defeat triggers:] a defeat-triggered Special can't trigger before it is unlocked and usable, including on a defeat during the volley that would otherwise qualify for Cornered. Don't unlock after the conflict ends or claim a passed trigger retroactively.

Unlocking or revelation isn't activation. Normal trigger, action requirement, declaration timing, Woe cost, targets, fictional permission and participation restrictions remain. The committed action must still permit use. There is no extra turn, free script change, actor reassignment or automatic permission to act while Taken Out.

Cornered unlocks an #strong[owned] reinforcement option only; it grants no new Special, automatic arrival, free cost or alternative arrival procedure. Apply @adv-reinforcements for Disposition accounting. Availability doesn't activate a Special or bypass its procedure: Last Stand uses @adv-last-stand, Fail-safe uses @adv-fail-safe, and deferred Specials use @adv-deferred-special-injuries when their entries explicitly refer to it.

=== 9.5 Phase Checks and Benefit Timing <adv-phase-checks-benefit-timing>
Complete the volley's actions, including independent actions and any expressly permitted effects that must resolve before victory. Then determine removal, victory or mutual defeat. Only if the conflict continues and the designated boss remains able to participate, compare current shared Disposition with each unactivated threshold. Activate every eligible phase whose threshold is met.

#strong[Cornered] also activates when every escort has been cleared, whatever the total. A boss that started without escorts uses only the half threshold.

Use the #strong[final total] at that check, not the lowest total reached during the volley. Crossing a threshold and recovering above it before the check grants no activation or pending entitlement. Once activated, a phase doesn't reverse or activate again through recovery or reinforcements.

Record activation at the check. Newly activated rating changes and other phase benefits apply from the #strong[next volley], never retroactively. They may modify an already committed action's later roll but don't change its category or assigned actor. If both phases activate together, their benefits begin together next volley.

#figure(table(columns: (22%, 78%),
  table.header([Phase], [Benefit]),
  [Opening], [Role trait, passive Specials and Start-assigned ordinary Specials operate under their own conditions. Show a clear Tell.],
  [Cornered], [Unlock the assigned ordinary and defeat-triggered Specials under the schedule above. Owned reinforcement options retain normal costs and timing. Grant no duplicate Command bonus.],
  [Desperate], [The recorded available non-Defend category gains +2 to its rating. Defend uses the card's Weak rating as its base. Show a desperate tactic, offer a deal or reveal an exit; no extra negotiated benefit follows automatically.],
))

=== 9.6 Desperate Rating Precedence <adv-desperate-rating-precedence>
// PLAYTEST: Fixed available non-Defend category.
Before setup, record one available Attack, Feint or Maneuver category for Desperate. Add +2 there while active; keep the choice fixed. Without an available non-Defend category, grant no bonus without an explicit exception. Replace Defend's base with Weak, then apply eligible modifiers; never add Desperate's +2 to Defend. A Marshal recording Attack uses Attack +5, Defend +1, Feint +1 and Maneuver +3 before other modifiers; Defend drops from +6 to +1.

At an eligible exchange boundary, check phases before reinforcement arrivals (@adv-shared-special-timing). Arrival creates no additional phase check and doesn't reverse an activated phase.

The +2 stays attached to the recorded category. A later ability changing ratings doesn't move it unless it expressly changes the phase designation. These changes affect the designated boss only and grant no additional Power, automatic success, harmful-status permission or action.

=== 9.7 Participation, Suspension and Lawful Return <adv-participation-suspension-lawful-return>
Check phases only while the designated boss remains able to participate. When it becomes unable to participate, keep its designation, reference, thresholds, phase markers and unlock history. Activate no new phase during its absence and transfer none of its designation to another adversary.

Phase-derived rating benefits are suspended while it can't participate. Unlocks aren't erased but grant no permission to act, activate a Special or return while Taken Out. If another rule legally returns it to the same unresolved conflict, previously activated phase benefits resume from the next volley. Don't reset setup, rotation, used abilities or phase triggers.

At the next normal end-of-volley check for which the boss is eligible, test unactivated thresholds against the current total. Don't reconstruct threshold crossings during its absence. A return after the conflict ends can't reopen it or activate a phase retroactively.

Command applies only while its Leader remains able to participate; phases neither restore nor duplicate it. Passive Specials follow their own conditions: Start availability doesn't make them dependent on a Cornered/Desperate rating benefit or override their participation restrictions. A Special expressly allowed to trigger while its owner is unavailable uses that permission only if already unlocked and usable; any Last Stand or Fail-safe use must still meet @adv-last-stand[§§]--@adv-fail-safe[].

=== 9.8 Recovery and Outcome References <adv-recovery-outcome-references>
Starting Disposition remains the normal recovery cap and compromise reference; reinforcements increase current Disposition only (@adv-reinforcements; Core Rules @core-shared-disposition-participation, @core-compromise). No phase refreshes either value or creates a new conflict. Apply @adv-last-stand[§§]--@adv-deferred-special-injuries[] for defeat-triggered Specials and deferred injuries; phase availability grants no further exception.

// ART: A knife flashing in a feint while the real blow comes from the shadows.
#place(auto, float: true, art-fill(min: 4cm, file: "22-adversaries-part_4.jpg", height: 8.4cm)[A knife flashing in a feint while the real blow comes from the shadows.])
=== 9.9 Example Exchange <adv-example-exchange>
Party of three. Opposition: the Bounty Veteran (Phased Boss), a Knife in the Dark and a Hound Pack. In a Fight their side starts at 14: the Veteran's 10, +1 for each escort and +2 for his relevant tags. Three PCs expect 8, so this is Deadly. The GM has 10 Woe: 6, plus 4 for Deadly. The PCs have noticed the Knife, so Ambush doesn't apply, and there's no Superiority.

#strong[Shares:] Veteran 10, Knife 2, Hound Pack 2. #strong[Cornered] at 7, or when both escorts are cleared. #strong[Desperate] at 4.

Before any reveal, the party commits Attack, Defend, Defend, assigned to three eligible PCs in rotation. The opposition commits Pack Maneuver, Knife Feint, Veteran Attack.

- Volley 1: Attack versus Maneuver is versus. The Pack spends 1 Woe on a bonus die (9 left) and wins by 2, generating 2 Power. Only #emph[run as a pack] fits this Maneuver, so the Pack counts one tag. It buys Impede (1) and Gain Position (1). Hit and Run also removes 1 shared PC Disposition. Telegraph the Knife's next action with the guttering lamp.
// Splits the example evenly, so the art below fills the rest of the page.
#colbreak(weak: true)
- Volley 2: the Knife's Feint resolves independently; the party's Defend is trumped and makes no roll. The pending Impede expires unused. Gain Position gives the Knife one bonus die. Its successful Feint removes committed Power + 1. Telegraph the Veteran thumbing back both hammers.
- Volley 3: the Veteran's Attack opposes the last PC's Defend. On his first successful Attack this exchange, Heavy Hitter grants +1 Power.
- Next exchange: a PC's Attack commits 3 Power and removes 4: the Knife's 2 and the Pack's 2. Both escorts are cleared, so at the end of the volley the Veteran is Cornered, though his side still has 10. Last Stand is usable from the next volley.
- Calling help: between volleys, the Veteran pays 1 Woe to call a Hired Gun. It arrives at the end of the exchange, adds 1 Disposition and holds that point as an escort.
]
// ART: A pack of lean hunters circling a lone traveller in the snow.
#art-fill(min: 4cm, file: "23-adversaries-part_4.jpg")[A pack of lean hunters circling a lone traveller in the snow.]
#pagebreak()
== 10. Quick Checklist <adv-quick-checklist>
  #columns(2, gutter: 2mm)[
- Intent, stakes and exits set before any roll.
- Difficulty band checked by comparing starting Disposition; mix at least two Roles.
- Flat setup modifiers counted before Superiority; both adjusted totals checked for setup defeat; original starts recorded.
- Any phased boss and fixed Special assignments recorded before setup; fixed thresholds recorded before scripting and available non-Defend Desperate category recorded before setup.
- Boss side: shares set after Superiority; the boss holds at least half, escorts up to 2 each; any exit strikes the share.
- Paramount foe: state its limits before the PCs commit to a goal; the goal stays fixed.
- Three actions and eligible actors committed before reveal; continuous rotation tracked.
- One Tell per adversary, shown before its Best action.
- Woe tracked; costs paid without overrun.
- Ordinary Disposition loss kept separate from statuses, pools and Bodies.
- Independent actions finished before victory; only continuing conflicts with an eligible boss check phases, including Cornered when every escort is cleared; benefits begin next volley.
#colbreak()
- Last Stand: eligible unlocked bearer, 2 Woe, one final volley per side per conflict; pending defeat can't be recovered.
- Final outcome, eligible Fail-safe activation, finishing procedure, deferred applications, then injury credit and settlement.
- Fail-safe: active eligible Guardian, 3 Woe, established PC blast reach; no mutual-defeat or concession trigger.
- Deferred Specials: one recorded application per named Special per target per conflict across all sources; each record resolved individually after every outcome; imposed injuries remain Resistable.
- Finishing procedures before compromise; a reinforcement adds +1 to current Disposition only, not the original start or recovery cap.
- Concessions negotiated before the next roll; compromise settled as one package.
]
