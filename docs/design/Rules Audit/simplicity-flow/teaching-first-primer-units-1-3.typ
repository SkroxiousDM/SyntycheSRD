// =====================================================================
//  SYNTYCHE — TEACHING-FIRST PRIMER, UNITS 1–3 (Pass 3 draft)
//  Design draft, not rules text. The core rulebook governs.
//  Tarin is a proposed pregenerated character, built from §3.
//
//  Compile from the repository root:
//    typst compile --root . "docs/design/Rules Audit/simplicity-flow/teaching-first-primer-units-1-3.typ"
//
//  Reader test: give a new reader these pages and nothing else. Ask them to
//   1. say who sets the Difficulty and who says what Tarin does;
//   2. give one action that needs no roll, and why;
//   3. find Tarin's Stealth, the pool that pays for it, and its Edge;
//   4. list what must be agreed before Tarin rolls.
// =====================================================================

#import "/docs/2d12System/common.typ": *

#show: apply-style
#set page(margin: (top: 14mm, bottom: 13mm, inside: 18mm, outside: 13mm))
#set text(size: 11.5pt)
#set par(spacing: 0.7em, leading: 0.55em)
#show table: set text(size: 11pt)
#show table.cell: set text(size: 11pt)
#show heading.where(level: 2): it => block(width: 100%, above: 0.8em, below: 0.7em, sticky: true,
  inset: (bottom: 3pt), stroke: (bottom: 0.7pt + brass), text(size: 16pt, fill: blood, weight: 700, it.body))
#show heading.where(level: 3): set block(above: 0.9em, below: 0.5em)

#let panel(title, body, height: auto) = block(width: 100%, height: height, inset: 9pt, stroke: 0.8pt + brass, radius: 2pt, breakable: false, {
  set par(justify: false)
  text(font: display-font, size: 11pt, weight: 700, title)
  v(5pt)
  body
})
#let say(who, body) = (strong(who), body)
#let full-rule(body) = text(size: 9.5pt, fill: dust, style: "italic")[Full rule: #body]

#[
#set text(size: 13pt)
#show table: set text(size: 12.5pt)
#show table.cell: set text(size: 12.5pt)
// ================================================================ unit 1
== 1. What play looks like

Syntyche is a conversation. One person is the *GM*, who plays the world and everyone in it. Each other person plays one *player character*, or *PC*.

#grid(columns: (1fr, 1fr), column-gutter: 4mm,
  panel([The GM], height: 4.8cm)[
    - describes the world;
    - decides how others act;
    - sets the Difficulty and names what could go wrong;
    - rolls for the opposition when a rule calls for it.
  ],
  panel([You, the player], height: 4.8cm)[
    - say what your character wants and does;
    - decide what your character thinks and risks;
    - roll your character's dice;
    - record changes on your sheet.
  ])

=== The loop

#align(center, text(font: display-font, weight: 700, size: 11pt)[The GM describes #sym.arrow You say what you do #sym.arrow Roll, if needed #sym.arrow The situation changes])

=== When to roll

Roll only when the outcome is *uncertain* and it *matters*. Otherwise the action simply happens.

=== At the table

Tarin is in a customs office. He needs a copy of a shipping ledger.

#table(columns: (18%, 82%), inset: 9pt,
  table.header([Who], [Says]),
  ..say([GM], [The clerk has stepped out. The ledger lies open on his desk. The street door is behind you.]),
  ..say([Player], [I close the office door so the draught won't turn the pages.]),
  ..say([GM], [Done. No roll.]),
  ..say([Player], [Then I copy the ledger before the clerk gets back.]),
  ..say([GM], [That's uncertain, and it matters. Let's agree what it takes before you roll.]),
)

Closing the door needed no roll: nothing was in doubt. Copying against time does.

#full-rule[Core Rules §2 and §2.2.]

]
#[
// ================================================================ unit 2
#pagebreak()
#set text(size: 10pt)
#show table: set text(size: 9.5pt)
#show table.cell: set text(size: 9.5pt)
== 2. Your character at a glance

Meet *Tarin*. His whole character fits in one sentence:

#align(center, text(font: display-font, size: 13pt)["I am a *Light-Fingered Explorator* who *Always Has an Escape Plan*."])

