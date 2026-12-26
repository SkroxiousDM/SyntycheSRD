// =====================================================================
//  SYNTYCHE
//  Core Rulebook · Setting-Neutral Rules
//  Compiled for SkroxiousDM · #book-date
//
//  multi-file Typst source. Compile with:
//      typst compile the-2d12-system-v2-core-rulebook.typ
//
//  Fonts (free, Google Fonts / OFL). Install them, or pass --font-path:
//      EB Garamond   — body text
//      Cinzel        — headings and display type
//  If they are missing, Typst falls back to Libertinus Serif. Symbols
//  (★ ◆ ◈ →) fall back to DejaVu Sans.
//
//  The setting-neutral engine. Settings (such as Testament of Dust)
//  are published as separate books that require this one. Playtest draft.
// =====================================================================

#import "common.typ": *

#set document(
  title: book-title + " — " + book-kind,
  author: book-author,
  date: book-date,
  keywords: ("2d12", "tabletop RPG", "rulebook", "core rules", "setting-neutral"),
)
#show: apply-style

// =====================================================================
//  COVER
// =====================================================================
#page(fill: dark-bg, header: none, footer: none, margin: 0cm)[
  #set text(fill: on-dark)
  #if not print-mode {
    place(top + left, rect(width: 100%, height: 100%, fill: gradient.linear(ink, ash, angle: 90deg)))
    place(bottom + left, rect(width: 100%, height: 1.6cm, fill: blood))
  }
  #place(top + center, dy: 1.6cm, text(font: display-font, size: 9pt, fill: brass, tracking: 0.5em, weight: 700, upper(book-tagline)))
  #place(top + center, dy: 4.2cm, grid(columns: 2, column-gutter: 0.9cm,
    d12-face(r: 3cm, fill: blood, num: "12"), d12-face(r: 3cm, fill: azure, num: "12")))
  #place(top + center, dy: 13.6cm, block(width: 92%, {
    set align(center)
    text(font: display-font, size: 46pt, weight: 900, fill: on-dark, tracking: 0.02em, book-title)
    v(-10pt)
    text(size: 12pt, style: "italic", fill: on-dark.darken(10%), book-say)
    v(12pt)
    ornament-rule(width: 70%)
    v(10pt)
    text(font: display-font, size: 14pt, weight: 700, fill: on-dark, tracking: 0.06em, book-descriptor)
    v(8pt)
    text(font: display-font, size: 13pt, fill: on-dark.darken(8%), tracking: 0.3em, upper(book-kind))
    v(16pt)
    text(size: 11pt, style: "italic", fill: on-dark.darken(10%), book-motto)
  }))
  #place(bottom + center, dy: -2.6cm, {
    set align(center)
    text(font: display-font, size: 11pt, fill: on-dark, tracking: 0.2em, weight: 700, upper(book-author))
    linebreak()
    
  })
]

// Print edition: blank inside-front-cover page, so the credits open on a right-hand page
#if print-mode { page(header: none, footer: none)[] }

