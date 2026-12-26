// =====================================================================
//  SYNTYCHE — TEACHING-FIRST VOLLEY SPREAD (Pass 2 prototype)
//  Design prototype, not rules text. The core rulebook governs.
//  Example: Core Rules §13.1. Step numbers: §10.6.
//
//  Compile from the repository root:
//    typst compile --root . "docs/design/Rules Audit/simplicity-flow/teaching-first-volley-spread.typ"
//
//  Reader test: give a new reader the spread and nothing else. Ask them to
//   1. say which volley changes no Disposition, and why;
//   2. say how much Disposition the guards lose in volley 2;
//   3. say what happens to Tarin's Defend in volley 3;
//   4. name two ways Kade could answer the what-if complication.
// =====================================================================

#import "/docs/2d12System/common.typ": *

#show: apply-style
#set page(binding: right, margin: (top: 13mm, bottom: 12mm, inside: 17mm, outside: 12mm))
#counter(page).update(2)
#set text(size: 12pt)
#set par(spacing: 0.65em, leading: 0.52em)
#show table: set text(size: 11.5pt)
#show table.cell: set text(size: 11.5pt)
#show heading.where(level: 2): it => block(width: 100%, above: 0.8em, below: 0.6em, sticky: true,
  inset: (bottom: 3pt), stroke: (bottom: 0.7pt + brass), text(size: 14pt, fill: blood, weight: 700, it.body))

// ---------------------------------------------------------------- pieces
#let die(n, comp: false) = box(baseline: 0.22cm, width: 0.74cm, height: 0.72cm, {
  let r = 0.37cm
  place(center + horizon, polygon(fill: if comp { black } else { white }, stroke: 1pt + black,
    ..range(5).map(k => {
      let a = -90deg + k * 72deg
      (r + r * calc.cos(a), r + r * calc.sin(a))
    })))
  place(center + horizon, text(font: display-font, weight: 900, size: 8.5pt,
    fill: if comp { white } else { black }, number-type: "lining", str(n)))
})
#let roll(c, a) = [#die(c, comp: true) #die(a)]

