# The Synthesis System

The **Synthesis System** A setting-neutral engine of driven characters, tactical commitments and consequential success. 

Every action is one roll:

> **2d12 + Skill + Modifiers vs. Difficulty**

That one roll tells you whether you succeed, how much **Power** you earn and whether doubles twist the result. Around it sit four pools that double as stress (**Sōma, Mētis, Psychē, Pneuma**), tags and Truths, **Tychē Points**, a shared **Weal** pool and the GM's **Woe**, plus scripted conflicts. Characters are built from a sentence: *"I am a [Descriptor] [Playbook] who [Focus]."*

The system draws on Fate, the Cypher System, :Otherscape, Mouse Guard, Torchbearer, Blades in the Dark, Gumshoe, Imperium Maledictum,  Reign, and the 2d20 System. All trademarks belong to their owners.

**Status:** Version 2, playtest draft.

## The Book

The core rulebook is the complete engine and is all you need to play. This repository holds only the core. Settings and adventures are developed separately.

| Book | What it contains | Source | PDF |
|---|---|---|---|
| **The Synthesis System** (core rulebook) | Core Rules, Optional Modules A to I, Adversaries, Generic Descriptors, Playbooks and Focuses, Quick Reference, Glossary, Printable Game Aids | [`.typ`](docs/2d12System/the-2d12-system-v2-core-rulebook.typ) | [PDF](pdf/the-2d12-system-v2-core-rulebook.pdf), [print A4](pdf/the-2d12-system-v2-core-rulebook-print-a4.pdf) |
| **Character sheet** | Generic core sheet (2 pages) | [`.typ`](docs/2d12System/generic-character-sheet.typ) | [PDF](pdf/generic-character-sheet.pdf) |
| **Player quick reference sheets** | Core resolution and conflicts | [`resolution`](docs/2d12System/qr-sheet-core-resolution.typ), [`conflicts`](docs/2d12System/qr-sheet-conflicts.typ) | [Resolution](pdf/qr-sheet-core-resolution.pdf), [Conflicts](pdf/qr-sheet-conflicts.pdf) |

## Repository Layout

```
.
├── README.md
├── CONTRIBUTING.md
├── STYLE-GUIDE.md
├── CHANGELOG.md
├── branch-rulesets/                          GitHub ruleset for main (PRs, conventional commits)
├── docs/
│   ├── 2d12System/                           Core rulebook
│   │   ├── the-2d12-system-v2-core-rulebook.typ   Source of truth
│   │   └── art/                              Core rulebook art
│   ├── design/                               Core design notes, rulings and the rules audit
│   ├── playtest/                             Playtest engine, calibration cards and session template
│   └── Playtest tools.md                     Playtester's primer
├── scripts/                                  Print edition and form-field build scripts
├── web/                                      Core rulebook web edition build (Pandoc)
└── pdf/                                      Built by CI
```

The **Typst files are the source of truth**.

## Reading Order

1. **The Synthesis System, Chapter II, Core Rules.** Start with §2 Core Resolution, §3 Character Creation and §10 Conflict System.
2. **Chapters IV to VI**, the generic Descriptors, Playbooks and Focuses, to build a character.
3. **Chapter III, Optional Modules**, when you want longer campaigns.
4. **A setting book**, if you use one, for a specific world. Setting rules win where they conflict with the core rules.

Cross-references give a chapter name and section: *Core Rules §6.3* means section 6.3 of the Core Rules chapter in *The Synthesis System*. Setting books use the same names when they point back to the core rulebook.

## Building the PDFs

The book is a multi-file [Typst](https://typst.app) document. Compile it from its own folder so the relative art paths resolve:

```sh
cd docs/2d12System
typst compile the-2d12-system-v2-core-rulebook.typ
```

### Print edition of the core rulebook

The print edition is greyscale on white paper, with a wide inside margin for duplex printing and each chapter opening on a right-hand page. It leaves out the dark cover and divider fills and the art placeholders, and uses lightened greyscale art. It is built from the same source as the screen edition:

```sh
scripts/build-print-pdf.sh a4
```

The script needs Typst and ImageMagick. It writes `pdf/the-2d12-system-v2-core-rulebook-print-a4.pdf` (A4 only; pass a second argument to choose another path). To compile by hand, pass `--input print=true`, and point the art at the greyscale copies the script makes in `build/print-art/`. CI builds `pdf/the-2d12-system-v2-core-rulebook-print-a4.pdf` after a merge.

Fonts are free from Google Fonts (OFL). Install them or pass `--font-path`:

| Book | Body | Headings |
|---|---|---|
| The Synthesis System | EB Garamond | Source Sans 3 |

Symbols (★ ◆ ◈ →) use DejaVu Sans. Missing fonts fall back to Libertinus Serif, which changes the layout, so install the real fonts before committing a PDF.

## Web Edition

The core rulebook is also published as web pages at [skroxiousdm.com/rules/core/](https://skroxiousdm.com/rules/core/). When core source changes reach `main`, the *Build core rulebook web edition* workflow converts it with Pandoc and opens a pull request in [SkroxiousDM/SkroxiousDM](https://github.com/SkroxiousDM/SkroxiousDM). Merging that pull request publishes the update. See [`web/README.md`](web/README.md).

## Contributing

Contributions go through pull requests into `main`, using conventional commit messages. See [`CONTRIBUTING.md`](CONTRIBUTING.md) for the workflow and style rules, and [`CHANGELOG.md`](CHANGELOG.md) for the change history.

## License

Copyright © 2026 SkroxiousDM. **All rights reserved.**

The Synthesis System and all text and art in this repository aren't licensed for reuse or redistribution yet. You may read them and use them in your own games at home. For anything else, including publishing, adapting or commercial use, ask first.
