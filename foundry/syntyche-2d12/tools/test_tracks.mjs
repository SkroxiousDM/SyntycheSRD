// Checks tags, statuses, Conditions and Truths against the book: Core Rules §2, §5.1, §5.2, §6.2 and §8.
import assert from "node:assert/strict";
import { test } from "node:test";
import { addMark, levelOf, pickModifiers, shiftMarks } from "../module/track-rules.mjs";

let confirmed = true;
let answers;
globalThis.foundry = {
  data: { fields: {} },
  abstract: { TypeDataModel: class {} },
  applications: { handlebars: { renderTemplate: async () => "" }, api: { DialogV2: { confirm: async () => confirmed, input: async () => answers } } },
  utils: { randomID: () => "new" }
};
globalThis.document = { createElement: () => ({}) };
globalThis.game = { i18n: { format: key => key } };
const { addRunningDry, changeList, readEntry, statusName } = await import("../module/lists.mjs");

const applyAll = tiers => tiers.reduce(addMark, []);

test("a repeated tier marks the next empty box to the right", () => {
  assert.deepEqual(applyAll([2, 2, 2]), [2, 3, 4]);
  assert.deepEqual(applyAll([2, 2, 2, 1]), [1, 2, 3, 4]); // Fills box 1, and the tier stays 4.
  assert.equal(levelOf(applyAll([2, 2, 2, 1, 1])), 5);
  assert.deepEqual(applyAll([2, 4]), [2, 4]); // Tier 4, not 5.
  assert.deepEqual(applyAll([3, 2, 2]), [2, 3, 4]); // The book's Condition example.
});

test("a track stops at 6", () => {
  assert.deepEqual(applyAll([6, 6]), [6]);
  assert.deepEqual(applyAll([5, 5, 5]), [5, 6]);
});

test("reducing moves every mark left and drops those below 1", () => {
  assert.deepEqual(shiftMarks([2, 4], 1), [1, 3]);
  assert.deepEqual(shiftMarks([1, 3], 1), [2]);
  assert.deepEqual(shiftMarks([1], 1), []);
  assert.equal(levelOf([]), 0);
});

test("only the highest helpful and highest harmful modifier count", () => {
  const values = [1, 3, -2, -4, 0].map(value => ({ value }));
  assert.deepEqual(pickModifiers(values), [{ value: 3 }, { value: -4 }]);
  assert.deepEqual(pickModifiers([{ value: 0 }]), []);
});

/** A list that saves to memory, as the sheet and the scene list do in Foundry. */
const makeList = entries => ({ entries, click(data) { return changeList(data, () => this.entries, next => { this.entries = next; }); } });
const wounded = { id: "a", name: "wounded", helpful: false, marks: [2], scope: "", ending: "", pool: "" };

test("a list's buttons mark, reduce, edit, add and remove", async () => {
  const list = makeList([wounded, { ...wounded, id: "b" }]);
  await list.click({ kind: "status", change: "mark", id: "a", box: "2" });
  assert.deepEqual(list.entries[0].marks, [2, 3]);
  assert.deepEqual(wounded.marks, [2]); // The old entry is unchanged.
  await list.click({ kind: "status", change: "reduce", id: "b" });
  await list.click({ kind: "status", change: "reduce", id: "b" });
  assert.equal(list.entries.length, 1); // With no marks left, the status goes.
  answers = { name: "cut", box5: true, effect: "harmful" };
  await list.click({ kind: "status", change: "edit", id: "a" });
  assert.equal(statusName(list.entries[0]), "cut −5");
  answers = { name: "inspired", level: "2", effect: "helpful" };
  await list.click({ kind: "status", change: "add" });
  assert.equal(statusName(list.entries[1]), "inspired +2");
  answers = null; // The window was closed.
  await list.click({ kind: "status", change: "add" });
  confirmed = false;
  await list.click({ kind: "status", change: "remove", id: "a" });
  assert.equal(list.entries.length, 2);
  confirmed = true;
  await list.click({ kind: "status", change: "remove", id: "a" });
  assert.equal(list.entries.length, 1);
});

test("a Truth has a scale and no number", () => {
  const truth = readEntry("truth", { name: "Barred River Gate", scale: "site", level: "3" });
  assert.equal(truth.scale, "site");
  assert.equal("marks" in truth, false);
});

test("a pool that runs dry again adds to the same status", () => {
  const first = addRunningDry([wounded], "psyche", { name: "mentally exhausted", scope: "thinking" });
  assert.equal(statusName(first.status), "mentally exhausted −1");
  const second = addRunningDry(first.statuses, "psyche", {});
  assert.equal(second.statuses.length, 2);
  assert.equal(statusName(second.status), "mentally exhausted −2");
  assert.equal(addRunningDry(second.statuses, "soma", { name: "strained" }).statuses.length, 3);
});
