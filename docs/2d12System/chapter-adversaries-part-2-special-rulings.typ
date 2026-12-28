#import "common.typ": *
#import "adversaries-common.typ": statblock

== 7. Special Rulings <adv-special-rulings>
The sections below give exact timing and limits for individual Specials. Look one up when its Special is in play; you don't need them to run an ordinary fight.

=== 7.1 Last Stand <adv-last-stand>
Last Stand is a defeat-triggered Special costing 2 Woe. It gives both sides one final volley, not an individual action outside rotation.

#strong[Activation.] Complete the deciding volley, including both independent actions, then check removal, defeat and mutual defeat. If a side is defeated at 0 shared Disposition, at least one participant remains able to pursue its objective, and a participating bearer has Last Stand unlocked and usable, the GM may pay 2 Woe before finalizing defeat. A Taken Out or otherwise unable bearer can't activate it. Exclude setup defeat, mutual defeat and defeat solely because nobody can continue.

For a designated phased boss, Last Stand must already have unlocked at Cornered and become usable from a subsequent volley (@adv-special-ownership-availability-revelation). Reaching 0 doesn't unlock it retroactively. Non-phased bearers follow their own availability rules.

#strong[One final volley.] Postpone defeat, finishing procedures and compromise until exactly one additional volley resolves. Both sides follow normal action interactions, costs, helping, participation and continuous rotation. Use each side's next unrevealed scripted action and its assigned actor. If the exchange has ended, each side secretly commits one action and an eligible actor, then reveals normally. This isn't a new exchange: don't refresh exchange-limited abilities or tick clocks merely for scripting the added action. Changing an unrevealed action retains the normal cost and assigned actor; Last Stand grants no free change or reassignment. An unperformable action has no free replacement.

#strong[Defeat stays pending.] The activating side remains at 0 shared Disposition. Defend, reinforcements and other Disposition recovery can't raise it during this volley or cancel its pending defeat. This restriction doesn't prevent otherwise legal supplementary purchases, status healing or other explicit effects. Reinforcements may arrive under their listed timing and participate only when normal scripting and rotation permit; arrival grants no immediate action. Last Stand neither returns a removed participant nor allows action through incapacity.

No new phase activates while defeat is pending. Previously activated benefits apply only while the boss remains eligible; there is no phase refresh or bonus action.

// PLAYTEST: Last Stand creates no exchange boundary or repeated arrival check.
If Last Stand postpones defeat after volley three, process that exchange's normal arrival check once before the extension. Eligible arrivals can't raise the pending-defeat side above 0 or grant immediate actions. An extension before the normal exchange boundary creates no arrival check. After the extension proceed to final outcome and settlement without another arrival check. Last Stand opens no action-free reinforcement-call window; no call may be inserted between activation and its final volley.

#strong[Final outcome.] Complete all independently resolving actions. The activating side then loses; if its opponent is also defeated, resolve mutual defeat. Otherwise determine the winner within the stakes from the final state. A side may use Last Stand only once per conflict; multiple bearers don't stack or chain extensions. Resolve eligible Fail-safe next, then permitted finishing procedures, deferred applications and ordinary compromise (@adv-fail-safe[§§]--@adv-deferred-special-injuries[]). Last Stand grants no immunity to those outcomes.

=== 7.2 Fail-safe <adv-fail-safe>
Fail-safe is a separate defeat-triggered Special, not an action or a deferred application under @adv-deferred-special-injuries. It costs 3 Woe and must already be unlocked and usable. A phased boss's defeat-triggered unlock follows @adv-special-ownership-availability-revelation; final defeat can't supply a missed unlock.

#strong[Trigger and participation.] After the deciding volley and any Last Stand extension, determine the final outcome. When its side loses at 0 shared Disposition, a Guardian still able to participate may pay 3 Woe and detonate before permitted finishing procedures and compromise. Being Taken Out or otherwise unable prevents activation; shared Disposition reaching 0 doesn't by itself remove an individual. Exclude setup defeat, accepted concessions, mutual defeat and defeat solely because nobody can continue. Don't reopen an already settled outcome.

