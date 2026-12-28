// The rules for setting up a conflict (Core Rules §§10.2–10.3), scripting it (§10.5) and each change to the tracker. This file doesn't use Foundry, so the tests can check it on its own.
import { ACTIONS, conflictValue } from "./adversary-rules.mjs";

export const SIDES = ["party", "gm"];
export const VOLLEYS = 3;

/** What it costs to change a script. A Leader who can take part lowers the GM's cost. */
export const CHANGE_COST = { party: 2, gm: 3, leader: 2 };

/** How each side's action resolves: "independent", "versus" or "trumped". Feint beats Defend and loses to Attack. */
export function interact(first, second) {
  const pair = [first, second];
  if (first === second) return first === "feint" ? ["versus", "versus"] : ["independent", "independent"];
  const loser = { attack: "feint", feint: "defend" };
  for (const [winner, beaten] of Object.entries(loser)) {
    if (pair.includes(winner) && pair.includes(beaten)) return pair.map(action => (action === beaten ? "trumped" : "independent"));
  }
  return ["versus", "versus"];
}

const whole = value => Math.max(0, Math.trunc(Number(value) || 0));
const signedWhole = value => Math.trunc(Number(value) || 0);
const typed = value => (String(value ?? "").trim() === "" ? null : value);

/** The three kinds of Superiority. Each counts once (Core Rules §10.3). */
export const SUPERIORITY = ["foe", "battlefield", "players"];
export const AMBUSH = 2;

/** The book's Disposition skills for each conflict type (Core Rules §10.4). */
export const DISPOSITION_SKILLS = {
  "Fight": ["fight", "brawl"],
  "Chase": ["athletics", "drive"],
  "Argument": ["persuade"],
  "Negotiation": ["persuade"],
  "Infiltration": ["stealth"],
  "Battle": ["lore"],
  "Spirit Duel": ["arcana"],
  "Hack / Netwar": ["tech"],
  "Survive the Wild": ["survival"]
};

/**
 * What a side has chosen during setup.
 * partyLeader: who rolls for the party. This isn't the adversary Leader role, which is saved on a participant.
 * roll:        the leader's result before it is divided by 3, or null.
 * valueFrom:   whose value the GM side uses if two are level.
 * total:       a starting total the GM typed to skip the steps, or null.
 */
const emptySetup = () => ({ partyLeader: "", roll: null, valueFrom: "", ambush: false, other: 0, note: "", superiority: { foe: false, battlefield: false, players: false }, total: null });
const emptySide = () => ({ objective: "", start: 0, current: 0, bossSide: false, participants: [], script: null, last: "", setup: emptySetup() });

export function newConflict(id) {
  return { id, type: "", stage: "setup", exchange: 1, revealed: 0, sides: { party: emptySide(), gm: emptySide() } };
}

/** "setup", "defeat" or "scripts". A conflict saved by version 0.8.0 has no stage, so it carries on with its scripts. */
export const stageOf = conflict => conflict.stage ?? "scripts";

/** The GM can go back to setup until either side locks in a script. */
export function canGoBack(conflict) {
  return Boolean(conflict.stage) && conflict.stage !== "setup" && conflict.exchange === 1 && SIDES.every(side => !conflict.sides[side].script);
}

/* ---- Starting Disposition. "sheets" holds what each participant's sheet says, by participant id. ---- */

const sameType = (one, other) => Boolean(one) && one.trim().toLowerCase() === other.trim().toLowerCase();

/** What an adversary is worth in this conflict type (Running Syntyche §6.1). Without a sheet, it is what the GM typed, or null. */
export function valueOf(person, sheet, type) {
  if (!sheet?.threat) return person.value ?? null;
  if ([sheet.strong, sheet.strong2].some(strong => sameType(strong, type))) return conflictValue(sheet.threat, "strong");
  return sameType(sheet.poor, type) ? conflictValue(sheet.threat, "poor") : sheet.threat;
}

export const superiorityOf = side => SUPERIORITY.filter(kind => side.setup.superiority[kind]).length;

/** The party's base is the leader's roll divided by 3. Everyone else who backs the side adds 1. */
function partyParts({ setup, participants }) {
  const backers = participants.filter(person => person.id !== setup.partyLeader && person.backing).length;
  const problem = !setup.partyLeader ? "NoLeader" : setup.roll === null ? "NoRoll" : null;
  return { base: Math.floor((setup.roll ?? 0) / 3), extra: backers, problem };
}

