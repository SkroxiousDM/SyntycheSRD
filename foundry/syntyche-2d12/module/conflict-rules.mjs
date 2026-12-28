// The rules for scripting a conflict (Core Rules §10.5) and for each change to the tracker. This file doesn't use Foundry, so the tests can check it on its own.
import { ACTIONS } from "./adversary-rules.mjs";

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
const emptySide = () => ({ objective: "", start: 0, current: 0, bossSide: false, participants: [], script: null, last: "" });

export function newConflict(id) {
  return { id, type: "", exchange: 1, revealed: 0, sides: { party: emptySide(), gm: emptySide() } };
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
    participants.push({ id: person.id, uuid: person.uuid ?? "", name: label, leader: Boolean(person.leader), boss: Boolean(person.boss), share: 0, out: false, acted: false });
  },
  setPerson(conflict, { side, id, field, value }) {
    const person = conflict.sides[side].participants.find(entry => entry.id === id);
    if (!person) return;
    if (field === "name") person.name = String(value).trim() || person.name;
    if (field === "share") person.share = whole(value);
    if (["out", "acted", "boss", "leader"].includes(field)) person[field] = Boolean(value);
  },
  removePerson(conflict, { side, id }) {
    const target = conflict.sides[side];
    // Refusing only for people in the script would give the other side's script away.
    if (target.script) return { problem: "RemoveLocked" };
    target.participants = target.participants.filter(person => person.id !== id);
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

/**
 * Work out one change to the conflict.
 * @param {object|null} saved   The saved conflict, or null if there isn't one.
 * @param {object} request      What to do: { type, ...details }. A request may name the exchange it was made in.
 * @param {boolean} fromGM      Whether a GM asked. Everyone else acts for the party.
 * @returns {{next?: object|null, price?: object, problem?: string}}
 */
export function changeConflict(saved, request, fromGM) {
  const { type } = request;
  if (Object.hasOwn(SIDE_CHANGES, type)) {
    if (!saved || saved.id !== request.conflict || saved.exchange !== request.exchange) return { problem: "TooLate" };
    const next = structuredClone(saved);
    return { next, ...SIDE_CHANGES[type](next, request, fromGM ? "gm" : "party") };
  }
  if (!fromGM) return { problem: "GMOnly" };
  if (type === "begin") return saved ? { problem: "AlreadyBegun" } : { next: newConflict(request.id) };
  if (type === "end") return { next: null };
  if (!saved || !Object.hasOwn(GM_CHANGES, type)) return { problem: "TooLate" };
  // Two GMs pressing Reveal together must not reveal two volleys.
  if (type === "reveal" && request.revealed !== saved.revealed) return { problem: "TooLate" };
  const next = structuredClone(saved);
  return { next, ...GM_CHANGES[type](next, request) };
}