#let steps(..rows) = table(columns: (11%, 89%), inset: (x: 5pt, y: 4.5pt),
  table.header([Step], [What happens]),
  ..rows.pos().map(((n, body)) => ([#n], body)).flatten())

#let score(pcs, guards) = block(width: 100%, above: 0.5em, below: 0.5em, inset: (x: 8pt, y: 5pt),
  stroke: 0.8pt + brass, radius: 2pt,
  align(center, text(font: display-font, weight: 700, size: 10pt)[PCs #pcs #h(14pt) Guards #guards]))

#let note(title, body) = block(width: 100%, inset: 8pt, stroke: (left: 2.5pt + brass), breakable: false, {
  set par(justify: false)
  text(font: display-font, size: 11pt, weight: 700, title)
  v(3pt)
  text(size: 11pt, body)
})

// ---------------------------------------------------------------- left page
== A fight in three volleys

Kade, Mira and Tarin meet two guards at a warehouse gate. The PCs want to get their friend through. The guards want to hold them until reinforcements arrive. The stakes are capture and nonlethal injury.

*Disposition* is a side's shared staying power in this fight. Each side starts with *8*.

#note([Side note: where the PCs' 8 comes from])[
  Mira leads with Fight +3 and Edge 1. She rolls 7 and 8, so 7 + 8 + 3 + 1 = 19. A third of 19, rounded down, is 6. Kade and Tarin back her for +1 each: *8*. Backing adds no dice. The guards' Grit, 5 and 3, gives their 8 without a roll.
]

Before anything is revealed, each side secretly *scripts* its three volleys.

#table(columns: (16%, 42%, 42%), inset: (x: 6pt, y: 3.5pt),
  table.header([Volley], [PCs], [Guards]),
  [1], [Kade: Maneuver], [First guard: Maneuver],
  [2], [Mira: Attack], [Second guard: Defend],
  [3], [Tarin: Defend], [First guard: Feint],
)

== Volley 1: both move

Maneuver against Maneuver is *independent*: each side rolls its own test, and neither blocks the other.

#steps(
  ([5–6], [Reveal both Maneuvers. They're independent. No scenery Danger is used.]),
  ([7–9], [No costs. Both roll.
    #v(1pt)
    Kade #roll(6, 7) + Stealth 3 = *16*, against 16 (Standard 15, +1 for the guard's Guard). \
    Guard #roll(6, 7) + Maneuver 2 = *15*, against 15.]),
  ([10], [Both are Clean Successes with *2 Power*: 1 for succeeding and 1 for a tag. Kade's tag is _I Belong Where No One Looks_.]),
  ([11–14], [No complications. Kade buys *Gain Position* (1 Power): Mira gets a bonus die. His other Power becomes Weal. The guard buys *Impede* (1): the next PC to act takes −3. It also buys *Discover* (1): Tarin is covering the escape route.]),
  ([15–20], [Neither Maneuver changes Disposition. Nothing else triggers.]),
)

#score(8, 8)

#block(width: 100%, inset: 10pt, stroke: 1pt + ink, radius: 2pt, breakable: false)[
  #set par(justify: false)
  #text(font: display-font, size: 11.5pt, weight: 700)[What if Kade's dice were swapped?]

  Not part of the example. Suppose Kade rolled #roll(7, 6) instead. The total is still 16 and he still has 2 Power, but the Complication die is now *higher*: Success with Complication.

  *Step 11.* The GM names it: Kade knocks over a stack of crate lids, and the clatter carries toward the reinforcements' post. Minor. Kade may give the GM *1 Woe* to cancel it.

  *Step 12.* If he doesn't, he reserves 1 Power for Gain Position. He may spend the other to remove the minor complication, and then gains no Weal.

  *Step 13.* Or he keeps the Weal and *Resists* once, paying the rolled cost from a pool.

  Afterward, ignore the swap and go on to volley 2.
]

// ---------------------------------------------------------------- right page
#pagebreak()
== Volley 2: strike and guard

Attack against Defend is a *versus* test: the higher total wins.

#steps(
  ([5–6], [Reveal Mira's Attack and the second guard's Defend.]),
  ([7–9], [Mira rolls her Gain Position die too. She keeps the Complication die and the higher other die.
    #v(1pt)
    Mira #roll(6, 9) (the 2 is discarded) + Fight 3 − Impede 3 = *15* \
    Guard #roll(4, 6) + Defend 3 = *13*]),
  ([10], [Mira wins: *2 Power*, 1 for winning and 1 for her weapon's Attack tag. The guard has Failure with a Benefit.]),
  ([11–14], [Mira puts both Power into Attack. The guard notices a barred service wicket beside the gate. It may matter later, but it grants no free action.]),
  ([15–17], [Attack removes Power + 1 = *3*. The guards fall from 8 to *5*. The losing Defend restores nothing.]),
  ([18–20], [Nothing else triggers. Both Maneuver benefits are now spent.]),
)

#score(8, 5)

== Volley 3: the feint

Feint *trumps* Defend: Tarin doesn't roll, and his Defend does nothing.

#steps(
  ([5–6], [Reveal Tarin's Defend and the first guard's Feint.]),
  ([7–10], [Only the guard rolls: #roll(5, 8) + Feint 2 = *15*, against 15. Clean Success, *2 Power*.]),
  ([11–15], [The guard puts both into Feint. It would remove *3* from the PCs.]),
  ([16], [Tarin offers an injury trade and accepts _sprained shoulder −3_.]),
  ([17], [The injury cancels 2 of the 3. The PCs lose 1: from 8 to *7*.]),
  ([18–20], [Nothing else triggers. Nobody has been defeated.]),
)

#score(7, 5)

#note([Side note: the injury trade])[
  Tarin takes a lasting injury to protect his side's Disposition: he holds the gate open while the others push through. A tier-3 injury cancels 2 loss. He can trade only once in this conflict, and only one PC could trade against this Feint. Nothing can Resist or undo the trade. The shoulder stays hurt after the fight.
]

== What happens next

#table(columns: (1fr, auto, auto), inset: (x: 6pt, y: 3.5pt),
  table.header([After], [PCs], [Guards]),
  [Setup], [8], [8],
  [Volley 1], [8], [8],
  [Volley 2], [8], [5],
  [Volley 3], [*7*], [*5*],
)

Neither side is at 0, so they script a new exchange (step 4). Tarin acted last, so he can't take its first volley.

#text(size: 9pt, fill: dust, style: "italic")[Full rule: Core Rules §10.6 and §13.1. Complications: §2.6.]
