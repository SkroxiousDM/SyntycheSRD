// =====================================================================
//  SYNTYCHE — TEACHING-FIRST PRIMER, UNITS 10–12 (Pass 3 draft)
//  Design draft, not rules text. The core rulebook governs.
//
//  Compile from the repository root:
//    typst compile --root . "docs/design/Rules Audit/simplicity-flow/teaching-first-primer-units-10-12.typ"
//
//  Reader test: give a new reader these pages and nothing else. Ask them to
//   1. say when a fight needs the conflict rules;
//   2. say what happens to a Defend that meets a Feint;
//   3. say what still affects Tarin the next day;
//   4. find their own next reading.
// =====================================================================

#import "/docs/2d12System/common.typ": *

#show: apply-style
#set page(margin: (top: 14mm, bottom: 13mm, inside: 18mm, outside: 13mm))
#counter(page).update(10)
#set text(size: 15pt)
#set par(spacing: 0.9em, leading: 0.62em)
#show table: set text(size: 14pt)
#show table.cell: set text(size: 14pt)
#show heading.where(level: 2): it => block(width: 100%, above: 0.8em, below: 0.7em, sticky: true,
  inset: (bottom: 3pt), stroke: (bottom: 0.7pt + brass), text(size: 18pt, fill: blood, weight: 700, it.body))
#show heading.where(level: 3): set block(above: 1.3em, below: 0.7em)

#let panel(title, body) = block(width: 100%, inset: 12pt, stroke: 0.8pt + brass, radius: 2pt, breakable: false, {
  set par(justify: false)
  text(font: display-font, size: 14pt, weight: 700, title)
  v(5pt)
  body
})
#let full-rule(body) = text(size: 10.5pt, fill: dust, style: "italic")[Full rule: #body]
#let num(n) = text(font: display-font, weight: 900, fill: blood, size: 13pt, str(n))

// ================================================================ unit 10
== 10. A conflict

Use a *conflict* when all three are true: the outcome deserves sustained attention, an opponent can resist, and several tactical choices could change the ending. Otherwise, make an ordinary roll or don't roll.

=== Set it up

#table(columns: (22%, 78%), inset: 9pt,
  table.header([Step], [At the warehouse gate]),
  [*Intent*], [Kade, Mira and Tarin want to get their friend through. Two guards want to hold them until help arrives.],
  [*Stakes*], [Capture and nonlethal injury. Not death.],
  [*Disposition*], [Each side's shared ability to keep going. PCs *8*, guards *8*.],
  [*Script*], [Each side secretly picks three actions, in order, and who takes each one.],
)

#panel([Where the PCs' 8 comes from])[
  Mira leads: 2d12 (7 and 8) + Fight 3 + Edge 1 = 19. A third, rounded down, is 6. Kade and Tarin *back* her for +1 each. Backing costs nothing and adds no dice. The guards use their listed Grit, 5 + 3.
]

=== Four actions

#table(columns: (18%, 82%), inset: 9pt,
  table.header([Action], [What Power does]),
  [*Attack*], [Removes opposing Disposition equal to the Power committed, plus 1],
  [*Defend*], [Restores 1 of your Disposition per Power, up to your starting value],
  [*Feint*], [Removes Disposition as Attack does],
  [*Maneuver*], [Buys an edge: for example, Gain Position (a bonus die) or Impede (−3)],
)

=== Compare the two actions

- *Feint beats Defend* and *loses to Attack*. The beaten action isn't rolled.
- Two Attacks, two Defends or two Maneuvers are *independent*. Each rolls its own test.
- Every other pair is *versus*. The higher total wins.

#full-rule[Core Rules §10.1–10.5 and §10.7. Later: conflict types, Superiority and area effects.]

#pagebreak()
=== One exchange, three volleys

Reveal one volley at a time. Both sides start at 8.

#table(columns: (7%, 27%, 50%, 8%, 8%), inset: 9pt,
  table.header([], [PCs against guards], [What happens], [PCs], [Gds]),
  [#num(1)], [Kade: *Maneuver* \ Guard: *Maneuver*], [Independent. Both succeed. Kade gains Mira a bonus die. The guard puts −3 on the next PC.], [8], [8],
  [#num(2)], [Mira: *Attack* \ Guard: *Defend*], [Versus. Mira wins, 15 to 13, with 2 Power. The guards lose 2 + 1 = 3.], [8], [5],
  [#num(3)], [Tarin: *Defend* \ Guard: *Feint*], [Feint beats Defend. The guard has 2 Power, enough to remove 3.], [*7*], [*5*],
)

#panel([Tarin's choice: an injury trade])[
  Before the loss applies, Tarin accepts *_sprained shoulder −3_*: he holds the gate open while the others push through. A tier-3 injury cancels 2 loss, so the PCs lose only 1. He can do this *once per conflict*.
]

=== Inside each volley

+ Reveal, and see how the two actions interact.
+ Pay costs and roll.
+ Buy Effects and answer complications.
+ Work out Disposition loss, offer injury trades, then apply it.
+ Apply statuses, then check whether a side is out.

=== How it ends

Neither side is at 0, so both script three more volleys. Each available character acts once per round, and nobody acts twice in a row unless no one else can. Tarin acted last, so he can't go first.

A side *loses* at 0 Disposition, or when nobody can pursue its goal. A side may also offer to *concede* between volleys. The winner gets its stated goal and no more.

#full-rule[Core Rules §10.6, §10.12, §10.13 and §13.1. Later: scenery, reinforcements and creature exceptions.]

#pagebreak()
// ================================================================ unit 11
== 11. Continuing

Suppose the PCs win with *4 of their 8* Disposition left. They lost half, so they owe a *Significant* compromise: one agreed cost on their victory. Tarin's shoulder can count toward it once.

#table(columns: (20%, 40%, 40%), inset: 9pt,
  table.header([Track], [After the gate], [It comes back when]),
  [*Disposition*], [The fight is over], [Set fresh in a new conflict],
  [*Pools*], [Spent points stay spent], [You rest],
  [*Statuses*], [_sprained shoulder −3_ stays], [Treatment and healing time],
)

*The shoulder.* Ordinary treatment takes it to −2. After one full day of safe rest it drops to −1, and after one more full night it is gone.

#full-rule[Core Rules §6.5–6.8 and §10.14. Later: #emph[Dying], Scars and permanent harm.]

// ================================================================ unit 12
== 12. What next

#table(columns: (30%, 70%), inset: 9pt,
  table.header([If you are…], [Read]),
  [*A new player*], [§3 to create a character, with Chapters IV–VI],
  [*Joining tonight*], [Units 1–5 and 8, with a supplied character],
  [*A new GM*], [§2, §4, §8 and §9, then §10 and Chapter III],
  [*Experienced*], [Quick Reference and Glossary],
  [*Planning a campaign*], [Chapter VII, only the modules you use],
)

#full-rule[Sections (§) are in Chapter II, Core Rules.]