#strong[Detonation.] Establish reach from the Guardian's position and the fiction. Assign one #emph[burned −3] additional compromise injury to each PC within reach; don't expand the target set to allies, bystanders or other NPCs. The detonation destroys the Guardian. It grants no action, volley or shared Disposition loss and can't change the losing side into a winner. Last Stand and Fail-safe are separate purchases: pay 2 Woe and then 3 Woe at their respective triggers; no reserved or waived cost follows from the first purchase.

#strong[Assignment isn't early harm.] Record the blast injuries when the Guardian detonates. Don't impose those compromise statuses before a finishing procedure or use them to lower its Difficulty. Their status application occurs at compromise settlement, after the @adv-deferred-special-injuries applications below.

#strong[Additional injuries and credit.] These explicit Special assignments are due even if the winner otherwise owes no injury or its ordinary compromise grade is None. They don't increase the ordinary grade or require unrelated injuries. Settle the assignments alongside any ordinary compromise costs under Core Rules @core-compromise: credit each eligible existing injury at most once across the complete settlement, never once for Fail-safe and again for another injury cost. Apply eligible Resistance and reduction to imposed injuries normally. Agreed payments remain protected. Resistance removing an injury creates no replacement cost and doesn't cancel a separate consequence.

=== 7.3 Deferred Special Injuries <adv-deferred-special-injuries>
Shock Field, Venom / Infection and any setting Special that explicitly refers to it use this procedure. Fail-safe instead uses @adv-fail-safe; no other Special is brought into this procedure merely by similar wording.

#strong[Record each application.] Each qualifying paid activation records one incoming application against the affected target: Special, target, status, tier, trigger order and used-named-Special allowance. Shock Field records #emph[jolted −2] when a PC loses a versus roll to the Guardian in melee, not only on Attack. Venom / Infection records #emph[poisoned −2] after a successful Attack; it doesn't require a versus win if the Attack resolves independently. Each Special retains its listed target restrictions. A tie or trumped no-roll action doesn't qualify. Before payment, check a conflict-wide used-named-Special record. Each named Special may record only one application per target per conflict, across all sources. Mark use on recording, not infliction. Ineligible repeats spend no Woe for that application; other action effects resolve normally. Different named Specials have separate allowances. Reduction to 0, source removal, phase changes, reserves, record resolution or conflict-type changes don't reset use. Renaming or reskinning grants no new allowance; variants share the original unless expressly stated otherwise. This creates no new outside-conflict Shock Field procedure. Setting Specials retain their listed outside-conflict effects and immediate benefits; deferral applies only to the recorded status application.

#strong[Pending isn't inflicted.] A record isn't an active status. It imposes no penalty, doesn't stack or cause tier-6 consequences, can't be treated or healed yet, and changes neither Disposition nor participation when recorded.

#strong[Every outcome.] Recorded applications remain due after victory, defeat, mutual defeat or accepted concession. Finalize the outcome after any Last Stand extension, resolve eligible Fail-safe activation and then any permitted finishing procedure before applying these records. Concession terms must acknowledge pending applications; they can't waive them or convert them into unresistable agreed payments. These remain imposed Special effects.

#strong[Resolve individually.] Before ordinary compromise's existing-injury credit or Fail-safe injury settlement, resolve records in trigger order. Apply eligible Resistance and harm reduction separately to each incoming application, then stack what remains normally. Don't combine records into a larger incoming status before Resistance. Resolve resulting tier-6, Scar, Dying or explicit creature-specific consequences normally. An application reduced to tier 0 creates no status or replacement cost.

#strong[No payment by an existing injury.] Compromise credit can't discharge a deferred application. Normal stacking with an existing matching status still applies. After all applications resolve, an injury actually remaining may satisfy one eligible ordinary compromise injury cost under Core Rules @core-compromise. Pending records alone supply no credit. Across Fail-safe and ordinary costs, each injury is credited only once (@adv-fail-safe).