/** The GM side's base is its highest value. Everyone else adds 1, and so does each ticked tag on the one whose value it is. */
function gmParts({ setup, participants }, type, sheets) {
  const values = participants.map(person => ({ person, value: valueOf(person, sheets[person.id], type) })).filter(({ value }) => value !== null);
  if (!values.length) return { base: 0, extra: 0, tags: 0, ambush: 0, level: [], problem: "NoValue" };
  const base = Math.max(...values.map(({ value }) => value));
  const level = values.filter(({ value }) => value === base).map(({ person }) => person);
  const best = level.find(({ id }) => id === setup.valueFrom) ?? level[0];
  const usable = (sheets[best.id]?.tags ?? []).filter(tag => !tag.suppressed && best.tags?.includes(tag.id));
  return {
    base, level, best: best.id,
    extra: participants.length - 1,
    tags: usable.length,
    ambush: setup.ambush && hasTrickster(participants, sheets) ? AMBUSH : 0,
    problem: null
  };
}

export const hasTrickster = (participants, sheets) => participants.some(({ id }) => sheets[id]?.role === "trickster");

/**
 * Work out one side's starting Disposition, with every part of the sum.
 * The order matters: only the other side's Superiority can take a total below 1 (Core Rules §10.3).
 */
export function startingDisposition(conflict, id, sheets = {}) {
  const side = conflict.sides[id];
  const { setup } = side;
  if (setup.total !== null) return { typed: true, total: setup.total, problem: null };
  const parts = id === "party" ? partyParts(side) : gmParts(side, conflict.type, sheets);
  const sum = parts.base + parts.extra + (parts.tags ?? 0) + (parts.ambush ?? 0) + setup.other;
  const against = superiorityOf(conflict.sides[id === "party" ? "gm" : "party"]);
  return { ...parts, other: setup.other, raised: sum < 1, against, total: Math.max(0, Math.max(1, sum) - against) };
}

/** Split a boss side's total (Running Syntyche §9.2). Returns the boss's share, then each escort's in order. */
export function splitShares(total, escorts) {
  const shares = Array(escorts).fill(0);
  let left = Math.floor(total / 2); // The boss takes at least half, rounded up.
  for (let point = 0; point < 2; point++) {
    for (let escort = 0; escort < escorts && left > 0; escort++, left--) shares[escort] += 1;
  }
  return [total - shares.reduce((sum, share) => sum + share, 0), ...shares];
}

/** Who won during setup: "party", "gm", or "mutual" if both sides were defeated. */
export function setupWinner({ sides }) {
  if (sides.party.start === 0 && sides.gm.start === 0) return "mutual";
  return sides.party.start === 0 ? "gm" : "party";
}

/** On a boss side, an escort with no share left is cleared, so it can't act. */
export const canAct = (side, person) => !person.out && !(side.bossSide && !person.boss && !person.share);

/** A side's Disposition. A boss side adds up its shares, and anyone who is out has lost theirs. */
export function dispositionOf(side) {
  return side.bossSide ? side.participants.filter(person => !person.out).reduce((sum, person) => sum + person.share, 0) : side.current;
}

/** Start a new round once everyone who can act has had a turn. */
function openRound(acted, able) {
  return able.every(id => acted.has(id)) ? new Set() : acted;
}

/**
 * Find choices that break rotation. Everyone acts once per round, and nobody acts twice in a row unless they are alone.
 * @param {object} side      A saved side.
 * @param {string[]} actors  Who takes each volley, in order. An empty string is a volley with nobody chosen yet.
 * @returns {string[]}       For each volley, "", "out", "twice" or "acted".
 */
export function checkRotation(side, actors) {
  const able = side.participants.filter(person => canAct(side, person)).map(person => person.id);
  let acted = new Set(side.participants.filter(person => person.acted).map(person => person.id));
  let { last } = side;
  const seen = new Set();
  return actors.map(id => {
    if (!id) return "";
    if (!able.includes(id)) return "out";
    acted = openRound(acted, able);
    const boss = side.bossSide && side.participants.find(person => person.id === id).boss;
    // A boss can always act once per exchange, even if it already acted this round.
    const problem = able.length > 1 && id === last ? "twice" : acted.has(id) && !(boss && !seen.has(id)) ? "acted" : "";
    acted.add(id);
    seen.add(id);
    last = id;
    return problem;
  });
}

/** Note that someone took their turn. */
function takeTurn(side, id) {
  const person = side.participants.find(entry => entry.id === id);
  if (!person || !canAct(side, person)) return;
  const able = side.participants.filter(entry => canAct(side, entry)).map(entry => entry.id);
  const acted = openRound(new Set(side.participants.filter(entry => entry.acted).map(entry => entry.id)), able);
  for (const entry of side.participants) entry.acted = acted.has(entry.id) || entry.id === id;
  side.last = id;
}