#table(columns: (22%, 26%, 52%), inset: (x: 5pt, y: 3pt),
  table.header([Part], [Tarin's choice], [What it says]),
  [Descriptor], [Light-Fingered], [His temperament],
  [Playbook], [Explorator], [His role and methods],
  [Focus], [Always Has an Escape Plan], [His distinctive pursuit],
)

=== Pools and Edge

Pools are what Tarin can spend to try harder or to resist harm. *Edge* makes a pool cheaper to use.

#grid(columns: (1fr,) * 4, column-gutter: 3mm,
  ..(("Sōma", 11, 1, [strength, endurance]), ("Mētis", 13, 2, [speed, stealth]), ("Psychē", 9, 0, [wits, notice]), ("Pneuma", 9, 0, [will, presence])).map(((n, v, e, d)) =>
    panel(n)[#align(center)[#text(font: display-font, size: 17pt, weight: 900, number-type: "lining", str(v)) \ Edge #e \ #text(size: 9.5pt, d)]]))

=== Skills

A skill adds to your roll. A skill not listed adds nothing.

#table(columns: (16%, 84%), inset: (x: 5pt, y: 3pt),
  table.header([Rating], [Skills]),
  [+4], [Survival],
  [+3], [Athletics, Notice],
  [+2], [Fight, Investigate, *Stealth*],
  [+1], [Endure, Lore, Persuade, Shoot],
)

- *Specialisation:* Athletics (Climbing). It adds a free die when it directly applies.
- *Knowledge:* River Trade Routes; Customs Paperwork.
- *Effort Level:* 1. He can use Effort once on a roll.
- *Tychē Points:* 3 at the start of each session.

=== Tags

A *tag* is a short truth about your character. When it helps, it gives *Power* on a success. When it causes trouble, the GM can offer you a Tychē Point to accept that trouble. Tags never change the roll.

#table(columns: (44%, 56%), inset: (x: 5pt, y: 3pt),
  table.header([Tag], [Helps Tarin...]),
  [_My Hands Have a Mind of Their Own_], [handle things without drawing notice],
  [_Unattended Means Unclaimed_], [spot something useful to take],
  [_I Bring People Through_], [find and pace a route for others],
  [_The Land Leaves Signs_], [follow trails and read changes],
  [_I Know How I Am Leaving_], [find exits and plan a withdrawal],
  [_I Never Stake Everything_], [keep something in reserve],
)

=== Abilities

- *Tracker.* When he buys Discover while tracking or reading signs, he gets two answers.
- *Exit Strategy.* In each new scene, he may ask one free question about exits or escape routes.

=== What he carries

He carries a *spear and hatchet* (spear: +1 Maneuver tag; hatchet: +1 Attack tag), a tinderbox and a whistle. He has a normal load, and declares other kit as he needs it.

=== Why he acts

#table(columns: (24%, 76%), inset: (x: 5pt, y: 3pt),
  table.header([Prompt], [Tarin]),
  [World Belief], ["Locked gates decide who goes free. I have been shut in, so I will open a way out for those who can't."],
  [Self Belief], ["Nobody should be left without a way out. I will keep a fallback for my companions, even when it costs me."],
  [Other Belief], ["Mira takes on too much alone. She stands up for us, so I will have her way out ready."],
  [Goal], ["Copy the shipping ledger. It is done when I leave with the copy."],
  [Instinct], ["When I enter a room, I find the way out first."],
  [Circle], [River Boatmen],
  [Contact], [Nell, a ferry pilot],
)

#full-rule[Core Rules §3; Generic Descriptors, Playbooks and Focuses.]

]
// ================================================================ unit 3
#pagebreak()
#set text(size: 12.5pt)
#show table: set text(size: 12pt)
#show table.cell: set text(size: 12pt)
== 3. From intention to a roll

Before the dice, the table agrees on six things. Then everyone knows what the roll can do.

#let ask(n, title, question, answer) = ([#text(font: display-font, weight: 900, fill: blood, size: 14pt, str(n))], [*#title* \ #question], [#answer])
#table(columns: (7%, 41%, 52%), inset: 7pt,
  table.header([], [Agree], [For Tarin]),
  ..ask(1, "Goal", [What do you want?], [A copy of the ledger.]),
  ..ask(2, "Approach", [How do you do it?], [He copies it quickly and quietly at the desk, using Stealth.]),
  ..ask(3, "Permission", [Can your character try this?], [Yes. The ledger is open, and he can write.]),
  ..ask(4, "Requirement", [What does the whole goal take?], [Three segments on a clock, _Copy the Ledger_. Fewer segments give a partial copy.]),
  ..ask(5, "Difficulty", [How hard is it?], [Standard 15.]),
  ..ask(6, "Danger", [What could go wrong?], [The clerk returns and spots him.]),
)

A *clock* is a row of boxes that you fill as you make progress.

#align(center)[*Copy the Ledger* #h(8pt) #for i in range(3) { box(width: 1cm, height: 0.55cm, stroke: 1pt + ink); h(3pt) }]

=== Difficulty

The GM picks the target that your total must meet.

#table(columns: (1fr,) * 4, inset: 7pt, align: center,
  table.header([Routine], [Easy], [Standard], [Hard]),
  [9], [12], [*15*], [18],
)

=== Before you roll

Check what applies to the roll:

- *Skill:* Tarin's Stealth is +2.
- *Statuses and Conditions:* none apply here.
- *Tags:* _My Hands Have a Mind of Their Own_ can give 1 Power if he succeeds. It doesn't change the roll.
- *Bonus dice:* he may spend Effort for one. From Mētis it costs 3 − 2 Edge = *1 point*. He chooses not to.
- *Costs:* there are none here. If there were, the GM would say so now.

#panel([Tarin's declaration])[
  "I want a copy of the ledger. I'll copy it quietly at the desk. I need 3 segments for the whole thing. Stealth +2, against Standard 15, and the danger is the clerk coming back."
]

The requirement can't change after the roll. If one action can't do the whole job, the table says so now and agrees what a smaller result achieves.

#sidebar("Next: read the dice")[
  Tarin now rolls two twelve-sided dice. The next unit shows which dice to keep and how to tell what happened.
]

#full-rule[Core Rules §2.1, §2.2, §8.1 and §13.2.]