#strong[Binding outcome.] These applications, Resistance costs and resulting status consequences don't restore Disposition, reopen the settled outcome or grant an action or volley. Clear each record after resolution. Then settle Fail-safe assignments and ordinary compromise where applicable; apply any agreed concession costs under their protected-payment rules. Recover each layer only through its own procedure.

=== 7.4 Interpose (Bulwark) <adv-interpose>
// PLAYTEST: Status interception and Hold the Line share one use per exchange.
Once per exchange in a conflict, choose status interception below or Hold the Line. When an ally would receive an imposed status that you can physically or otherwise fictionally intercept, you may take that status in their place. Outside conflicts, you can intercept a fitting status with no frequency limit.

Declare Interpose before the original target rolls Resistance or applies any harm reduction.

- Redirect the entire incoming status to yourself. The original target receives none of that status.
- Resolve your own normal Resistance or NPC harm reduction against it, then stack what remains normally. Don't first apply the original target's Resistance, armour or other reduction.
- Interpose redirects; it doesn't reduce the tier. Ordinary NPCs still get only one reduction per status (Core Rules @core-npcs-harm).
- It can't redirect shared Disposition loss or any protected payment (Core Rules @core-costs-failures-complications).
- You must be able to intercept the source of harm in the established fiction. You can't protect an ally from an area effect that already affects both of you.

#emph[Example:] a guardian with Interpose can step into a shock-baton strike that would inflict #emph[jolted −3] on an ally. The guardian receives #emph[jolted −3] and uses its own eligible reduction. It can't intercept ordinary Disposition loss or shield that ally from a blast that already catches them both.

#strong[Hold the Line.] While able to participate and fictionally able to shield an ally, reduce combined ordinary Disposition loss from one successful opposing Attack by 1, minimum 0. Declare after calculating loss but before injury trade or loss application. It may trigger outside the assigned turn and grants no action or rotation credit. Apply once, including ordinary area-loss bonuses; multiple Bulwarks can't apply it to the same Attack. An eligible injury trade may cancel remaining ordinary loss normally. Exclude Feint, Maneuver, separately listed Special damage, statuses and protected payments. It can't solely protect the Bulwark when no ally is being shielded. No outside-conflict effect.

// ART: A towering stone guardian fitting its own broken arm back into place.
#place(auto, float: true, art-fill(min: 6cm, file: "54-adversaries-guardian_self_repair.jpg", height: 14.4cm)[A towering stone guardian fitting its own broken arm back into place.])
=== 7.5 Guardian Self-Repair <adv-guardian-self-repair>
Once per guardian per exchange, after the guardian succeeds on its assigned scripted action, including Success with Complication, it may spend 1 Woe to choose one:
- Restore up to 2 of its side's shared Disposition, up to its original adjusted starting Disposition. On a boss side, restore shares in order (@adv-bosses-escorts).
- Remove up to 2 tiers from one existing physical status on that guardian that its repair systems can address.

Self-Repair supplements the successful action. It requires no additional action or Power. The action qualifies even when all its Power funds permitted supplementary Effects.

Resolve Self-Repair at the end of the triggering volley, after both independent actions and their immediate consequences, but before Bolt departures, final defeat, mutual-defeat and defeat-triggered Special checks (@adv-shared-special-timing). The guardian must still be able to participate and pay the full 1 Woe. Disposition recovery requires the side to remain above 0 at that point. Status repair doesn't restore Disposition or cancel pending defeat.

// PLAYTEST: Variant C is the sole lead rule.
Disposition recovery from 0 isn't allowed in this window. Use the post-repair total to determine the outcome. It can't reopen a finalized outcome, reverse setup defeat or an accepted concession, or override an explicit recovery prohibition such as Last Stand's pending-defeat restriction.

Each guardian tracks its own use. Failed, tied, trumped or unperformed actions don't qualify. An unused opportunity expires at the end of the volley; an extra volley within the same exchange doesn't refresh it.

Choose Disposition or status repair, not both. Neither repairs the other layer, refills pools, erases Scars, returns a Taken Out participant or affects a protected payment (Core Rules @core-costs-failures-complications). At or above the cap, Disposition repair restores nothing but doesn't reduce any excess.