// =====================================================================
//  CREDITS / COLOPHON
// =====================================================================
#page(header: none, footer: none)[
  #v(1fr)
  #align(center, block(width: 78%, {
    set par(justify: false)
    text(font: display-font, size: 20pt, fill: blood, weight: 700, book-title)
    v(2pt)
    text(size: 9.5pt, style: "italic", fill: ash)[#book-say · #book-descriptor]
    v(2pt)
    text(font: display-font, size: 11pt, fill: ash, tracking: 0.08em, book-kind)
    v(10pt)
    ornament-rule(width: 60%)
    v(12pt)
    text(size: 10.5pt)[
      Design, writing and development: *#book-author* \
      Core compilation dated *#book-date.display()*
    ]
    v(14pt)
    text(size: 9.5pt, fill: ash)[
      © 2026 SkroxiousDM. The text and art of this book are licensed under the #link("https://creativecommons.org/licenses/by/4.0/")[Creative Commons Attribution 4.0 International License] (creativecommons.org/licenses/by/4.0). Other creators’ work is not covered by that licence.
    ]
    v(14pt)
    text(size: 9pt, fill: dust, style: "italic")[
      Syntyche is a setting-neutral tabletop roleplaying engine. Settings are published as separate books.

Acknowledgements & Inspirations

Syntyche owes a heartfelt thank-you to the creators of Blades in the Dark, :Otherscape, Cypher System, Fate, Mouse Guard, Torchbearer, Gumshoe, 2d20, Reign, Imperium Maledictum, Shadowrun: Anarchy 2.0, Entanglements by Ewen Cluney, and Situations for Tabletop Roleplaying by Levi Kornelsen.

In different ways, these games helped shape the questions behind this one: What makes a risk worth taking? What should success cost? How do a character’s beliefs and obligations become part of play? And what keeps people moving when the world is larger, stranger, and less forgiving than they are?

Thank you for the examples, the challenges, and the moments that made me stop and reconsider a rule—or an entire approach. Sometimes the inspiration was a particular idea. Sometimes it was the feeling a game could create at the table. Sometimes it was simply the encouragement to believe that another way of doing things was possible.

Syntyche is my own answer to some of those questions, but I did not arrive at them alone. This acknowledgement is a small expression of gratitude for the work that helped me get here.
    ]
    v(14pt)
    text(size: 8.5pt, fill: dust)[Playtest draft — not yet playtested. Set in EB Garamond and Cinzel. Polymath dice font by Jesse Ross.]
  }))
  #v(1fr)
]

// =====================================================================
//  TABLE OF CONTENTS
// =====================================================================
#page(header: none, footer: none)[
  #v(0.4cm)
  #align(center, text(font: display-font, size: 24pt, fill: blood, weight: 700, tracking: 0.06em)[Contents])
  #v(-2pt)
  #align(center, ornament-rule(width: 45%))
  #v(10pt)
  #set par(justify: false)
  // A chapter's group is the <toc-group> marker on its divider page. The group
  // name prints above its first chapter, and grouped chapters are indented.
  #let group-of(el) = {
    let found = query(<toc-group>).filter(m => m.location().page() == el.location().page())
    if found.len() > 0 { found.first().value }
  }
  #show outline.entry.where(level: 1): it => {
    let group = group-of(it.element)
    let earlier = query(heading.where(level: 1, outlined: true).before(it.element.location()))
      .filter(h => h.location() != it.element.location())
    let opens = group != none and (earlier.len() == 0 or group-of(earlier.last()) != group)
    v(9pt, weak: true)
    if opens {
      block(above: 11pt, below: 5pt, sticky: true,
        text(font: display-font, size: 8pt, fill: ash, weight: 700, tracking: 0.2em, upper(group)))
    }
    block(above: 9pt, below: 4pt, inset: (left: if group != none { 0.7em } else { 0pt }),
      link(it.element.location(), grid(columns: (auto, 1fr, auto), column-gutter: 5pt, align: bottom,
        text(font: display-font, size: 9.8pt, fill: blood, weight: 700)[#if it.element.numbering != none [#numbering("I", ..counter(heading).at(it.element.location()).slice(0, 1)) · ] else [Appendix · ]#it.element.body],
        box(width: 100%, repeat(text(fill: brass, size: 7pt)[ · ])),
        text(font: display-font, size: 9.8pt, fill: blood, weight: 700, it.page()))))
  }
  #show outline.entry.where(level: 2): it => block(above: 3.2pt, below: 3.2pt, link(it.element.location(),
    grid(columns: (0.7em, auto, 1fr, auto), column-gutter: 3pt, align: bottom, [],
      text(size: 9pt, it.element.body),
      box(width: 100%, repeat(text(fill: brass.lighten(30%), size: 6pt)[ . ])),
      text(size: 9pt, number-type: "lining", it.page()))))
  #show outline.entry.where(level: 3): it => block(above: 2.2pt, below: 2.2pt, link(it.element.location(),
    grid(columns: (1.6em, auto, 1fr, auto), column-gutter: 3pt, align: bottom, [],
      text(size: 7.9pt, fill: ash, it.element.body),
      box(width: 100%, repeat(text(fill: brass.lighten(45%), size: 5.5pt)[ . ])),
      text(size: 7.9pt, fill: ash, number-type: "lining", it.page()))))
  #columns(2, gutter: 0.9cm, outline(title: none, depth: 3, indent: 0pt))
]

