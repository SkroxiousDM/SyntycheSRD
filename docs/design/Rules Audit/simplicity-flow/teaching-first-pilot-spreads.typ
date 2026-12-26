// =====================================================================
//  SYNTYCHE — TEACHING-FIRST PILOT SPREADS (Pass 2 prototype)
//  Design prototype, not rules text. The core rulebook governs.
//
//  Compile from the repository root:
//    typst compile --root . "docs/design/Rules Audit/simplicity-flow/teaching-first-pilot-spreads.typ"
//  One spread: left page dice and outcome, right page Power and ledger.
//
//  Reader test: give a new reader the spread and nothing else. Ask them to
//   1. name the two dice kept from 4, 5 and a bonus die of 11 (4 is the Complication die);
//   2. name the outcome for Complication die 9, other die 7, Skill +2, Standard 15;
//   3. explain how a roll can succeed and still miss the goal;
//   4. say what a complication can't do to a purchased Effect.
// =====================================================================

#import "/docs/2d12System/common.typ": *

#show: apply-style
// page 1 is the left-hand page of the spread
#set page(binding: right, margin: (top: 15mm, bottom: 14mm, inside: 18mm, outside: 12mm))
#counter(page).update(2)
#set text(size: 11pt)
#set par(spacing: 0.7em, leading: 0.55em)
#show heading.where(level: 2): it => block(width: 100%, above: 0.9em, below: 0.7em, sticky: true,
  inset: (bottom: 3pt), stroke: (bottom: 0.7pt + brass), text(size: 14.5pt, fill: blood, weight: 700, it.body))
#show heading.where(level: 3): set block(above: 0.8em, below: 0.4em)
#show figure: set block(above: 0.6em, below: 0.6em)

// ---------------------------------------------------------------- pieces
// Complication die black; action dice white; a discarded die is greyed and dashed
#let die(n, label, comp: false, keep: true, r: 0.85cm) = box(width: 2.5cm, align(center, {
  let edge = if keep { black } else { rgb("#777777") }
  box(width: 2*r, height: 2*r, {
    place(center + horizon, polygon(fill: if comp { black } else { white },
      stroke: (paint: edge, thickness: 1.4pt, dash: if keep { "solid" } else { "dashed" }),
      ..range(5).map(k => {
        let a = -90deg + k * 72deg
        (r + r * calc.cos(a), r + r * calc.sin(a))
      })))
    place(center + horizon, text(font: display-font, weight: 900, size: r * 0.62,
      fill: if comp { white } else { edge }, number-type: "lining", str(n)))
  })
  v(1pt)
  text(size: 8.5pt, weight: if keep { 700 } else { 400 }, label)
}))

#let diagram(alt, body) = figure(kind: "diagram", supplement: none, alt: alt,
  block(width: 100%, breakable: false, align(left, body)))

#let panel(title, body, height: auto) = block(width: 100%, height: height, inset: 9pt, stroke: 0.8pt + brass, radius: 2pt, breakable: false, {
  set par(justify: false)
  text(font: display-font, size: 10pt, weight: 700, tracking: 0.04em, title)
  v(5pt)
  body
})

#let clock(filled) = box(baseline: 2pt, {
  for i in range(3) {
    box(width: 0.8cm, height: 0.45cm, stroke: 1pt + ink, fill: if i < filled { black } else { white })
    h(2pt)
  }
})

#let full-rule(body) = text(size: 9pt, fill: dust, style: "italic")[Full rule: #body]

// ---------------------------------------------------------------- left page
== Read the dice

You roll two d12s. Before the roll, pick one of them as the *Complication die*. Its colour or position should make it easy to spot.

Always keep two dice:

+ the *Complication die*, whatever it shows; and
+ the *highest other* action die.

Discard the rest. Add the two dice you kept, your Skill and any modifiers. Meet or beat the Difficulty to succeed.

#grid(columns: (2fr, 3fr), column-gutter: 4mm, [
=== With two dice

Tarin wants to copy a shipping ledger before the clerk returns. His Stealth is +2 and the Difficulty is Standard 15. With no other dice, he keeps both.

#diagram("Two dice, both kept. Complication die 4 plus other die 12 makes 16. Adding Stealth 2 gives 18, which meets Standard 15.",
  align(center, {
    die(4, [Complication die \ kept], comp: true); h(0.1cm); die(12, [Other die \ kept])
    v(8pt)
    text(size: 11pt)[4 + 12 + Stealth 2 = *18* \ against 15: *success*]
  }))

], [
=== With a bonus die

Suppose Tarin spends Effort before rolling to add one die. He pays 3 points from the relevant pool, minus that pool's Edge. He rolls three dice and still keeps only two.

#diagram("Three dice. The Complication die, 4, is kept. The bonus die, 11, is higher than the other action die, 5, so 11 is kept and 5 is discarded. 4 plus 11 plus 2 is 17.",
  align(center, {
    die(4, [Complication die \ kept], comp: true); h(0.1cm); die(5, [Action die \ discarded], keep: false); h(0.1cm); die(11, [Bonus die \ kept])
    v(8pt)
    text(size: 11pt)[4 + 11 + Stealth 2 = *17* \ against 15: *success*]
  }))

])

You can add at most two bonus dice. You can't keep a lower die to make the kept pair match.

#full-rule[Core Rules §2.1 and §2.4. Some abilities change dice (§2.8).]

== Read the outcome

The two dice you kept answer two different questions.

