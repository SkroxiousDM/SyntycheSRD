# Syntyche

**Syntyche** (SIN-tih-kee) is a setting-neutral engine of driven characters, tactical commitments and consequential success.

Every action is one roll:

> **2d12 + Skill + Modifiers vs. Difficulty**

That one roll tells you whether you succeed, how much **Power** you earn and whether doubles twist the result. Around it sit four pools that double as stress (**Sōma, Mētis, Psychē, Pneuma**), tags and Truths, **Tychē Points**, a shared **Weal** pool and the GM's **Woe**, plus scripted conflicts. Characters are built from a sentence: *"I am a [Descriptor] [Playbook] who [Focus]."*

The system draws on Fate, the Cypher System, :Otherscape, Mouse Guard, Torchbearer, Blades in the Dark, Gumshoe, Imperium Maledictum,  Reign, and the 2d20 System. All trademarks belong to their owners.

**Status:** Playtest draft.

## The Book

The core rulebook is the complete engine and is all you need to play. This repository holds only the core. Settings and adventures are developed separately.

| Book | What it contains | Source | PDF |
|---|---|---|---|
| **Syntyche** (core rulebook) | Core Rules, Running Syntyche, Character Options (Generic Descriptors, Playbooks and Focuses), Optional Modules A to I, References (Glossary, Printable Game Aids) | [`.typ`](docs/2d12System/the-2d12-system-v2-core-rulebook.typ) | [Print A4](pdf/the-2d12-system-v2-core-rulebook-print-a4.pdf) |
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

1. **Syntyche, Chapter II, Core Rules.** Start with §2 Core Resolution, §3 Character Creation and §10 Conflict System.
2. **Chapters IV to VI**, the generic Descriptors, Playbooks and Focuses, to build a character.
3. **Chapter VII, Optional Modules**, when you want longer campaigns.
4. **A setting book**, if you use one, for a specific world. Setting rules win where they conflict with the core rules.

Cross-references give a chapter name and section: *Core Rules §6.3* means section 6.3 of the Core Rules chapter in *Syntyche*. Setting books use the same names when they point back to the core rulebook.

## Building the PDFs

The book is a multi-file [Typst](https://typst.app) document. The published PDF is the A4 print edition, and the print layout is the default. Compile from the repository root:

```sh
typst compile --root . docs/2d12System/the-2d12-system-v2-core-rulebook.typ
```

The source also has a colour layout for reading on screen, which CI does not publish. To build a colour copy, add `--input print=false`:

```sh
typst compile --root . --input print=false docs/2d12System/the-2d12-system-v2-core-rulebook.typ
```

The character sheet and quick reference sheets follow the same setting, so they are greyscale by default.

### Print edition of the core rulebook

The print edition is greyscale on white paper, with a wide inside margin for duplex printing and each chapter opening on a right-hand page. It leaves out the dark cover and divider fills and uses lightened greyscale art. To build it with the greyscale art, as CI does:

```sh
scripts/build-print-pdf.sh a4
```

The script needs Typst and ImageMagick. It writes `pdf/the-2d12-system-v2-core-rulebook-print-a4.pdf` (A4 only; pass a second argument to choose another path). A plain compile gives the same layout with the original art. The script makes greyscale copies of the art in `build/print-art/` and passes `--input grey-art=true` to use them. CI builds `pdf/the-2d12-system-v2-core-rulebook-print-a4.pdf` after a merge.

Fonts are free from Google Fonts (OFL). Install them or pass `--font-path`:

| Book | Body | Headings |
|---|---|---|
| Syntyche | EB Garamond | Cinzel |

Symbols (★ ◆ ◈ →) use DejaVu Sans. Missing fonts fall back to Libertinus Serif, which changes the layout, so install the real fonts before committing a PDF.

## Web Edition

The core rulebook is also published as web pages at [syntyche.skroxiousdm.com](https://syntyche.skroxiousdm.com/). When core source changes reach `main`, the *Build core rulebook web edition* workflow converts it with Pandoc and publishes it with GitHub Pages. See [`web/README.md`](web/README.md).

## Foundry VTT System

A game system for Foundry Virtual Tabletop v14 is in early development, in its own repository: [SyntycheFoundry](https://github.com/SkroxiousDM/SyntycheFoundry). Its README covers what works so far and how to install it. The [changelog](CHANGELOG.md) here lists what versions 0.1.0 to 0.9.0 added.

## Contributing

Contributions go through pull requests into `main`, using conventional commit messages. See [`CONTRIBUTING.md`](CONTRIBUTING.md) for the workflow and style rules, and [`CHANGELOG.md`](CHANGELOG.md) for the change history.

## License

Copyright © 2026 SkroxiousDM.

The **Syntyche SRD** is licensed under the [Creative Commons Attribution 4.0 International License](https://creativecommons.org/licenses/by/4.0/) (CC BY 4.0). You may share and adapt it, including commercially, as long as you give credit, link to the licence and say what you changed. The full legal text is in [`LICENSE`](LICENSE).

**The SRD is** the core rulebook (text and art), the character sheet, the quick reference sheets and the blank adversary cards: everything in `docs/2d12System/`, including `docs/2d12System/art/`, and the same material in `pdf/` and the web edition.

Many of the illustrations are AI-generated. The licence covers whatever rights SkroxiousDM holds in them, which may be limited in some countries.

**The Foundry system** in [SyntycheFoundry](https://github.com/SkroxiousDM/SyntycheFoundry) has two licences. Its code is under the GNU General Public License, version 3 or later, with an added permission for Foundry and separate modules. The rules text in its compendiums is part of the SRD, under CC BY 4.0. The exact terms are in its [`NOTICE.md`](https://github.com/SkroxiousDM/SyntycheFoundry/blob/main/NOTICE.md).

**These licences don't cover:**

- the design notes and playtest material in `docs/design/` and `docs/playtest/`
- the build scripts in `scripts/` and `web/`, and the playtest engine code
- other creators' work, names and trademarks, including the sources credited in the rulebook

Those parts stay all rights reserved, or belong to their own creators.

To give credit, use this line:

> This work includes material from the Syntyche SRD by SkroxiousDM, available at https://github.com/SkroxiousDM/SyntycheSRD and licensed under CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/).

If you changed the material, say so.
