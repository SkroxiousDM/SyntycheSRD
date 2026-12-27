// Shared adversary card renderer; import where cards are evaluated.
#let statblock(name, line, threat, body) = block(breakable: false, width: 100%, inset: (x: 7pt, y: 5pt), stroke: 0.6pt + luma(120), radius: 2pt, above: 5pt, below: 5pt)[
  #grid(columns: (1fr, auto), text(weight: 700, name), text(weight: 700)[Threat #threat])
  #text(size: 9pt, style: "italic", line)
  #v(2pt)
  #set text(size: 9pt)
  #body
]
