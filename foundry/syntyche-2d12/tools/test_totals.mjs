// Checks how Weal and Woe are saved. Foundry isn't running here, so its parts are stand-ins.
import assert from "node:assert/strict";
import { beforeEach, test } from "node:test";

let saved, warnings, gm;
const player = { isGM: false };
globalThis.CONFIG = { queries: {} };
globalThis.Hooks = { callAll: () => {} };
globalThis.ui = { notifications: { warn: text => warnings.push(text) } };
globalThis.game = {
  i18n: { localize: key => key },
  users: { get activeGM() { return gm; } },
  settings: {
    register: () => {},
    get: () => saved,
    set: async (system, name, value) => { await new Promise(done => setTimeout(done, 5)); saved = value; }
  }
};

const { changeTotals, getTotals, registerSharedTotals } = await import("../module/shared-totals.mjs");
registerSharedTotals();
const asGM = { isSelf: true, isGM: true };
const asPlayer = { isSelf: false, query: (name, change) => CONFIG.queries[name](change, { user: player }) };

beforeEach(() => { saved = { weal: 3, woe: 4 }; warnings = []; gm = asPlayer; });

test("a player can spend Weal and give the GM Woe", async () => {
  assert.equal(await changeTotals({ add: { weal: -1, woe: 3 } }), true);
  assert.deepEqual(getTotals(), { weal: 2, woe: 7 });
});

test("only the GM can lower Woe", async () => {
  assert.equal(await changeTotals({ set: { woe: 0 } }), false);
  assert.deepEqual(getTotals(), { weal: 3, woe: 4 });
  gm = asGM;
  assert.equal(await changeTotals({ set: { woe: 0 } }), true);
  assert.equal(getTotals().woe, 0);
  assert.equal(await changeTotals({ add: { woe: -1 } }), false);
  assert.deepEqual(warnings, ["SYNTYCHE.Totals.GMOnly", "SYNTYCHE.Totals.WoeShort"]);
});

test("two players can't spend the same Weal", async () => {
  const spend = () => changeTotals({ add: { weal: -3, woe: 0 } });
  assert.deepEqual(await Promise.all([spend(), spend()]), [true, false]);
  assert.equal(getTotals().weal, 0);
  assert.deepEqual(warnings, ["SYNTYCHE.Totals.WealShort"]);
});

test("Weal stays between 0 and 6", async () => {
  await changeTotals({ set: { weal: 9 } });
  assert.equal(getTotals().weal, 6);
  await changeTotals({ set: { weal: -2 } });
  assert.equal(getTotals().weal, 0);
});

test("nothing changes without a GM, or if the GM doesn't answer", async () => {
  const log = console.error;
  console.error = () => {};
  gm = null;
  assert.equal(await changeTotals({ add: { woe: 1 } }), false);
  gm = { isSelf: false, query: async () => { throw new Error("no answer"); } };
  assert.equal(await changeTotals({ add: { woe: 1 } }), false);
  console.error = log;
  assert.deepEqual(getTotals(), { weal: 3, woe: 4 });
  assert.deepEqual(warnings, ["SYNTYCHE.Totals.NoGM", "SYNTYCHE.Totals.NoAnswer"]);
});
