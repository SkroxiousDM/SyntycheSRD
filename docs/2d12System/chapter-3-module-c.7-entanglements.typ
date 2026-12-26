#import "common.typ": *
// Included by chapter-3-module-c-truth-driven-sandbox.typ inside its columns block after C.6.
// C.5 supplies the basic faction-turn procedure; Module E replaces it when enabled.

=== C.7 Session Zero: Shared Ties <mod-session-zero-shared-ties>
Use this at the start of a campaign, after players have picked a Descriptor, Playbook and Focus but before Beliefs, Goals and tags are final. It takes about 60 to 90 minutes for four players. The result is a #strong[ties map] and your first Campaign Truths.

#strong[Entries.] Write each PC's name on the map and circle it. Everything else is an #strong[entry]: write its name with its letter, then draw a #strong[line] to a PC and say in a few words what the tie is.
- #strong[Person] (P): a named NPC, such as a mentor, a rival, a debtor or a friend.
- #strong[Group] (G): a group that could become a faction (C.5, Module E).
- #strong[Object] (O): a thing people want, guard or fear.
- #strong[Place] (O): somewhere the PCs will return to. It shares a letter with Object.
- #strong[Trouble] (T): something that went wrong, is going wrong or soon will.

#strong[Steps.] Take the steps in order. In each one, go around the table until every player has added what the table lists, with a line to their own PC. A player's next entry must have a different letter from their last one. Each step also gives each PC something for their sheet:

#figure(table(columns: (22%, 44%, 34%),
  table.header([Step], [Each player adds], [Output for the PC]),
  [#strong[0 Companions]], [The Focus link and one line to another PC.], [The ally and rival prompts.],
  [#strong[1 Roots]], [Two entries.], [A #strong[Belief] drawn from one of them.],
  [#strong[2 Making a Name]], [One entry.], [One #strong[tag].],
  [#strong[3 Crossed Paths]], [One entry, plus one extra: join two entries that aren't PCs, replace one of your own lines, or give another PC a new entry.], [An #strong[Instinct] or a named ally.],
  [#strong[4 Point of No Return]], [Two entries.], [A #strong[tag] that can get you into trouble, and your first #strong[Goal].],
))

#strong[Using the map.]
- #strong[Split loyalties.] Wherever two PCs have conflicting lines to the same entry, mark it. Those are the first compels and the first scenes.
- #strong[First strain.] The GM picks one line to threaten in the first session.
- #strong[New PCs.] A PC who joins later takes the same steps on the existing map.

#strong[Campaign Truths.] Finish by writing #strong[3 to 5 Campaign Truths] (Core Rules @core-truths) from the map. Each Trouble is a candidate, and each Group that most PCs touch gives one. Mark Groups that conflict with each other as #strong[faction candidates] for C.8.

#strong[Lines into factions.] A line between a PC and a Group suggests a Module E record. Keep the faction's policy separate from personal ties:
- #emph[Sworn member of], #emph[commissioned by]: a membership or office Truth (E.4), with its permissions, duties and limits. A line alone doesn't grant command.
- #emph[Patron of], #emph[funded by]: a patronage record (E.4): what's supplied, what's expected and when it ends.
- #emph[Owes], #emph[is owed by]: a favour (E.7) with agreed service, limits and terms, not an unlimited debt.
- #emph[Feuds with], #emph[hunted by]: adverse starting Standing, if it reflects the faction's policy toward the party (E.3). #emph[Fears] alone doesn't change Standing.
- #emph[Betrayed], #emph[estranged from]: a personal exception for that PC (E.4). It replaces the normal relationship Condition instead of stacking with it.
Objects and Places tied to a Group become faction assets (E.2) only if the faction actually owns, controls or can reach them. Interest alone isn't possession.

#strong[Relationships aren't free bonuses.] Record relevant Truths normally. An ally or faction tie doesn't by itself grant Help, Backing, an extra turn, its own Disposition or Superiority; apply those rules when the resource actually contributes (Core Rules @core-setup[§]--@core-superiority[], @core-shared-disposition-participation; Module E.6).

=== C.8 Building Factions <mod-building-factions>
If Module E is in use, use E.1A instead. Otherwise, build the starting factions for C.5 like this:

1. #strong[Place.] Name the location. Record it as the first Region Truth (C.1).
2. #strong[Gather.] List every Group on the map that has a line to a PC. A local branch or splinter of one counts too. Beside each, write its local aim and its likeliest opponent.
3. #strong[Cluster.] Keep about #strong[four] factions whose aims collide. You can add one with no line to a PC, such as the town watch or a landowner.
4. #strong[Sheet.] For each faction write:
- #strong[Has]: its best-known asset and a quieter one, each written as an #strong[asset tag] (#emph[toll-barge fleet], #emph[the magistrate's ear]). Together they set its #strong[rating]: +1 limited, +2 established, +3 strong, +4 exceptional. On a World Turn each relevant asset tag supplies +1 Power (C.5).
- #strong[Wants]: its current project, with a clock sized by the change it makes (12 for a Site Truth, 16 for a Region Truth; C.6) and the #strong[result Truth] it creates or changes when the clock fills.
- #strong[Link]: how it connects to the PCs.
- #strong[Relations]: allied or hostile toward each other faction. Where it matters, write the relation as a Truth (Core Rules @core-truths).
5. #strong[Incident.] One faction has already made a hostile or dishonest move, and the others feel the effects. Treat it as a project that has already filled: record its result Truth. The PCs may see it but can't prevent it.
6. #strong[Reaction.] Give each other faction a response as a linked clock (Core Rules @core-progress-clocks), opened by the incident.
7. #strong[Future.] Write the result Truth each clock creates if the PCs do nothing. Make at least one visible to the players, and bad enough that they want to act.
8. #strong[Involvement.] Give each PC a reason to step in. When a faction asks for help, it tells its own side and leaves out what it doesn't know.

#strong[The incident is history.] It happened before play starts; it can't later cancel a PC's action, skip a conflict or complete a project. Once play begins, use C.5 or Module E. Campaign Truths still need a major arc.

// ART: A web of string and pinned notes linking faces and places on a wall.
#art-fill(min: 6cm, file: "52-module_c-entanglements.jpg")[A web of string and pinned notes linking faces and places on a wall.]
