// The chat card for a roll, and the buttons that spend points on it.
import { POOLS, TAGS } from "./data-models.mjs";
import { SEVERITIES, openSteps, planPurchase, resolveCard, severitiesFor, severityLeft } from "./card-rules.mjs";
import { addRunningDry, findRunningDry, statusName } from "./lists.mjs";
import { effortCost } from "./roll-rules.mjs";
import { applyChange, askGM, getTotals, warn } from "./shared-totals.mjs";
import { say, signed } from "./words.mjs";

const SYSTEM = "syntyche-2d12";
const REQUEST = `${SYSTEM}.spendOnCard`;
const TEMPLATES = `systems/${SYSTEM}/templates`;
const { renderTemplate } = foundry.applications.handlebars;

/** Let players' purchases reach the GM's computer, and add buttons to each card as it appears. */
export function registerCards() {
  CONFIG.queries[REQUEST] = (request, { user } = {}) => spendInTurn(request, user);
  Hooks.on("renderChatMessageHTML", addButtons);
}

/** Roll the action dice, and the Risk die if there is one. */
export async function rollDice({ bonusDice, modifier, risky }, options) {
  const ending = modifier ? ` ${modifier < 0 ? "-" : "+"} ${Math.abs(modifier)}` : "";
  // The Complication die is always kept. Only the highest of the others is.
  const action = await new Roll(`1d12[${say("Card.ComplicationDie")}] + ${1 + bonusDice}d12kh1[${say("Card.ActionDice")}]${ending}`).evaluate(options);
  const risk = risky ? await new Roll(`1d12[${say("Card.RiskDie")}]`).evaluate(options) : null;
  const [complication, others] = action.dice;
  return {
    rolls: risk ? [action, risk] : [action],
    dice: { complication: complication.total, others: others.results.map(die => die.result), risk: risk?.total ?? 0 }
  };
}

/** What the chat message saves: the card's HTML, and the facts it was made from. */
export async function cardData(card) {
  const result = resolveCard(card);
  const { complication, others, risk } = card.dice;
  const dropped = [...others].sort((a, b) => b - a).slice(1);
  const modifiers = card.invokes ? [...card.modifiers, `${say("Card.Invoke")} ${signed(result.total - complication - result.other - card.modifier)}`] : card.modifiers;
  const { burned = 0 } = card.power;
  const power = { ...result.power, bought: result.bought - burned, burned };
  const content = await renderTemplate(`${TEMPLATES}/roll-card.hbs`, {
    ...result, complication, dropped, modifiers,
    heading: card.heading,
    tagNames: card.tagNames,
    outcomeLabel: say(`Outcome.${result.outcome}`),
    outcomeHint: say(`OutcomeHint.${result.outcome}`),
    powerParts: Object.entries(power).filter(([, value]) => value).map(([id, value]) => say(`Power.${id}`, { value })),
    risk: risk ? say(risk <= card.risky ? "Card.RiskTriggered" : "Card.RiskSafe", { rating: card.risky, die: risk }) : null,
    powerSpent: result.powerLeft < result.totalPower,
    complications: card.complications.map((_, index) => describe(card, index)),
    costs: card.costs,
    helpOwed: Math.max(0, card.bonus.help - card.helpers),
    dry: card.dry,
    finished: card.banked !== null
  });
  return { content, flags: { [SYSTEM]: { card } } };
}

/** Name a complication by its severity now, or its first severity once it is gone. If a card has several, number them. */
function complicationName(card, index) {
  const complication = card.complications[index];
  const now = Object.keys(SEVERITIES).find(id => SEVERITIES[id] === severityLeft(complication)) ?? complication.severity;
  return say(`Severity.${now}`) + (card.complications.length > 1 ? ` ${index + 1}` : "");
}