#diagram("Question one: does the total meet the Difficulty? Question two: is the Complication die lower than, higher than or equal to the other kept die?",
  grid(columns: (1fr, 1fr), column-gutter: 5mm,
    panel([1. Did it succeed?], height: 1.9cm)[Compare the *total* with the Difficulty.],
    panel([2. Which outcome?], height: 1.9cm)[Compare the *Complication die* with the other kept die. Use the faces only, without Skill or modifiers.]))

Put the two answers together. Each example uses Stealth +2 against Standard 15.

#let cell(name, faces, note) = [*#name* \ #text(size: 8.5pt)[#faces] \ #note]
#diagram("Six outcomes. Complication die lower: Clean Success or Failure with a Benefit. Higher: Success with Complication or Failure with Complication. Matching: Critical Success or Critical Failure.",
  table(columns: (22%, 39%, 39%), inset: 7pt,
    table.header([Complication die], [Total meets 15], [Total below 15]),
    [*Lower* than the other die],
    cell([Clean Success], [4 and 12, total 18], [You succeed.]),
    cell([Failure with a Benefit], [3 and 8, total 13], [You fail, but the GM names a useful opening.]),
    [*Higher* than the other die],
    cell([Success with Complication], [9 and 7, total 18], [You succeed, and something goes wrong too.]),
    cell([Failure with Complication], [8 and 3, total 13], [You fail and suffer a complication.]),
    [*Matching* the other die],
    cell([Critical Success], [8 and 8, total 18], [You succeed, with 1 extra Power and a flourish.]),
    cell([Critical Failure], [5 and 5, total 12], [You fail and suffer a major complication.]),
  ))

Trouble comes from the *danger* the GM names before the roll. For Tarin, it's this: the clerk returns and spots him.

#sidebar("Success isn't the goal")[
  A successful roll gives you *Power*. You spend Power to get results. The facing page shows how.
]

#text(size: 9.5pt)[_Optional:_ the GM can call a roll Risky, which adds a separate die (§2.7).]

#full-rule[Core Rules §2.5.]

// ---------------------------------------------------------------- right page
#pagebreak()
== Turn success into results

Before the roll, agree what the goal takes. Tarin's goal is to copy the ledger. The table agrees that this means filling a 3-segment clock.

#align(center)[*Copy the Ledger* #h(8pt) #clock(0)]

=== Count your Power

Only a successful roll makes Power.

#diagram("Power equals 1 for succeeding, plus 1 for each full 3 points above the Difficulty, plus 1 for each relevant tag to a maximum of 2. A Critical Success adds 1.",
  table(columns: (1fr, auto), inset: (x: 6pt, y: 4pt),
    table.header([You get], [Power]),
    [For succeeding], [1],
    [For each full 3 points your total is above the Difficulty], [+1],
    [For each relevant tag (at most 2)], [+1],
    [For a Critical Success], [+1],
  ))

Tarin's tag _My Hands Have a Mind of Their Own_ is relevant here. With a total of 18, he gets 1 for succeeding, 1 for beating 15 by 3, and 1 for the tag: *3 Power*.

=== Spend it on Effects

*Effects* are what your action accomplishes. Here, Tarin buys *Advance*: 1 Power fills 1 segment.

#diagram("Three Power buys three segments of Advance, which fills the clock and achieves the goal.",
  align(center)[*3 Power* → 1 segment each #h(8pt) #clock(3) #h(8pt) *Goal achieved*])

Power you don't spend becomes *Weal*, which the party shares (at most 6). It accomplishes nothing in the story right now.

After a success, you can spend Effort for *+1 Power*. It costs 3 points from the relevant pool, minus that pool's Edge. It can't turn a failure into a success. Your Effort Level limits uses per roll, including any die you bought before rolling.

#full-rule[Core Rules §2.4, §2.5, §5 and §9.1.]

== One goal, four results

The same action, rolled four different ways. Each panel is a separate roll with Stealth +2, _My Hands Have a Mind of Their Own_ and Standard 15. Tarin buys no bonus die.

#let result(title, dice, total, power, filled, body) = panel(title)[
  #text(size: 9.5pt)[
    Complication die *#dice.at(0)*, other die *#dice.at(1)* \
    Total *#total* · Power *#power*
  ]
  #v(4pt)
  #clock(filled) #h(4pt) #text(size: 9.5pt)[#filled of 3]
  #v(4pt)
  #text(size: 10pt, body)
]

#diagram("Four panels. Enough Power: 3 Power fills the clock. Short: 2 Power fills 2 of 3 segments. Complication: 3 Power fills the clock and Tarin accepts a minor complication. Failure with a Benefit: no Power, the clock stays empty and an opening appears.",
  grid(columns: (1fr, 1fr), column-gutter: 4mm, row-gutter: 4mm,
    result([Enough], (4, 12), 18, 3, 3)[*Clean Success.* He copies the whole ledger.],
    result([Short], (3, 11), 16, 2, 2)[*Clean Success,* but the goal needed 3. He has only part of the ledger. Effort could have bought the third Power; he doesn't spend it.],
    result([Complication], (9, 7), 18, 3, 3)[*Success with Complication.* The clerk returns early and starts asking around. Tarin accepts this minor trouble. He still has the copy.],
    result([Failure with a Benefit], (3, 8), 13, 0, 0)[*Failure.* No Power, not even from his tag. The drawer is locked, but the clerk's key ring hangs by the door. Using it is a new action.],
  ))

#sidebar("A purchased Effect stays")[
  A complication can't cancel or empty an Effect you've bought.
]

In the Complication panel, Tarin could have answered instead: pay the GM 1 Woe to cancel it, spend Effort for 1 more Power to reduce it, or Resist it once. The next primer unit teaches the order.

#full-rule[Core Rules §2.5, §2.6 and §13.2.]
