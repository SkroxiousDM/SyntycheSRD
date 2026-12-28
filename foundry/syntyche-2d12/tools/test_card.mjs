// Checks spending after a roll against the book: Core Rules §2 (order), §2.4 (Effort), §2.6 (complications), §4.1 (Invoke)
// and §9 (Weal and Woe).
import assert from "node:assert/strict";
import { test } from "node:test";
import { openSteps, planPurchase, resolveCard, severitiesFor, severityLeft } from "../module/card-rules.mjs";

/** A card for 2d12 against Difficulty 15, before anything is bought. */
const makeCard = (complication, other, extra = {}) => ({
  dice: { complication, others: [other], risk: 0 }, modifier: 0, difficulty: 15, tags: 0, risky: 0,
  bonus: { effort: 0, weal: 0, woe: 0, help: 0, specialisation: 0 },
  helpers: 0, invokes: 0, complications: [], power: { effort: 0, weal: 0 }, banked: null, ...extra
});
const tags = { tag1: { name: "Built Like a Door" }, tag2: { name: "My Word Is Iron" }, tag3: { name: "Old Debt", burned: true }, tag4: { name: "" } };
const purse = { effortLevel: 1, edge: 0, points: 9, tyche: 3, weal: 4, woe: 4, tags };
const buy = (card, request, extra) => planPurchase(card, request, { ...purse, ...extra });
const clean = makeCard(6, 12); // Total 18: Clean Success with 2 Power.
const trouble = makeCard(12, 6); // Success with Complication.
const state = (card, severity) => buy(card, { step: "state", complications: { roll: { severity }, risk: { severity } } }).card;

test("Invoke adds +2 to the total and never changes a die", () => {
  const card = makeCard(6, 8);
  assert.equal(resolveCard(card).outcome, "failureWithBenefit");
  const plan = buy(card, { step: "invoke" });
  assert.equal(plan.tyche, -1);
  assert.equal(resolveCard(plan.card).total, 16);
  assert.equal(resolveCard(plan.card).outcome, "cleanSuccess");
  assert.equal(card.invokes, 0); // The first card is unchanged.
  assert.equal(buy(card, { step: "invoke" }, { tyche: 0 }).problem, "tyche");
});

test("a reroll replaces the whole roll, along with an earlier +2", () => {
  const { card, reroll } = buy({ ...clean, invokes: 1 }, { step: "invoke", reroll: true });
  assert.equal(reroll, true);
  assert.equal(card.invokes, 0);
});

test("Invoke ends once a complication is stated or Power is bought", () => {
  assert.equal(openSteps(state(trouble, "minor")).invoke, false);
  assert.equal(openSteps(buy(clean, { step: "powerWeal" }).card).invoke, false);
});

test("the GM states every complication before the player responds", () => {
  const card = makeCard(12, 6, { risky: 2, dice: { complication: 12, others: [6], risk: 2 } });
  assert.deepEqual(resolveCard(card).unstated, ["roll", "risk"]);
  for (const step of ["powerWeal", "powerEffort", "bank"]) assert.equal(buy(card, { step, amount: 0 }).problem, "closed");
  assert.equal(buy(card, { step: "state", complications: { roll: { severity: "minor" } } }).problem, "closed");
  assert.deepEqual(openSteps(state(card, "moderate")).buyOff, [0, 1]);
});

test("a Critical Failure's complication is always major", () => {
  const card = makeCard(3, 3);
  assert.deepEqual(severitiesFor(card, "roll"), ["major"]);
  assert.equal(buy(card, { step: "state", complications: { roll: { severity: "minor" } } }).problem, "closed");
});

test("a buyoff gives the GM 1, 2 or 3 Woe, once", () => {
  for (const [severity, woe] of [["minor", 1], ["moderate", 2], ["major", 3]]) {
    const plan = buy(state(trouble, severity), { step: "buyOff", index: 0 });
    assert.equal(plan.woe, woe);
    assert.equal(buy(plan.card, { step: "buyOff", index: 0 }).problem, "closed");
  }
});

test("Woe buyoffs come before buying Power and reducing complications", () => {
  const two = state(makeCard(12, 6, { risky: 2, dice: { complication: 12, others: [6], risk: 2 } }), "minor");
  assert.deepEqual(openSteps(two).buyOff, [0, 1]);
  for (const request of [{ step: "powerWeal" }, { step: "powerEffort" }, { step: "reduce", index: 0 }]) {
    const { card } = buy(two, request);
    assert.deepEqual(openSteps(card).buyOff, []); // Closed for every complication, not only the reduced one.
    assert.equal(buy(card, { step: "buyOff", index: 1 }).problem, "closed");
    assert.equal(openSteps(card).add, false); // The GM can't add one the player could no longer buy off.
    assert.deepEqual(openSteps(card).reduce.includes(1), true);
  }
  const { card } = buy(two, { step: "buyOff", index: 0 });
  assert.deepEqual(openSteps(card).buyOff, [1]); // One buyoff doesn't close the next.
  assert.equal(openSteps(card).power, true);
});