function describe(card, index) {
  const complication = card.complications[index];
  const { severity, text, boughtOff, reduced } = complication;
  const removed = severityLeft(complication) === 0;
  let note = "";
  if (boughtOff) note = say("Card.BoughtOff");
  else if (removed) note = say("Card.Removed");
  else if (reduced) note = say("Card.ReducedFrom", { severity: say(`Severity.${severity}`) });
  return { label: complicationName(card, index), text, note, gone: boughtOff || removed };
}

/** Say that a character has spent a pool's last points (Core Rules §6.1). */
export function dryNote(name, pool) {
  return say("Card.RunsDry", { name, pool: say(`Pool.${pool}`) });
}

const getCard = message => message?.flags?.[SYSTEM]?.card;
/** Tags this character could burn on this roll. */
const burnable = (card, actor) => TAGS.map(id => ({ id, ...actor.system.tags[id] })).filter(tag => tag.name && !tag.burned && !card.tagsUsed?.includes(tag.id));
const owns = (user, actor) => !!actor && actor.testUserPermission(user, "OWNER");

/** Characters this person could Help with. */
const helpersFor = (user, roller) => game.actors.filter(actor => actor.type === "character" && actor.uuid !== roller?.uuid && owns(user, actor));

/* ---- Buttons ---- */

function addButtons(message, html) {
  const card = getCard(message);
  const place = html.querySelector(".syntyche-card");
  if (!card || !place || !message.isContentVisible) return;

  const steps = openSteps(card);
  const actor = fromUuidSync(card.actor);
  const row = document.createElement("div");
  row.className = "actions";
  const button = (label, makeRequest) => {
    const element = document.createElement("button");
    element.type = "button";
    element.textContent = label;
    element.addEventListener("click", async () => {
      element.disabled = true;
      try {
        const request = await makeRequest();
        if (request) {
          const problem = await askGM(REQUEST, { ...request, message: message.id });
          if (problem) warn(problem);
        }
      } finally {
        element.disabled = false;
      }
    });
    row.append(element);
  };

  const addNote = key => {
    const note = document.createElement("small");
    note.textContent = say(`Card.${key}`);
    row.append(note);
  };

  if (steps.help && helpersFor(game.user, actor).length) button(say("Action.help"), () => askHelp(actor));
  if (owns(game.user, actor)) {
    const { effortLevel, pools } = actor.system;
    if (steps.invoke) button(say("Action.invoke"), askInvoke);
    for (const index of steps.buyOff) {
      const cost = SEVERITIES[card.complications[index].severity];
      button(say("Action.buyOff", { severity: complicationName(card, index), cost }), () => ({ step: "buyOff", index }));
    }
    if (steps.buyOff.length && steps.power) addNote("BuyOffNote");
    if (steps.reduce.length) addNote("ReduceNote");
    for (const index of steps.reduce) {
      button(say("Action.reduce", { severity: complicationName(card, index) }), () => ({ step: "reduce", index }));
    }
    if (steps.power) {
      if (card.bonus.effort + card.power.effort < effortLevel) {
        button(say("Action.powerEffort", { cost: effortCost(pools[card.pool].edge), pool: say(`Pool.${card.pool}`) }), () => ({ step: "powerEffort" }));
      }
      button(say("Action.powerWeal"), () => ({ step: "powerWeal" }));
      if (burnable(card, actor).length) button(say("Action.burn"), () => askBurn(card, actor));
    }
    if (steps.bank) button(say("Action.bank"), () => askBank(card));
  }
  (card.dryOwed ?? []).forEach((owed, index) => {
    const spender = fromUuidSync(owed.actor);
    if (owns(game.user, spender)) button(say("Action.dryFor", { name: spender.name }), () => askDry(spender, owed.pool, index));
  });
  if (game.user.isGM) {
    if (steps.state) button(say("Action.state"), () => askState(card));
    if (steps.add) button(say("Action.add"), askAdd);
  }
  if (row.childElementCount) place.append(row);
}

/* ---- Questions asked before a purchase. Each returns the request, or null if the window is closed. ---- */

