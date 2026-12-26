// =====================================================================
//  SYNTYCHE — TEACHING-FIRST PRIMER, UNITS 7–9 (Pass 3 draft)
//  Design draft, not rules text. The core rulebook governs.
//
//  Compile from the repository root:
//    typst compile --root . "docs/design/Rules Audit/simplicity-flow/teaching-first-primer-units-7-9.typ"
//
//  Reader test: give a new reader these pages and nothing else. Ask them to
//   1. put buyoff, mitigation and Resistance in order;
//   2. say which of four fictional elements change a roll;
//   3. say who owns Tychē Points, Weal and Woe;
//   4. say what happens when a cost is more than a pool holds.
// =====================================================================

#import "/docs/2d12System/common.typ": *

#show: apply-style
#set page(margin: (top: 14mm, bottom: 13mm, inside: 18mm, outside: 13mm))
#counter(page).update(7)
#set text(size: 13pt)
#set par(spacing: 0.7em, leading: 0.55em)
#show table: set text(size: 12.5pt)
#show table.cell: set text(size: 12.5pt)
#show heading.where(level: 2): it => block(width: 100%, above: 0.8em, below: 0.7em, sticky: true,
  inset: (bottom: 3pt), stroke: (bottom: 0.7pt + brass), text(size: 16pt, fill: blood, weight: 700, it.body))
#show heading.where(level: 3): set block(above: 0.9em, below: 0.5em)

#let panel(title, body) = block(width: 100%, inset: 9pt, stroke: 0.8pt + brass, radius: 2pt, breakable: false, {
  set par(justify: false)
  text(font: display-font, size: 12.5pt, weight: 700, title)
  v(5pt)
  body
})
#let full-rule(body) = text(size: 9.5pt, fill: dust, style: "italic")[Full rule: #body]
#let num(n) = text(font: display-font, weight: 900, fill: blood, size: 13pt, str(n))

// ================================================================ unit 7
== 7. Handle trouble

Tarin rolls a 9 on the Complication die and a 7. His total is 18, for *3 Power*. He succeeds, but with a complication.

The GM says what happens and how bad it is *before* anyone responds: "The clerk returns early and starts asking questions. This is a *minor* complication."

#table(columns: (22%, 60%, 18%), inset: 5pt,
  table.header([Severity], [Impact], [Buyoff]),
  [Minor], [Changes your next decision or makes a limited problem], [1 Woe],
  [Moderate], [Changes the scene or makes a large new problem], [2 Woe],
  [Major], [Escalates sharply or causes lasting trouble], [3 Woe],
)

=== Answer in this order

