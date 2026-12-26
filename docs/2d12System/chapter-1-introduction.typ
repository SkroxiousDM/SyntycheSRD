#import "common.typ": *
//
//  CHAPTER I — INTRODUCTION
// =====================================================================
#counter(page).update(1)
#chapter("Introduction",
  [Syntyche (SIN-tih-kee) is a setting-neutral engine for tabletop roleplaying. This chapter shows how play works and where to read next, then explains what this book contains and how its rules are named.],
  epigraph: [Roll 2d12 + Skill + Modifiers vs. Difficulty.])

#columns(2, gutter: 5mm)[
== Start Here

One person is the *Game Master* (GM). Everyone else plays a *player character* (PC). The GM describes the world and plays everyone else in it. You say what your character does, and the group finds out what happens.

=== What You Need

- A character sheet for each PC.
- Twelve-sided dice (d12s): at least four for each player, one of them a different colour to be the Complication die. Risky rolls, which are optional, add one more in another colour.
- A way to track Weal, Woe and Tychē Points, such as tokens.

#colbreak()
=== Where to Read Next

#figure(table(columns: (32%, 68%),
  table.header([If you are], [Read]),
  [*A new player*], [Learn to Play, below, then Core Rules @core-character-creation to make a character],
  [*Joining tonight*], [Learn to Play units 1–5 and 8, with Tarin (unit 2) or a character your GM supplies; units 6, 7 and 9 as they come up],
  [*A new GM*], [Learn to Play, then Core Rules @core-core-resolution, @core-tyche-points, @core-truths and @core-weal-woe, then @core-conflict-system and Running Syntyche],
  [*Building a character*], [Core Rules @core-character-creation, then Generic Descriptors, Playbooks and Focuses],
  [*Looking up a rule*], [Quick Reference and Glossary],
  [*Planning a campaign*], [Optional Modules, only those you will use],
))

]
#include "chapter-1-primer.typ"
#pagebreak(weak: true)
#columns(2, gutter: 5mm)[
== About This Book

This core rulebook holds the complete, setting-neutral rules of Syntyche: the engine, nine optional modules, and generic Descriptors, Playbooks and Focuses that work in any genre.

#figure(table(columns: (10%, 20%, 70%),
  table.header([Ch.], [Chapter], [Contents]),
  [I], [Introduction], [How play works, reading routes, a primer, notation, terminology, settings],
  [II], [Core Rules], [The 2d12 roll, character creation, Tychē Points, Effects, Resistance and recovery, clocks, Truths, Weal and Woe, the conflict system, playbooks, advancement],
  [III], [Running Syntyche], [GM rules for adversaries and opposition],
  table.cell(colspan: 3)[*Character Options* · Chapters IV–VI],
  [IV], [Generic Descriptors], [Descriptor rules and 24 setting-neutral Descriptors, six per pool],
  [V], [Generic Playbooks], [Playbook and equipment rules; Bellator, Furcifer, Savant, Interlocutor, Explorator, Adept],
  [VI], [Generic Focuses], [Focus rules and 24 setting-neutral Focuses],
  [VII], [Optional Modules], [Module A Boons & Artifacts · Module B The Grind & Travel · Module C Truth-Driven Sandbox · Module D Downtime · Module E Factions · Module F Inquiry & Revelation · Module G Spellcraft · Module H True Names · Module I The Oracle],
  table.cell(colspan: 3)[*References* · Appendices],
  [App.], [Quick Reference], [The roll, Difficulty, outcomes, bonus dice, recovery and the four currencies at a glance],
  [App.], [Glossary], [Game terms in alphabetical order],
  [App.], [Printable Game Aids], [Character sheet, player quick reference sheets and blank adversary cards],
))

When a rule here mentions another chapter, it uses that chapter's name and section number. For example, *Core Rules §4.1* means Chapter II, section 4.1. A bare reference such as *§6* points to a section in the same chapter. Setting books use the same chapter names when they refer back to this book.
== Notation

- *★ Major.* An ability that costs *1 extra Refresh* whenever you take it (Core Rules @core-starting-resources, Generic Playbooks @pb-ability-notation).
- *◆ Capstone.* A playbook's final ability, unlocked by advancement. Take it as an Advance; it costs no Refresh (Core Rules @core-spending-xp).
- *◈ Weird.* A Focus that assumes the supernatural, strange technology or other weird elements. Each setting decides which ◈ Focuses it allows and how its world reacts to them.
- *Tags* are written in _italics_, such as _scarred knuckles_. *Personal statuses* use a space and a signed value: _inspired +2_ reads "inspired plus two"; _wounded −2_ reads "wounded minus two". Use a true minus sign (−), not a hyphen. The sign stays attached to the number. This notation doesn't override a status's specific rules. *Situational Conditions* add an unsigned rating, such as _smoke cover 2_. *Truths* carry no number.
- *Difficulty* is written by name and target, such as *Standard 15* or *Hard 18*.

#sidebar("Settings")[
  Syntyche has no setting of its own. A setting book adds Campaign Truths, a skill list, its own Descriptors, Playbooks and Focuses, and special rules for its creatures and dangers. Where a setting rule and a general rule conflict, the setting rule wins.
]

== Terminology 

#figure(table(columns: (22%, 78%),
  table.header([House name], [What it is]),
  [*Woe*], [The GM's pool: complications and escalation],
  [*Weal*], [The party's shared pool of surplus Power ],
  [*Tychē* / *Tychē Points*], [Each PC's narrative currency: invoke tags, accept compels; set by Refresh],
  [*Sōma*], [Pool: strength, endurance, toughness, vitality. Resists wounds, poison, exhaustion, cold],
  [*Mētis*], [Pool: speed, precision, stealth, reflexes. Resists traps, falls, being caught or grabbed],
  [*Psychē*], [Pool: mind, intellect, perception, memory, cunning. Resists confusion, illusion, deception, madness from knowledge],
  [*Pneuma*], [Pool: spirit, will, presence, faith, the supernatural. Resists fear, despair, possession, corruption, social pressure],
))

#figure(table(columns: (22%, 78%),
  table.header([House name], [Generic core playbook]),
  [*Bellator*], [Front-line muscle; anchor Fight or Brawl],
  [*Furcifer*], [Infiltrator, scout, thief; anchor Stealth],
  [*Savant*], [Scholar, detective, scientist; anchor Lore or Investigate],
  [*Interlocutor*], [Diplomat, con artist, leader; anchor Persuade],
  [*Explorator*], [Ranger, pilot, explorer; anchor Survival],
  [*Adept*], [Mage, psychic, hacker; anchor Arcana or Tech],
))

- *Pool shorthand.* Playbook stat blocks list base pools as *Sōm / Mēt / Psy / Pne* (Sōma / Mētis / Psychē / Pneuma).
- *Scars* take the name of the pool most tied to the condition that caused them: a *Pneuma Scar*, a *Psychē Scar* (Core Rules @core-tier-6-scars).
]