async function ask(step, rows) {
  const content = document.createElement("div");
  content.innerHTML = await renderTemplate(`${TEMPLATES}/card-window.hbs`, { hint: say(`AskHint.${step}`), rows });
  return foundry.applications.api.DialogV2.input({
    classes: ["syntyche"],
    window: { title: say(`Action.${step}`) },
    position: { width: 400 },
    content,
    ok: { label: say(`AskButton.${step}`) },
    rejectClose: false
  });
}

async function askInvoke() {
  const answers = await ask("invoke", [
    { name: "choice", label: say("Ask.Choice"), options: [{ value: "bonus", label: say("Ask.Bonus") }, { value: "reroll", label: say("Ask.Reroll") }] },
    { name: "reason", label: say("Ask.Reason"), text: true }
  ]);
  return answers && { step: "invoke", reroll: answers.choice === "reroll", reason: answers.reason };
}

async function askHelp(roller) {
  const options = helpersFor(game.user, roller).flatMap(actor => POOLS.map(pool => ({
    value: `${actor.id}.${pool}`,
    label: say("Ask.HelpPool", { name: actor.name, pool: say(`Pool.${pool}`), points: actor.system.pools[pool].value })
  })));
  const answers = await ask("help", [{ name: "payer", label: say("Ask.Payer"), options }]);
  if (!answers) return null;
  const [helper, pool] = answers.payer.split(".");
  return { step: "help", helper, pool };
}

async function askState(card) {
  const sources = resolveCard(card).unstated;
  const answers = await ask("state", sources.flatMap(source => [
    { name: `severity-${source}`, label: say(`Source.${source}`), options: severitiesFor(card, source).map(id => ({ value: id, label: say(`Severity.${id}`) })) },
    { name: `text-${source}`, label: say("Ask.What"), text: true }
  ]));
  return answers && {
    step: "state",
    complications: Object.fromEntries(sources.map(source => [source, { severity: answers[`severity-${source}`], text: answers[`text-${source}`] }]))
  };
}

async function askAdd() {
  const answers = await ask("add", [
    { name: "severity", label: say("Ask.Severity"), options: Object.entries(SEVERITIES).map(([id, cost]) => ({ value: id, label: say("Ask.SeverityCost", { severity: say(`Severity.${id}`), cost }) })) },
    { name: "text", label: say("Ask.What"), text: true }
  ]);
  return answers && { step: "add", severity: answers.severity, text: answers.text };
}

async function askBank(card) {
  const most = resolveCard(card).powerLeft;
  const answers = await ask("bank", [{ name: "amount", label: say("Ask.Amount", { most }), number: true, most }]);
  return answers && { step: "bank", amount: Number(answers.amount) || 0 };
}

async function askBurn(card, actor) {
  const answers = await ask("burn", [{ name: "tag", label: say("Ask.Tag"), options: burnable(card, actor).map(({ id, name }) => ({ value: id, label: name })) }]);
  return answers && { step: "burn", tag: answers.tag };
}

/** Ask for a running-dry status's name and scope. If the pool already has one, only its track needs a mark. */
async function askDry(actor, pool, index) {
  const old = findRunningDry(actor.system.statuses, pool);
  const answers = await ask("dry", old ? [{ name: "old", label: say("Ask.Worsens", { status: statusName(old) }) }] : [
    { name: "name", label: say("Ask.Status"), text: true, value: say(`DryStatus.${pool}`) },
    { name: "scope", label: say("List.Scope"), text: true },
    { name: "ending", label: say("List.Ending"), text: true, value: say("Ask.DryEnding") }
  ]);
  return answers && { step: "dry", index, name: answers.name, scope: answers.scope, ending: answers.ending };
}

/* ---- Everything below runs on the GM's computer. ---- */

// Purchases wait in line, so a double click or two players spending at once can't pay for the same thing twice.
let line = Promise.resolve();

function spendInTurn(request, user) {
  const result = line.then(() => spend(request, user));
  line = result.catch(() => {});
  return result;
}

