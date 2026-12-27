# Core rulebook web edition

This folder turns the Typst core rulebook into web pages at [syntyche.skroxiousdm.com](https://syntyche.skroxiousdm.com/). The PDF is still the reference layout. The web edition carries the same text and tables in the site's own style.

## How it works

1. `build_html.py` copies `docs/2d12System/` to a temporary folder and swaps in the web versions of `common.typ` and `adversaries-common.typ` from this folder.
2. It reads the chapter order from the `#include` lines in `the-2d12-system-v2-core-rulebook.typ`. An `#art-fill` line after an include belongs to that chapter. If the include is left out of the web edition, the art goes at the bottom of the contents page.
3. Pandoc converts each chapter to HTML, and `rulebook.lua` tidies the output.
4. It writes one page per chapter, a contents page and the art those pages use:

```
build/core-html/
├── index.html                  contents page    -> /
├── core-rules/index.html       one per chapter  -> /core-rules/
└── art/playbooks/generic/      images the pages use
```

The workflow `.github/workflows/build-core-html.yml` runs this on every change to the core source or this folder on `main`. It adds the output to the Jekyll site in `site/`, builds it and publishes it with GitHub Pages. There is no pull request to merge.

`site/` holds what every page shares:

| Path | Holds |
|---|---|
| `site/_config.yml` | Site title, address and default layout |
| `site/_layouts/default.html` | Header, menu and footer |
| `site/assets/css/rpg.css` | Styles, first copied from the SkroxiousDM site. The two copies are separate, so a style change there doesn't appear here |
| `site/assets/fonts/` | Cinzel and EB Garamond with their licences |

## One-time setup: Pages and the domain

1. At the domain registrar, add a CNAME record for `syntyche` that points to `skroxiousdm.github.io`.
2. In this repository, go to Settings > Pages. Set Source to GitHub Actions.
3. On the same page, set Custom domain to `syntyche.skroxiousdm.com`. Turn on Enforce HTTPS when the certificate is ready.

The old addresses under `skroxiousdm.com/rules/core/` forward here. Those forwarding pages are in `SkroxiousDM/SkroxiousDM`. If a chapter's address changes, add the old one to `MOVED` in `build_html.py`.

## Build it yourself

Install [Pandoc 3.7.0.2](https://github.com/jgm/pandoc/releases/tag/3.7.0.2). Other versions may read Typst differently. Then, from the repository root:

```sh
python3 web/build_html.py --out build/core-html
python3 -m unittest discover -s web -p 'test_*.py'
```

## What carries over

| In the Typst source | On the web |
|---|---|
| `chapter(title, blurb, epigraph: …)` | Page title, chapter label (Chapter I…, or Appendix when `numbered: false`) and the blurb above an "In this chapter" list |
| `== Heading` and lower | Headings with anchor links. A labelled heading uses its label (`#core-running-dry-statuses`); others get one from the text, such as `#supplementary-effects` |
| `@label` cross-references | Links that read like the PDF ("§10.6", "§§7.1–7.3"), pointing to the right chapter page |
| Chapter `ref-label` | `@label[Chapter]` in the source reads "Chapter V" and links to that chapter's page |
| Appendix B (Printable Game Aids) and the Author's Note | Left out; they are PDF-only (`PDF_ONLY` in `build_html.py`) |
| Tables | HTML tables, with the first row as the header |
| `sidebar(title)[…]` | Dark box, `rb-sidebar` |
| `statblock(…)` | Bordered card, `rb-statblock` |
| `playbook-art-side(…)` | Art floated beside the playbook quote and stats, `rb-art-side` |
| `focus-art-side(…)` | Art floated beside the Focus heading, quote and tags, `rb-art-side`. Without a file, the words and then an `rb-art-note` |
| `art-fill[brief]` | Dashed note with the art brief, `rb-art-note` |
| Cover, credits page, contents page, divider pages, running heads, ornaments, columns | Left out. The site builds its own contents and navigation |

`build_html.py` writes each `@label` as a plain link, with the heading's typed number, before Pandoc runs. Pandoc's Typst reader drops the `[§§]` and `[]` supplements and nearby spaces on labels from other chapters, so it never sees the `@` form.

## When you change `common.typ`

A helper that exists in `docs/2d12System/common.typ` but not in `web/common.typ` makes the web build fail. When you add or rename a helper, or change its arguments, add a matching version here that keeps the words and drops the print layout. To give it its own style on the site, wrap it in `web-box("name", …)`. That becomes `<div class="rb-name">`; then add the CSS for `.rb-name` in `site/assets/css/rpg.css`.

Pandoc applies a `#set enum(start: N)` rule to later lists as well as its own block. `build_html.py` rewrites `#set enum(numbering: "1.", start: N)` followed by a `+` item as an explicit `N.` item, so keep that form for lists that continue after a table.
