# Foundry extractor review notes

`tools/extract.py` in [SyntycheFoundry](https://github.com/SkroxiousDM/SyntycheFoundry) reads the generic Descriptors, Playbooks and Focuses, and the eight ready-made adversaries, from the latest `docs/2d12System/` in this repository and writes JSON for the Syntyche system for Foundry VTT v14. The Typst source stays authoritative. To change the JSON, change the Typst and run the script again.

## Settled

- System id `syntyche-2d12`, in its own repository. Version 1 is core rules only; Optional Modules become separate Foundry modules.
- The book's wording is kept exactly.
- `// PLAYTEST:` comments are kept with the ability that follows them, in `gmNotes`, for the GM only.
- Focus 19, Lives Off the Land, requires Module B, so it stays out of the core pack and ships with the Module B add-on. The script writes it to `focuses-module-b.json`.
- An ability that names an Optional Module stays in the core pack, worded as in the book, with a label such as "Mentions Module B". All 22 still work without the module.
- References are section numbers that link to the web edition. `references.json` holds the numbers and links.
- Starting Edge is written out as a list of every allowed combination, and the player picks one.
- An adversary's Special that has no text on its card gets the Effect from its Kind's menu, word for word. `adversary-rules.json` holds the Rank and Role tables, so the tests can check the sheet's numbers and Role text against the book.
- `tools/build-packs.js` turns the JSON into Foundry compendiums. They go into the zip, not onto GitHub.

## How the script treats the source

- Bold and italics become HTML. Straight quotation marks stay straight.
- Soft hyphens, which only control line breaks in print, are removed. They were in Cartographer, Discoverer and Regeneration, and would break search in Foundry.
- `@label` references become `{{ref:label}}` tokens. The report lists the section each one points to.
- Text the script doesn't recognise is reported as a problem, and the script exits with status 1.
- Furcifer's shared rules, the Adept's Domain feature and the notes on Focuses 19, 23 and 24 have their own fields.
- An adversary card's lines are read by their labels. A missing, extra or misspelled label is a problem. Names in capitals become title case.

## Not extracted

Starting equipment, BIG examples and relationships. One PLAYTEST comment sits in Furcifer's equipment table and is listed in the report.
