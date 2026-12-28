// The setup steps in the conflict window, and the leader's Disposition roll. The layout is in templates/conflict-setup.hbs.
import { AMBUSH, DISPOSITION_SKILLS, SUPERIORITY, hasTrickster, startingDisposition, valueOf } from "./conflict-rules.mjs";
import { getConflict, readSheets, requestChange } from "./conflict-store.mjs";
import { SKILLS } from "./data-models.mjs";
import { postCard } from "./roll.mjs";
import { say, signed } from "./words.mjs";

const { renderTemplate } = foundry.applications.handlebars;

/** The skills to offer in two groups, with the book's choices for this conflict type first. */
function skillChoices(type, sheet, chosen) {
  const name = Object.keys(DISPOSITION_SKILLS).find(known => known.toLowerCase() === type.trim().toLowerCase());
  const suggested = DISPOSITION_SKILLS[name] ?? [];
  const order = [...suggested, ...Object.keys(SKILLS).filter(skill => !suggested.includes(skill))];
  const selected = order.includes(chosen) ? chosen : order[0];
  const choices = order.map(id => {
    const { rating, edge, pool } = sheet.skills[id];
    return { id, selected: id === selected, label: say("Setup.SkillChoice", { skill: say(`Skill.${id}`), rating: signed(rating), pool: say(`Pool.${pool}`), edge: signed(edge) }) };
  });
  return [
    { label: say("Setup.BookSkills"), choices: choices.slice(0, suggested.length) },
    { label: say("Setup.OtherSkills"), choices: choices.slice(suggested.length) }
  ].filter(group => group.choices.length);
}

/** Write out each part of a side's sum. Parts that add nothing are left out. */
function sumLines(conflict, id, sum) {
  if (sum.typed) return [say("Setup.Sum.typed")];
  const { setup } = conflict.sides[id];
  const isParty = id === "party";
  const lines = [];
  if (isParty) lines.push(setup.roll === null ? say("Setup.Sum.noRoll") : say("Setup.Sum.roll", { roll: setup.roll, base: sum.base }));
  else if (!sum.problem) lines.push(say("Setup.Sum.value", { value: sum.base }));
  const add = (key, value, data) => { if (value) lines.push(say(`Setup.Sum.${key}`, { value: signed(value), count: Math.abs(value), ...data })); };
  add(isParty ? (sum.extra === 1 ? "backer" : "backers") : "others", sum.extra);
  add("tags", sum.tags);
  add("ambush", sum.ambush);
  if (setup.other) lines.push(`${setup.note || say("Setup.Other")}: ${signed(setup.other)}`);
  if (sum.problem) return lines;
  if (sum.raised) lines.push(say("Setup.Sum.minimum"));
  add("superiority", -sum.against);
  return lines;
}

/** What the window shows for one side during setup. The players' copy of the GM side has only its Superiority. */
export function setupContext(conflict, id, sheets, { isGM, skill }) {
  const side = conflict.sides[id];
  const { setup, participants } = side;
  const superiority = SUPERIORITY.map(kind => ({ kind, label: say(`Setup.Superiority.${kind}`), ticked: setup.superiority[kind] }));
  if (id === "gm" && !isGM) return { hidden: true, superiority };

  const sum = startingDisposition(conflict, id, sheets);
  const shared = {
    superiority,
    lines: sumLines(conflict, id, sum),
    total: sum.problem ? null : sum.total,
    problem: sum.problem && say(`Setup.Missing.${sum.problem}`),
    other: setup.other, note: setup.note, typedTotal: setup.total
  };
  if (id === "party") {
    const leader = participants.find(person => person.id === setup.partyLeader);
    const sheet = leader && sheets[leader.id];
    const canRoll = Boolean(sheet?.skills) && setup.roll === null && setup.total === null && (isGM || sheet.mine);
    return {
      ...shared, isParty: true, canRoll,
      leaderName: leader?.name,
      leaders: participants.map(person => ({ id: person.id, name: person.name, selected: person === leader })),
      skills: canRoll ? skillChoices(conflict.type, sheet, skill) : [],
      roll: setup.roll,
      people: participants.map(person => ({ id: person.id, name: person.name, isLeader: person === leader, backing: person.backing }))
    };
  }
  return {
    ...shared,
    level: (sum.level?.length ?? 0) > 1 ? sum.level.map(person => ({ id: person.id, name: person.name, selected: person.id === sum.best })) : null,
    trickster: hasTrickster(participants, sheets),
    ambush: setup.ambush,
    ambushLabel: say("Setup.Ambush", { value: signed(AMBUSH) }),
    bossSide: side.bossSide,
    people: participants.map(person => ({
      id: person.id, name: person.name, boss: person.boss, bossSide: side.bossSide,
      value: valueOf(person, sheets[person.id], conflict.type),
      hasSheet: Boolean(sheets[person.id]?.threat),
      tags: person.id === sum.best ? sheets[person.id]?.tags?.map(tag => ({ ...tag, ticked: !tag.suppressed && person.tags.includes(tag.id) })) : null
    }))
  };
}

/** Roll the leader's 2d12, save the result, then post it to chat. If it can't be saved, nothing is posted. */
export async function rollForDisposition(skill) {
  const conflict = getConflict();
  const leader = conflict?.sides.party.setup?.partyLeader;
  const person = conflict?.sides.party.participants.find(({ id }) => id === leader);
  const numbers = (await readSheets(conflict, ["party"], game.user))[leader]?.skills?.[skill];
  if (!numbers) return;
  const modifier = numbers.rating + numbers.edge;
  const roll = await new Roll(`2d12 ${modifier < 0 ? "-" : "+"} ${Math.abs(modifier)}`).evaluate();
  const dice = roll.dice[0].results.map(die => die.result);
  if (!await requestChange({ type: "rollDisposition", conflict: conflict.id, leader, skill, dice })) return;
  const content = await renderTemplate("systems/syntyche-2d12/templates/disposition-card.hbs", {
    heading: say("Setup.CardHeading", { name: person.name }),
    dice,
    total: roll.total,
    modifiers: [`${say(`Skill.${skill}`)} ${signed(numbers.rating)}`, say("Setup.CardEdge", { pool: say(`Pool.${numbers.pool}`), edge: signed(numbers.edge) })],
    result: say("Setup.CardResult", { total: roll.total, base: Math.floor(roll.total / 3) })
  });
  await postCard(await fromUuid(person.uuid), { content, rolls: [roll], sound: CONFIG.sounds.dice });
}