/** What the GM pays to change a script, unless a ruling says otherwise. */
export function suggestedCost(side) {
  return side.participants.some(person => person.leader && canAct(side, person)) ? CHANGE_COST.leader : CHANGE_COST.gm;
}

/** Hide a side's unrevealed actions from the other side. */
export function scriptFor(conflict, side, viewer) {
  const { script } = conflict.sides[side];
  return script && script.map((step, index) => (side === viewer || index < conflict.revealed ? step : null));
}

const isScript = (script, side) => Array.isArray(script) && script.length === VOLLEYS
  && script.every(({ action, actor }) => ACTIONS.includes(action) && side.participants.some(person => person.id === actor));

// Changes the GM can make only during setup.
const SETUP_CHANGES = {
  setSetup(conflict, { side, field, value }) {
    const { setup, participants } = conflict.sides[side];
    if (field === "partyLeader" && value !== setup.partyLeader) {
      // A new leader makes a new roll.
      setup.partyLeader = participants.some(({ id }) => id === value) ? value : "";
      setup.roll = null;
    }
    if (field === "roll") setup.roll = typed(value) === null ? null : signedWhole(value);
    if (field === "valueFrom") setup.valueFrom = String(value);
    if (field === "ambush") setup.ambush = Boolean(value);
    if (field === "other") setup.other = signedWhole(value);
    if (field === "note") setup.note = String(value);
    if (field === "total") setup.total = typed(value) === null ? null : whole(value);
    if (SUPERIORITY.includes(field)) setup.superiority[field] = Boolean(value);
  },
  setTag(conflict, { side, id, field, value }) {
    const person = conflict.sides[side].participants.find(entry => entry.id === id);
    if (person) person.tags = [...person.tags.filter(tag => tag !== field), ...(value ? [field] : [])];
  },
  finishSetup(conflict, request, sheets) {
    const totals = SIDES.map(side => startingDisposition(conflict, side, sheets));
    const { problem } = totals.find(result => result.problem) ?? {};
    if (problem) return { problem };
    const { gm } = conflict.sides;
    const boss = gm.participants.filter(person => person.boss);
    if (gm.bossSide && boss.length !== 1) return { problem: "OneBoss" };
    SIDES.forEach((side, index) => Object.assign(conflict.sides[side], { start: totals[index].total, current: totals[index].total }));
    if (gm.bossSide) {
      const team = [...boss, ...gm.participants.filter(person => !person.boss)];
      splitShares(gm.start, team.length - 1).forEach((share, index) => { team[index].share = share; });
    }
    conflict.stage = totals.some(({ total }) => total === 0) ? "defeat" : "scripts";
  }
};

// Each kind of change. It edits the copy it is given, and returns a problem or the price to pay.
const GM_CHANGES = {
  setType: (conflict, { value }) => { conflict.type = String(value); },
  setSide(conflict, { side, field, value }) {
    const target = conflict.sides[side];
    if (field === "objective") target.objective = String(value);
    if (field === "bossSide") target.bossSide = side === "gm" && Boolean(value);
    if (field === "current") target.current = whole(value);
    if (field === "start") {
      // Until a conflict changes it, the current number follows the starting one.
      if (target.current === target.start) target.current = whole(value);
      target.start = whole(value);
    }
  },
  addPerson(conflict, { side, person }) {
    const { participants } = conflict.sides[side];
    // The same adversary can take part twice, such as two Hired Guns. A character can't.
    if (person.character && participants.some(({ uuid }) => uuid === person.uuid)) return { problem: "AlreadyIn" };
    const name = String(person.name).trim();
    const taken = new Set(participants.map(entry => entry.name));
    let label = name;
    for (let copy = 2; taken.has(label); copy++) label = `${name} ${copy}`;
    participants.push({ id: person.id, uuid: person.uuid ?? "", name: label, leader: Boolean(person.leader), boss: Boolean(person.boss), share: 0, out: false, acted: false, backing: true, value: null, tags: [] });
  },
  setPerson(conflict, { side, id, field, value }) {
    const person = conflict.sides[side].participants.find(entry => entry.id === id);
    if (!person) return;
    if (field === "name") person.name = String(value).trim() || person.name;
    if (field === "share") person.share = whole(value);
    if (field === "value") person.value = typed(value) === null ? null : whole(value);
    if (["out", "acted", "boss", "leader", "backing"].includes(field)) person[field] = Boolean(value);
  },
  removePerson(conflict, { side, id }) {
    const target = conflict.sides[side];
    // Refusing only for people in the script would give the other side's script away.
    if (target.script) return { problem: "RemoveLocked" };
    target.participants = target.participants.filter(person => person.id !== id);
    if (target.setup?.partyLeader === id) Object.assign(target.setup, { partyLeader: "", roll: null });
  },
  backToSetup(conflict) {
    if (!canGoBack(conflict)) return { problem: "TooLate" };
    conflict.stage = "setup";
    for (const side of SIDES) for (const person of conflict.sides[side].participants) Object.assign(person, { out: false, acted: false });
  },
  reveal(conflict) {
    if (!SIDES.every(side => conflict.sides[side].script)) return { problem: "NotReady" };
    if (conflict.revealed >= VOLLEYS) return;
    for (const side of SIDES) takeTurn(conflict.sides[side], conflict.sides[side].script[conflict.revealed].actor);
    conflict.revealed += 1;
  },
  nextExchange(conflict) {
    if (conflict.revealed < VOLLEYS) return { problem: "NotFinished" };
    for (const side of SIDES) conflict.sides[side].script = null;
    conflict.revealed = 0;
    conflict.exchange += 1;
  }
};

