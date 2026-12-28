// Opens the roll window, rolls the dice and posts the result to chat.
import { POOLS, SKILLS } from "./data-models.mjs";
import { BONUS_SOURCES, DIFFICULTIES, MAX_BONUS_DICE, effortCost, resolveRoll, wealCost } from "./roll-rules.mjs";

const TEMPLATES = "systems/syntyche-2d12/templates";
const { renderTemplate } = foundry.applications.handlebars;

const say = (key, data) => game.i18n.format(`SYNTYCHE.${key}`, data ?? {});
const signed = number => (number < 0 ? `−${-number}` : `+${number}`);

/** Read a whole number from the roll window, kept between two limits. An empty box counts as 0. */
const whole = (value, min, max) => Math.min(max, Math.max(min, Math.trunc(Number(value) || 0)));

/** Ask for the roll's details, then roll. Nothing happens if the player closes the window. */
export async function rollSkill(actor, skill) {
  const answers = await askForRoll(actor, skill);
  if (answers) await makeRoll(actor, skill, answers);
}

async function askForRoll(actor, skill) {
  const content = document.createElement("div");
  content.innerHTML = await renderTemplate(`${TEMPLATES}/roll-window.hbs`, {
    difficulties: Object.entries(DIFFICULTIES).map(([id, target]) => ({
      target, label: `${say(`Difficulty.${id}`)} ${target}`, selected: id === "standard"
    })),
    pools: POOLS.map(id => ({
      id,
      label: say("Roll.PoolChoice", { pool: say(`Pool.${id}`), cost: effortCost(actor.system.pools[id].edge) }),
      selected: id === SKILLS[skill]
    })),
    sources: Object.entries(BONUS_SOURCES).map(([id, most]) => ({
      label: say(`Bonus.${id}`), hint: say(`BonusHint.${id}`),
      boxes: Array.from({ length: most }, (_, index) => `${id}${index + 1}`)
    }))
  });

  return foundry.applications.api.DialogV2.input({
    classes: ["syntyche"],
    window: { title: say("Roll.Title", { skill: say(`Skill.${skill}`), rating: signed(actor.system.skills[skill]) }) },
    position: { width: 460 },
    content,
    ok: { label: say("Roll.Button"), icon: "fa-solid fa-dice" },
    rejectClose: false,
    render: (event, dialog) => limitBonusDice(dialog.element)
  });
}

/** Once two bonus dice are ticked, lock the boxes that are left. */
function limitBonusDice(element) {
  const boxes = [...element.querySelectorAll(".bonus-dice input")];
  const update = () => {
    const full = boxes.filter(box => box.checked).length >= MAX_BONUS_DICE;
    for (const box of boxes) box.disabled = full && !box.checked;
  };
  for (const box of boxes) box.addEventListener("change", update);
}

async function makeRoll(actor, skill, answers) {
  const modifiers = [
    [say(`Skill.${skill}`), actor.system.skills[skill]],
    [say("Roll.HelpfulStatus"), whole(answers.statusHelpful, 0, 6)],
    [say("Roll.HarmfulStatus"), -whole(answers.statusHarmful, 0, 6)],
    [say("Roll.HelpfulCondition"), whole(answers.conditionHelpful, 0, 6)],
    [say("Roll.HarmfulCondition"), -whole(answers.conditionHarmful, 0, 6)],
    [say("Roll.OtherModifier"), whole(answers.otherModifier, -99, 99)]
  ];
  const sum = modifiers.reduce((total, [, value]) => total + value, 0);

  const bonus = countBonusDice(answers);
  const bonusDice = Object.values(bonus).reduce((total, dice) => total + dice, 0);
  const modifier = sum ? ` ${sum < 0 ? "-" : "+"} ${Math.abs(sum)}` : "";
  // The Complication die is always kept. Only the highest of the others is.
  const roll = await new Roll(`1d12[${say("Card.ComplicationDie")}] + ${1 + bonusDice}d12kh1[${say("Card.ActionDice")}]${modifier}`).evaluate();
  const [complicationDie, actionDice] = roll.dice;

  const risky = whole(answers.risky, 0, 3);
  const riskRoll = risky ? await new Roll(`1d12[${say("Card.RiskDie")}]`).evaluate() : null;

  const difficulty = Number(answers.difficulty);
  const result = resolveRoll({
    complication: complicationDie.total,
    other: actionDice.total,
    total: roll.total,
    difficulty,
    tags: whole(answers.tags, 0, 2)
  });

  const content = await renderTemplate(`${TEMPLATES}/roll-card.hbs`, {
    ...result,
    heading: say("Card.Heading", { skill: say(`Skill.${skill}`), difficulty }),
    complication: complicationDie.total,
    other: actionDice.total,
    dropped: actionDice.results.filter(die => !die.active).map(die => die.result),
    modifiers: modifiers.filter(([, value], index) => index === 0 || value).map(([label, value]) => `${label} ${signed(value)}`),
    total: roll.total,
    outcomeLabel: say(`Outcome.${result.outcome}`),
    outcomeHint: say(`OutcomeHint.${result.outcome}`),
    powerParts: Object.entries(result.power).filter(([, value]) => value).map(([id, value]) => say(`Power.${id}`, { value })),
    costs: bonusDiceCosts(bonus, actor, answers.pool),
    risk: riskRoll && say(riskRoll.total <= risky ? "Card.RiskTriggered" : "Card.RiskSafe", { rating: risky, die: riskRoll.total })
  });

  const ChatMessage = getDocumentClass("ChatMessage");
  const mode = game.settings.get("core", "messageMode");
  await ChatMessage.create({
    speaker: ChatMessage.getSpeaker({ actor }),
    content,
    rolls: riskRoll ? [roll, riskRoll] : [roll],
    sound: CONFIG.sounds.dice
  }, { messageMode: mode === "ic" ? "public" : mode }); // "ic" is for speech, so a roll made in that mode is public.
}

/** Count the ticked boxes for each source, never going past two dice. */
function countBonusDice(answers) {
  let left = MAX_BONUS_DICE;
  const bonus = {};
  for (const [id, most] of Object.entries(BONUS_SOURCES)) {
    let dice = 0;
    for (let box = 1; box <= most; box++) if (answers[`${id}${box}`]) dice++;
    bonus[id] = Math.min(dice, left);
    left -= bonus[id];
  }
  return bonus;
}

/** Say what each bonus die costs. The player pays by hand for now. */
function bonusDiceCosts(bonus, actor, pool) {
  const each = effortCost(actor.system.pools[pool].edge);
  const costs = {
    effort: { points: each * bonus.effort, pool: say(`Pool.${pool}`) },
    weal: { points: wealCost(bonus.weal) },
    woe: { points: wealCost(bonus.woe) },
    help: {},
    specialisation: {}
  };
  return Object.keys(bonus).filter(id => bonus[id]).map(id => say(`Cost.${id}`, { dice: bonus[id], ...costs[id] }));
}
