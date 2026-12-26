#import "common.typ": *

== 12. Advancement <core-advancement>
#columns(2, gutter: 6mm)[
// PLAYTEST: milestone definition
A #strong[milestone] is the end of a story arc or the completion of a major Goal; the GM calls it, usually at the end of a session. A #strong[major milestone] is the end of a full campaign arc. (Playtest Value)

=== 12.1 Earning XP (end of session) <core-earning-xp>
1 XP per "yes" unless noted:

- Did you hit your #strong[playbook XP trigger]? (1, or 2 in a scene with lethal stakes or a listed Danger, @core-dangers-conflicts)
- Did you #strong[accomplish your Goal]? (1, or 2 in a scene with lethal stakes or a listed Danger)
- Did one or more of your #strong[World, Other, or Self Beliefs] drive a meaningful decision?
- Did your #strong[Instinct] get you into trouble or save the day?
- Did you face consequences from a #strong[compelled tag, Scar, Belief or Instinct]?

The Belief question awards at most #strong[1 XP per session], not 1 XP per Belief. Upholding, questioning, or acting against a Belief can qualify when it drives a meaningful decision; merely reciting or rewriting it does not.

The compel question also awards at most #strong[1 XP per session], no matter how many compels you faced. A compelled Belief or Instinct can also earn XP from its own question.

#strong[MVP vote:] the table votes on one standout moment each session; that player gets +1 Tychē Point at the next session (above Refresh, within the cap).

=== 12.2 Spending XP (6 XP = 1 Advance) <core-spending-xp>
An #strong[Advance] is one permanent improvement. After you earn XP at the end of a session:

+ Spend 6 XP to take 1 Advance, or save your XP. There's no limit on how much you can save.
+ Choose one option from the table that you qualify for, and pay any extra cost.
+ Add 1 to your count of Advances taken.

If you still have 6 XP, you can take another.

#strong[When an option opens.] "3rd" means that your 3rd Advance, or any later one, can buy it. Count Advances you have taken, not XP you have saved. Reaching the number doesn't give you the option; you still spend the Advance on it.
]

#figure(table(columns: (20%, 54%, 10%, 16%),
  table.header([Option], [What you gain], [Opens at], [Extra cost]),
  [#strong[Skill]], [+1 to a skill you have, or a new skill at +1. Follow the pyramid rule (@core-skill-pyramid).], [Any], [---],
  [#strong[Specialisation]], [A new Specialisation in a rated skill (@core-skill-pyramid).], [Any], [---],
  [#strong[Pool]], [+3 to one pool's maximum.], [Any], [---],
  [#strong[Edge]], [+1 Edge in one pool, to a maximum of 3.], [Any], [---],
  [#strong[Identity tag]], [A new tag, or a rewrite that broadens a tag's useful scope.], [Any], [---],
  [#strong[Scar]], [Remove one Scar. It no longer counts toward your fourth (@core-tier-6-scars). Any permanent harm stays (@core-permanent-harm).], [Any], [---],
  [#strong[Quick Recovery]], [Recover 1 more point on every recovery roll. The fourth rest's full recovery doesn't change (@core-rest-recovery). Once only.], [Any], [---],
  [#strong[Refresh]], [Buy back 1 Refresh you spent on an ability, to a maximum Refresh of 3.], [Any], [---],
  [#strong[Playbook ability]], [A special ability from your playbook.], [Any], [★: 1 Refresh],
  [#strong[Focus ability, Tier 2]], [One of the tier's two options (Generic Focuses @foc-what-focus-gives-you).], [3rd], [★: 1 Refresh],
  [#strong[Focus ability, Tier 3]], [One of the tier's two options.], [6th], [★: 1 Refresh],
  [#strong[Effort Level 2]], [Raise your Effort Level from 1 to 2 (@core-bonus-dice-effort).], [3rd], [---],
  [#strong[Effort Level 3]], [Raise your Effort Level from 2 to 3.], [9th], [---],
  [#strong[Veteran ability]], [An ability from another playbook (Generic Playbooks @pb-ability-notation).], [6th], [1 Refresh (★: 2)],
  [#strong[Capstone]], [Your playbook's ◆ ability. You need at least 4 abilities from that playbook. One per character.], [12th], [---],
))

#columns(2, gutter: 6mm)[
#strong[New skills.] A new skill always starts at +1. New characters have one skill at +4, two at +3, three at +2 and four at +1, so your first skill Advance must add a new skill: raising any other would break the pyramid.

#strong[Focus choices.] You can take a tier's other option later as another Advance.

#strong[Refresh.] Refresh is never above 3, and a purchase can't take it below 1 (@core-refresh). You can buy back Refresh spent on ★ abilities, veteran abilities and the extra abilities you bought at creation. You can't buy back the Refresh an attuned artifact holds; it returns when the attunement ends.

#sidebar("Tarin takes an Advance")[
  Tarin has 3 XP saved. At the end of the session the table asks the five questions:

  - Playbook trigger? No.
  - Goal? Yes: he left with the copy of the ledger, and nothing lethal was at stake. 1 XP.
  - A Belief? Yes: he opened a way out for a friend. 1 XP.
  - His Instinct? Yes: he found the way out first, and it saved the day. 1 XP.
  - A compel? Yes, on a tag: he pocketed the seal ring, and it caught up with him. 1 XP.

  He now has 7 XP. He spends 6 on his 1st Advance and saves 1. He wants Lore +2, but that would leave four skills at +2 and only three at +1. He adds #emph[Craft +1] instead. With five skills at +1, his next Advance can raise Lore.
]

#colbreak(weak: true)
=== 12.3 Reviewing Beliefs and Instincts <core-reviewing-beliefs-instincts>
Review the relevance of your Beliefs at session end. Ask:

#quote(block: true)[Which conviction did events reinforce, complicate, or overturn?]

Use the answer to review your World, Other and Self Beliefs. A conviction may stay firm, grow more complicated or stop fitting the character; you don't have to change a Belief because you questioned or acted against it. The question is a reflection prompt, not a reward: answering it earns nothing by itself (@core-earning-xp).

Ordinary revisions happen at milestones. Reaffirm, revise, or replace your Beliefs to reflect development in play.

- #strong[Reaffirm:] keep a conviction and commitment that still matter.
- #strong[Revise:] update a fulfilled or obsolete action clause while keeping the underlying conviction.
- #strong[Replace:] write a new Belief when experience changes your outlook or the former commitment no longer belongs in the campaign.
- #strong[Relationships:] review an Other Belief when the relationship meaningfully changes; agree on shared premises with the other player as in @core-beliefs-goals-instincts.

Acting against a Belief has no automatic penalty and doesn't force a rewrite; the player decides whether it leads to reaffirmation or change. Don't rewrite a Belief mid-decision to claim a reward. Rewriting alone earns neither XP nor Tychē.

Keep one World, one Other and one Self Belief. Rewrite a Goal when it's accomplished or no longer fits (@core-beliefs-goals-instincts). Instincts can change at milestones.

=== 12.4 Rewriting Identity Tags <core-rewriting-identity-tags>
At a milestone, you may rewrite an identity tag without spending an Advance when established events have changed the character. The replacement must have comparable opportunities to help and cause trouble; it cannot broaden the tag's useful scope or remove a meaningful limitation without an Advance. This does not add a tag or remove a Scar.
#colbreak(weak: true)
// ART: A traveller at a crossroads, setting down an old mask and walking on.
#art-fill(min: 6cm, file: "64-core_rules-rewriting_identity_tags.jpg", height: 7.8cm)[A traveller at a crossroads, setting down an old mask and walking on.]
]