test("each Power lowers a complication by one severity, from the roll or bought", () => {
  let card = state(trouble, "major"); // The roll gave 2 Power.
  const reduce = () => buy(card, { step: "reduce", index: 0 });
  card = reduce().card;
  assert.equal(severityLeft(card.complications[0]), 2);
  assert.equal(resolveCard(card).powerLeft, 1);
  assert.equal(openSteps(card).add, false);
  card = reduce().card;
  assert.equal(reduce().problem, "closed"); // No Power left.
  card = buy(card, { step: "powerWeal" }).card;
  card = reduce().card;
  assert.equal(severityLeft(card.complications[0]), 0);
  assert.equal(buy(card, { step: "bank", amount: 1 }).problem, "bank"); // Power can't be spent twice.
});

test("a failed roll has no Power to reduce its complication", () => {
  assert.deepEqual(openSteps(state(makeCard(8, 3), "minor")).reduce, []);
});

test("the GM can add one complication to a roll, before the player responds", () => {
  const plan = buy(clean, { step: "add", severity: "moderate" });
  assert.equal(plan.woe, -2);
  assert.equal(buy(plan.card, { step: "add", severity: "minor" }).problem, "closed");
  assert.equal(buy(clean, { step: "add", severity: "major" }, { woe: 2 }).problem, "woe");
  const answered = buy(state(trouble, "minor"), { step: "buyOff", index: 0 }).card;
  assert.equal(openSteps(answered).add, false);
  assert.equal(openSteps(makeCard(6, 8)).add, true); // A failed roll can have one too.
});

test("+1 Power costs 2 Weal, or Effort up to the Effort Level", () => {
  assert.equal(buy(clean, { step: "powerWeal" }).weal, -2);
  assert.equal(buy(clean, { step: "powerWeal" }, { weal: 1 }).problem, "weal");
  const plan = buy(clean, { step: "powerEffort" }, { edge: -1 });
  assert.equal(plan.points, -4);
  assert.equal(resolveCard(plan.card).totalPower, 3);
  assert.equal(buy(plan.card, { step: "powerEffort" }).problem, "effortLevel");
  assert.equal(buy({ ...clean, bonus: { ...clean.bonus, effort: 1 } }, { step: "powerEffort" }).problem, "effortLevel");
  assert.equal(buy(clean, { step: "powerEffort" }, { points: 2 }).problem, "points");
  assert.equal(buy(clean, { step: "powerEffort" }, { points: 3 }).points, -3); // Exact last points are allowed.
});

test("burning a tag adds 1 Power on a success, past the limit of two tags", () => {
  const card = { ...clean, tags: 2, tagsUsed: ["tag1"] };
  assert.equal(resolveCard(card).totalPower, 4);
  const plan = buy(card, { step: "burn", tag: "tag2" });
  assert.equal(plan.burn, "tag2");
  assert.equal(resolveCard(plan.card).totalPower, 5);
  // Not a tag that already adds Power here, a burned one, an empty slot or one that doesn't exist.
  for (const tag of ["tag1", "tag3", "tag4", "tag99", undefined]) assert.equal(buy(card, { step: "burn", tag }).problem, "tag");
  assert.equal(buy(makeCard(3, 5), { step: "burn", tag: "tag2" }).problem, "closed"); // A failed roll.
  assert.deepEqual(openSteps(buy(state(trouble, "minor"), { step: "burn", tag: "tag2" }).card).buyOff, []);
});

test("a failed roll can't buy or bank Power", () => {
  for (const step of ["powerWeal", "powerEffort", "bank"]) assert.equal(buy(makeCard(3, 5), { step, amount: 0 }).problem, "closed");
});

test("banked Power becomes Weal up to 6, then the card is finished", () => {
  const plan = buy(clean, { step: "bank", amount: 2 }, { weal: 5 });
  assert.equal(plan.weal, 1);
  assert.deepEqual(openSteps(plan.card), { help: false, invoke: false, state: false, add: false, buyOff: [], reduce: [], power: false, bank: false });
  for (const amount of [3, -1, 0.5]) assert.equal(buy(clean, { step: "bank", amount }).problem, "bank");
  assert.equal(buy(clean, { step: "bank", amount: 0 }).card.banked, 0);
});

test("an ally pays 1 point for each Help die, even after the card is finished", () => {
  const card = { ...clean, bonus: { ...clean.bonus, help: 1 }, banked: 0 };
  const plan = buy(card, { step: "help" }, { points: 1 });
  assert.equal(plan.points, -1);
  assert.equal(buy(plan.card, { step: "help" }).problem, "closed");
  assert.equal(buy(card, { step: "help" }, { points: 0 }).problem, "points");
});