const SIDE_CHANGES = {
  lock(conflict, { script }, side) {
    const target = conflict.sides[side];
    if (stageOf(conflict) !== "scripts") return { problem: "TooLate" };
    if (target.script) return { problem: "AlreadyLocked" };
    if (!isScript(script, target)) return { problem: "Incomplete" };
    target.script = script.map(({ action, actor }) => ({ action, actor }));
  },
  change(conflict, { volley, action, cost }, side) {
    const { script } = conflict.sides[side];
    if (!script || !ACTIONS.includes(action) || !script[volley] || volley < conflict.revealed) return { problem: "TooLate" };
    if (script[volley].action === action) return { problem: "SameAction" };
    script[volley].action = action; // The actor stays the same.
    return { price: side === "party" ? { weal: -CHANGE_COST.party } : { woe: -whole(cost) } };
  }
};

const isDie = value => Number.isInteger(value) && value >= 1 && value <= 12;

/** Save the leader's roll. The sheet supplies the numbers, so a player can only send the dice and the skill. */
function rollDisposition(conflict, { leader, skill, dice }, fromGM, sheets) {
  const { setup } = conflict.sides.party;
  const sheet = sheets[leader];
  if (stageOf(conflict) !== "setup" || leader !== setup.partyLeader) return { problem: "TooLate" };
  if (!fromGM && !sheet?.mine) return { problem: "NotLeader" };
  if (setup.roll !== null) return { problem: "AlreadyRolled" };
  if (!sheet?.skills?.[skill] || dice?.length !== 2 || !dice.every(isDie)) return { problem: "TooLate" };
  setup.roll = dice[0] + dice[1] + sheet.skills[skill].rating + sheet.skills[skill].edge;
}

/**
 * Work out one change to the conflict.
 * @param {object|null} saved   The saved conflict, or null if there isn't one.
 * @param {object} request      What to do: { type, ...details }. A request may name the exchange it was made in.
 * @param {boolean} fromGM      Whether a GM asked. Everyone else acts for the party.
 * @param {object} sheets       What each participant's sheet says, by participant id. Only setup needs it.
 * @returns {{next?: object|null, price?: object, problem?: string}}
 */
export function changeConflict(saved, request, fromGM, sheets = {}) {
  const { type } = request;
  if (Object.hasOwn(SIDE_CHANGES, type)) {
    if (!saved || saved.id !== request.conflict || saved.exchange !== request.exchange) return { problem: "TooLate" };
    const next = structuredClone(saved);
    return { next, ...SIDE_CHANGES[type](next, request, fromGM ? "gm" : "party") };
  }
  if (type === "rollDisposition") {
    if (!saved || saved.id !== request.conflict) return { problem: "TooLate" };
    const next = structuredClone(saved);
    return { next, ...rollDisposition(next, request, fromGM, sheets) };
  }
  if (!fromGM) return { problem: "GMOnly" };
  if (type === "begin") return saved ? { problem: "AlreadyBegun" } : { next: newConflict(request.id) };
  if (type === "end") return { next: null };
  if (saved && stageOf(saved) === "setup" && Object.hasOwn(SETUP_CHANGES, type)) {
    const next = structuredClone(saved);
    return { next, ...SETUP_CHANGES[type](next, request, sheets) };
  }
  if (!saved || !Object.hasOwn(GM_CHANGES, type)) return { problem: "TooLate" };
  // Two GMs pressing Reveal together must not reveal two volleys.
  if (type === "reveal" && request.revealed !== saved.revealed) return { problem: "TooLate" };
  const next = structuredClone(saved);
  return { next, ...GM_CHANGES[type](next, request) };
}
