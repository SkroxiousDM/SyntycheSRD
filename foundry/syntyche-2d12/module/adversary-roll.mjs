// Rolls an adversary's rating. The GM pays Woe for bonus dice, and the card goes to chat.
import { POWER_TAGS } from "./adversary-model.mjs";
import { MAX_DICE, findDiceProblem, versusOutcomes } from "./adversary-rules.mjs";
import { rollDice } from "./card.mjs";
import { MAX_TAGS, countModifiers, modifierChoices, postCard, watchModifiers, watchTags, whole } from "./roll.mjs";
import { DIFFICULTIES, resolveRoll } from "./roll-rules.mjs";
import { SCENE_CHANGED } from "./scene-list.mjs";
import { TOTALS_CHANGED, changeTotals, getTotals } from "./shared-totals.mjs";
import { say, signed } from "./words.mjs";

const TEMPLATES = "systems/syntyche-2d12/templates";
const VERSUS = "versus";
const { renderTemplate } = foundry.applications.handlebars;

/** Ask for the roll's details, pay for its bonus dice, then roll. Nothing happens if the GM closes the window. */
export async function rollRating(actor, id) {
  if (actor.system.ratings[id] === null) return void ui.notifications.warn(say("Adversary.NoRating", { rating: say(`Rating.${id}`) }));
  const answers = await askForRoll(actor, id);
  if (!answers) return;
  const dice = readDice(answers);
  const problem = findProblem(dice);
  if (problem) return void ui.notifications.warn(problem);
  if (dice.bought && !await changeTotals({ add: { woe: -dice.bought } })) return;
  await makeRoll(actor, id, answers, dice);
}

const readDice = answers => ({ bought: whole(answers.bought, 0, MAX_DICE), free: whole(answers.free, 0, MAX_DICE) });

/** Say why the roll can't go ahead, or return null. */
function findProblem(dice) {
  const problem = findDiceProblem({ ...dice, woe: getTotals().woe });
  return problem && say(`Adversary.${problem.reason}`, problem);
}

async function askForRoll(actor, id) {
  const { ratings, powerTags, otherNote } = actor.system;
  const content = document.createElement("div");
  content.innerHTML = await renderTemplate(`${TEMPLATES}/adversary-roll-window.hbs`, {
    versus: VERSUS,
    note: id === "other" ? otherNote : "",
    difficulties: Object.entries(DIFFICULTIES).map(([key, target]) => ({
      target, label: `${say(`Difficulty.${key}`)} ${target}`, selected: key === "standard"
    })),
    ...modifierChoices(actor),
    tags: POWER_TAGS.map(tag => ({ id: tag, ...powerTags[tag] })).filter(tag => tag.name)
  });

  let refresh = () => {};
  const watching = [TOTALS_CHANGED, SCENE_CHANGED, "updateActor"].map(name => [name, Hooks.on(name, () => refresh())]);
  const answers = await foundry.applications.api.DialogV2.input({
    classes: ["syntyche"],
    window: { title: `${actor.name}: ${say("Roll.Title", { skill: say(`Rating.${id}`), rating: signed(ratings[id]) })}` },
    position: { width: 460 },
    content,
    ok: { action: "ok", label: say("Roll.Button"), icon: "fa-solid fa-dice" },
    rejectClose: false,
    render: (event, dialog) => {
      const checks = [watchDice(dialog.element), watchModifiers(dialog.element, actor), watchTags(dialog.element)];
      refresh = () => checks.forEach(check => check());
      refresh();
    }
  });
  for (const [name, hook] of watching) Hooks.off(name, hook);
  return answers;
}

/** Say if there are too many dice or too little Woe, and lock the Roll button. Returns the function that checks again. */
function watchDice(element) {
  const inputs = [...element.querySelectorAll("[name=bought], [name=free]")];
  const message = element.querySelector(".problem");
  const button = element.querySelector("[data-action=ok]");
  const update = () => {
    const problem = findProblem(readDice(Object.fromEntries(inputs.map(input => [input.name, input.value]))));
    message.textContent = problem ?? "";
    message.hidden = !problem;
    if (button) button.disabled = !!problem;
    element.querySelector(".woe-left").textContent = say("Adversary.WoeLeft", { woe: getTotals().woe });
  };
  for (const input of inputs) input.addEventListener("change", update);
  return update;
}

async function makeRoll(actor, id, answers, { bought, free }) {
  const { ratings, powerTags } = actor.system;
  const label = say(`Rating.${id}`);
  const modifiers = [
    [label, ratings[id]],
    ...countModifiers(actor, answers).map(({ name, value }) => [name, value]),
    [say("Roll.OtherModifier"), whole(answers.otherModifier, -99, 99)]
  ];
  const modifier = modifiers.reduce((total, [, value]) => total + value, 0);
  const { rolls, dice } = await rollDice({ bonusDice: bought + free, modifier, risky: 0 });
  const [other, ...dropped] = [...dice.others].sort((a, b) => b - a);
  const roll = { complication: dice.complication, other, total: dice.complication + other + modifier };
  // Players may not have found these tags yet, so the card counts them and doesn't name them.
  const tags = POWER_TAGS.filter(tag => answers[tag] && powerTags[tag].name && !powerTags[tag].suppressed).slice(0, MAX_TAGS).length;

  const versus = answers.difficulty === VERSUS;
  const difficulty = Number(answers.difficulty);
  const paid = [bought && say("Adversary.PaidDice", { dice: bought, woe: bought }), free && say("Adversary.FreeDice", { dice: free })].filter(Boolean);
  const content = await renderTemplate(`${TEMPLATES}/adversary-card.hbs`, {
    ...roll, dropped, paid,
    heading: say(versus ? "Adversary.VersusHeading" : "Card.Heading", { skill: label, difficulty }),
    modifiers: modifiers.filter(([, value], index) => index === 0 || value).map(([name, value]) => `${name} ${signed(value)}`),
    ...(versus ? versusResult(roll, tags) : fixedResult({ ...roll, difficulty, tags }))
  });
  await postCard(actor, { content, rolls, sound: CONFIG.sounds.dice });
}

/** The outcome and Power against a Difficulty. */
function fixedResult(roll) {
  const { success, outcome, power, totalPower } = resolveRoll(roll);
  return {
    success, totalPower,
    outcomeLabel: say(`Outcome.${outcome}`),
    powerParts: Object.entries(power).filter(([, value]) => value).map(([id, value]) => say(`Power.${id}`, { value })).join(", ")
  };
}

/** What the roll would mean, because the other side's total isn't known here. */
function versusResult(roll, tags) {
  const { win, loss } = versusOutcomes(roll);
  const power = 1 + tags + (win === "criticalSuccess" ? 1 : 0);
  return { versus: { win: say("Adversary.Win", { outcome: say(`Outcome.${win}`), power }), loss: say("Adversary.Loss", { outcome: say(`Outcome.${loss}`) }), tie: say("Adversary.Tie") } };
}