/** Take the payment and update the card. Returns null, or the words that explain the problem. */
async function spend(request, user) {
  const message = game.messages.get(request.message);
  const card = getCard(message);
  const roller = card && fromUuidSync(card.actor);
  if (!roller || !user) return say("Stop.closed");

  if (request.step === "dry") return recordDry(message, card, request, user);
  const isHelp = request.step === "help";
  const payer = isHelp ? game.actors.get(request.helper) : roller;
  const pool = isHelp ? request.pool : card.pool;
  const forGM = ["state", "add"].includes(request.step);
  if (forGM ? !user.isGM : !owns(user, payer)) return say("Stop.notYours");
  if (isHelp && (payer.uuid === roller.uuid || payer.type !== "character" || !POOLS.includes(pool))) return say("Stop.notYours");

  const { effortLevel, pools, tags, tyche } = payer.system;
  const { value: points, edge } = pools[pool];
  const { problem, ...plan } = planPurchase(card, request, { effortLevel, edge, points, tyche: tyche.value, tags, ...getTotals() });
  const poolName = say(`Pool.${pool}`);
  if (problem) return say(`Stop.${problem}`, { ...plan, pool: poolName });

  if (plan.weal || plan.woe) {
    const shortage = await applyChange({ add: { weal: plan.weal, woe: plan.woe } }, true);
    if (shortage) return shortage;
  }
  if (plan.points) await payer.update({ [`system.pools.${pool}.value`]: points + plan.points });
  if (plan.tyche) await payer.update({ "system.tyche.value": tyche.value + plan.tyche });

  if (plan.burn) await payer.update({ [`system.tags.${plan.burn}.burned`]: true });

  const next = plan.card;
  const changes = {};
  next.costs.push(...costNotes(request, plan, card, payer, poolName));
  if (plan.points && points + plan.points === 0) {
    next.dry.push(dryNote(payer.name, pool));
    (next.dryOwed ??= []).push({ actor: payer.uuid, pool });
  }
  if (plan.reroll) {
    const bonusDice = card.dice.others.length - 1;
    const { rolls, dice } = await rollDice({ bonusDice, modifier: card.modifier, risky: card.risky }, { allowInteractive: false });
    next.dice = dice;
    changes.rolls = rolls.map(roll => JSON.stringify(roll));
  }
  await message.update({ ...changes, ...await cardData(next) });
  return null;
}

/** Put a running-dry status on the character's sheet, once for each time a pool ran dry. */
async function recordDry(message, card, request, user) {
  const owed = card.dryOwed?.[request.index];
  const actor = owed && fromUuidSync(owed.actor);
  if (!actor) return say("Stop.closed");
  if (!owns(user, actor)) return say("Stop.notYours");
  const { status, statuses } = addRunningDry(actor._source.system.statuses, owed.pool, request);
  await actor.update({ "system.statuses": statuses });
  const next = structuredClone(card);
  // The reminder goes too. Cards from version 0.4.0 can have older reminders in front of it.
  next.dry.splice(next.dry.length - next.dryOwed.length + request.index, 1);
  next.dryOwed.splice(request.index, 1);
  next.costs.push(say("Paid.dry", { name: actor.name, status: statusName(status) }));
  await message.update(await cardData(next));
  return null;
}

/** The line the card shows for what was just paid. Stating a complication costs nothing, so it has no line. */
function costNotes(request, plan, card, payer, pool) {
  if (request.step === "state") return [];
  const reason = String(request.reason ?? "").trim();
  const { total } = resolveCard(card);
  const key = request.step === "invoke" ? (plan.reroll ? "reroll" : "invoke") : request.step;
  const note = say(`Paid.${key}`, {
    name: payer.name, pool, total, points: -plan.points, woe: Math.abs(plan.woe), weal: Math.abs(plan.weal), amount: request.amount,
    tag: plan.burn ? payer.system.tags[plan.burn].name : "",
    severity: request.step === "reduce" ? complicationName(card, request.index) : ""
  });
  return [reason ? `${note} (${reason})` : note];
}