#table(columns: (7%, 43%, 50%), inset: 5pt,
  table.header([], [Step], [Tarin]),
  [#num(1)], [*Hear it.* The GM names it and its severity.], [Minor: the clerk asks questions.],
  [#num(2)], [*Buy it off?* Give the GM Woe to cancel it all.], [He may give 1 Woe. He declines.],
  [#num(3)], [*Assign Power.* You may spend Effort or Weal for more. Fund your Effect first.], [All 3 Power goes to the clock.],
  [#num(4)], [*Mitigate.* Each spare Power lowers it one step.], [He has no spare Power.],
  [#num(5)], [*Resist.* Once, lower what remains one step.], [He declines.],
  [#num(6)], [*Record it.*], [The clerk is asking around. The ledger is copied.],
)

No more Power can be bought once Resistance begins. A complication never empties an Effect you bought.

=== Other choices Tarin had

#grid(columns: (1fr, 1fr), column-gutter: 4mm,
  panel([Buy one more Power])[He spends Effort: 3 − 2 Edge = *1 Mētis*. The new Power is spare, so it lowers the minor complication to nothing. This needs his one use of Effort.],
  panel([Resist])[Mētis fits being caught. He rolls 2 + Edge 2 = *4 dice* and reads the highest. Suppose it is 10: he pays *1 Mētis*, and the minor complication is gone.])

#table(columns: (1fr,) * 5, inset: 5pt, align: center,
  table.header([Highest die], [Two or more 12s], [9–12], [5–8], [1–4]),
  [Pool cost], [0, and clear a tier-1 status], [1], [2], [3],
)

You don't subtract Edge from this cost. If the trouble is a harmful status, Resistance lowers it by 2 tiers.

#full-rule[Core Rules §2.6 and §6. Later: GM-bought and NPC complications.]

// ================================================================ unit 8
#pagebreak()
== 8. Fictional elements

Four kinds of fact can matter to a roll. Each does a *different* job.

#table(columns: (19%, 27%, 29%, 25%), inset: 7pt,
  table.header([Element], [In the customs office], [On the roll], [It ends when]),
  [*Tag* \ part of who you are], [_My Hands Have a Mind of Their Own_], [1 Power on a success. No modifier.], [It stays. A burned tag waits for recovery.],
  [*Personal status* \ a state you are in], [_cut hand −2_], [−2 to actions that need that hand.], [The hand is treated and heals.],
  [*Situational Condition* \ an outside circumstance], [_dim lamplight 2_], [−2 to reading and copying. It could help a different action, such as hiding.], [Someone brings more light.],
  [*Truth* \ an established fact], [_The office has one door_], [No modifier. It decides what is possible.], [The fact changes.],
)

=== Ask these questions

#table(columns: (50%, 50%), inset: 7pt,
  table.header([If the fact...], [It is a...]),
  [says something about your character that can help or cause trouble], [tag],
  [is a physical, mental or emotional state], [status, rated 1–6],
  [comes from outside and helps or hinders by a number], [Situational Condition, rated 1–6],
  [allows, forbids or requires something], [Truth, with no number],
)

=== Put it on the dice

Tarin has a cut hand and poor light. He rolls 4 and 12.

#panel([The total])[#align(center, text(size: 13pt)[4 + 12 + Stealth 2 − _cut hand_ 2 − _dim lamplight_ 2 = *14*])
  #align(center)[He needs 15, so this time he fails. His tag gives no Power on a failure.]]

One status and one Condition both count, because they are different kinds. Among several of the same kind, use only the *highest helpful* and the *highest harmful*.

=== Write it down

For a status or Condition, record its *name and number*, what it *affects*, and what *ends it*. At tier 6, a status takes you out of what it describes.

_cut hand −2_: handling and writing; ends when treated and healed.

#full-rule[Core Rules §2.1, §5.1, §5.2 and §8. Later: how repeated statuses stack.]

// ================================================================ unit 9
#pagebreak()
== 9. Resources

Know whose each resource is, what it does and whether it lasts.

#table(columns: (17%, 16%, 41%, 26%), inset: 7pt,
  table.header([Resource], [Owner], [Use it to], [Keeps]),
  [*Pools* \ Sōma, Mētis, Psychē, Pneuma], [Each PC], [pay for Effort, Help, Resistance and some abilities], [Spent until recovered],
  [*Tychē Points*], [Each PC], [reroll or add +2 (Invoke), declare a minor fact, or Resist at no cost], [Reset to 3 each session; hold at most 6],
  [*Weal*], [The party], [add dice, add Power, ask a question, create a Truth and more], [At most 6; lose 1 each scene],
  [*Woe*], [The GM], [add complications, power opponents and escalate], [Starts at 2 per PC each session],
)

=== Common prices

#table(columns: (1fr, auto), inset: (x: 7pt, y: 5pt),
  table.header([Spend], [Cost]),
  [A bonus die with Weal: first, second], [1, 2],
  [+1 Power on a success with Weal], [2],
  [Invoke or Declare], [1 Tychē Point],
  [Effort, for a die or +1 Power], [3 pool points minus Edge],
)

=== Compels

A *compel* is an offer of trouble that fits a tag, a Scar, a Belief or your Instinct. The GM offers it: "_Unattended Means Unclaimed_. The clerk's seal ring is right there. You pocket it."

- *Accept:* it happens, and Tarin gains 1 Tychē Point.
- *Refuse:* Tarin pays 1 Tychē Point. With none to pay, he accepts and gains the point.

A compel is not a complication from the dice. You can't buy it off, mitigate it or Resist it.

=== Running dry

You run dry when a cost empties a pool, or is more than the pool holds.

#panel([Example])[Tarin has *1 Pneuma* left and must pay *2* to Resist. He pays 1. The overrun is 1, so he takes a harmful running-dry status of tier 1 + 1 = *2* straight away. Then he finishes Resisting.]

It doesn't take him out or refill the pool, and he can't Resist that status.

#full-rule[Core Rules §3.6, §4, §6.1 and §9. Later: Escalation.]