// =====================================================================
//  CHAPTER I — INTRODUCTION
// =====================================================================
#include "chapter-1-introduction.typ"
// =====================================================================
//  CHAPTER — CORE RULES
// =====================================================================
#include "chapter-2-core-rules.typ"

// =====================================================================
//  CHAPTER — ADVERSARIES (GM)
// =====================================================================
#include "chapter-adversaries.typ"

// ART: fills the end of the previous chapter when 4.5 cm or more is free
#art-fill(file: "28-adversaries-closing_fill.jpg")[A hulking adversary silhouetted in a ruined doorway while the party braces below, weapons drawn.]

// =====================================================================
//  CHAPTER — GENERIC DESCRIPTORS
// =====================================================================
#include "chapter-4-descriptors.typ"

// =====================================================================
//  CHAPTER — GENERIC PLAYBOOKS
// =====================================================================
#include "chapter-5-playbooks.typ"
// ART: fills the end of the previous chapter when 4 cm or more is free (the screen edition has just under 4.5 cm)
#art-fill(min: 4cm, file: "30-generic_playbooks-closing_fill.jpg")[The six playbooks around a campfire at night, sharing one map.]

// =====================================================================
//  CHAPTER — GENERIC FOCUSES
// =====================================================================
#include "chapter-6-focuses.typ"
  
// ART: fills the end of the previous chapter when 4.5 cm or more is free
#art-fill(file: "31-generic_focuses-closing_fill.jpg")[Hands at work: a lockpick in a keyhole, a quill over a ledger, a rifle sight, chalk tracing a ward.]

// =====================================================================
//  CHAPTER — OPTIONAL MODULES
// =====================================================================
#include "chapter-3-optional-modules.typ"

// ART: fills the end of the previous chapter when 4.5 cm or more is free
#art-fill(file: "27-optional_modules-closing_fill.jpg")[A traveller's field kit spread across a map table: a half-filled clock dial, a faction seal, a bundle of letters and a lantern.]

// =====================================================================
//  APPENDIX — QUICK REFERENCE
// =====================================================================
#include "chapter-7-appendix-a-quick-reference.typ"

// =====================================================================
//  APPENDIX B — GLOSSARY
// =====================================================================
#include "chapter-8-appendix-b-glossary.typ"

// =====================================================================
//  APPENDIX C — BLANK ADVERSARY CARDS
// =====================================================================
#include "chapter-9-appendix-c-printable-game-aids.typ"

#include "authors-note.typ"

// ART: closing vignette above the end mark
#art-fill(file: "32-core_rulebook-closing_vignette.jpg")[Two twelve-sided dice coming to rest on a worn wooden table.]
#v(1.2em)
#align(center, ornament-rule(width: 40%))
#v(6pt)
#align(center, text(font: display-font, size: 9pt, fill: dust, tracking: 0.2em)[END OF THE CORE RULEBOOK · #book-date.display()]) <book-end>

// Print edition: pad with blank pages so the page count is a multiple of 4 (booklet signatures)
#if print-mode {
  context {
    let pad = calc.rem(4 - calc.rem(query(<book-end>).first().location().page(), 4), 4)
    for _ in range(pad) { page(header: none, footer: none)[] }
  }
}








