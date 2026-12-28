// Opens the roll window, pays for bonus dice, rolls and posts the result to chat.
import { cardData, dryNote, rollDice } from "./card.mjs";
import { POOLS, SKILLS, TAGS } from "./data-models.mjs";
import { statusName, statusValue } from "./lists.mjs";
import { BONUS_SOURCES, DIFFICULTIES, MAX_BONUS_DICE, effortCost, findShortage, sharedCost } from "./roll-rules.mjs";
import { SCENE_CHANGED, getScene } from "./scene-list.mjs";
import { changeTotals, getTotals, TOTALS_CHANGED } from "./shared-totals.mjs";
import { levelOf, pickModifiers } from "./track-rules.mjs";
import { say, signed } from "./words.mjs";

const TEMPLATES = "systems/syntyche-2d12/templates";
/** The most tags that can add Power to one roll (Core Rules §3.4). */
export const MAX_TAGS = 2;
const { renderTemplate } = foundry.applications.handlebars;

/** Read a whole number from the roll window, kept between two limits. An empty box counts as 0. */
export const whole = (value, min, max) => Math.min(max, Math.max(min, Math.trunc(Number(value) || 0)));

/** Ask for the roll's details, pay for its bonus dice, then roll. Nothing happens if the player closes the window. */
export async function rollSkill(actor, skill) {
  const answers = await askForRoll(actor, skill);
  if (!answers) return;
  const bonus = countBonusDice(answers);
  const problem = findProblem(actor, bonus, answers);
  if (problem) return void ui.notifications.warn(problem);
  if (await payForBonusDice(actor, bonus, answers)) await makeRoll(actor, skill, answers, bonus);
}

/** Say why the roll can't go ahead, or return null. */
function findProblem(actor, bonus, { pool, secondDie }) {
  const { effortLevel, pools } = actor.system;
  const shortage = findShortage({
    bonus, effortLevel, secondDie, edge: pools[pool].edge, points: pools[pool].value, weal: getTotals().weal
  });
  if (shortage) return say(`Shortage.${shortage.reason}`, { ...shortage, pool: say(`Pool.${pool}`) });
  if ((bonus.weal || bonus.woe) && !game.users.activeGM) return say("Totals.NoGM");
  return null;
}

/** Take the points for Effort, Weal and Woe dice. Returns false if they couldn't be paid. */
async function payForBonusDice(actor, bonus, { pool, secondDie }) {
  const { weal, woe } = sharedCost(bonus, secondDie);
  if ((bonus.weal || bonus.woe) && !await changeTotals({ add: { weal: -weal, woe } })) return false;
  const { value, edge } = actor.system.pools[pool];
  const effort = effortCost(edge) * bonus.effort;
  if (effort) await actor.update({ [`system.pools.${pool}.value`]: value - effort });
  return true;
}

async function askForRoll(actor, skill) {
  const content = document.createElement("div");
  content.innerHTML = await renderTemplate(`${TEMPLATES}/roll-window.hbs`, {
    difficulties: Object.entries(DIFFICULTIES).map(([id, target]) => ({
      target, label: `${say(`Difficulty.${id}`)} ${target}`, selected: id === "standard"
    })),
    pools: POOLS.map(id => ({
      id,
      label: say("Roll.PoolChoice", { pool: say(`Pool.${id}`), cost: effortCost(actor.system.pools[id].edge), points: actor.system.pools[id].value }),
      selected: id === SKILLS[skill]
    })),
    sources: Object.entries(BONUS_SOURCES).map(([id, most]) => ({
      label: say(`Bonus.${id}`), hint: say(`BonusHint.${id}`),
      boxes: Array.from({ length: most }, (_, index) => `${id}${index + 1}`)
    })),
    ...modifierChoices(actor),
    tags: TAGS.map(id => ({ id, ...actor.system.tags[id] })).filter(tag => tag.name)
  });

  let refresh = () => {};
  const watching = [TOTALS_CHANGED, SCENE_CHANGED, "updateActor"].map(name => [name, Hooks.on(name, () => refresh())]);
  const answers = await foundry.applications.api.DialogV2.input({
    classes: ["syntyche"],
    window: { title: say("Roll.Title", { skill: say(`Skill.${skill}`), rating: signed(actor.system.skills[skill]) }) },
    position: { width: 460 },
    content,
    ok: { action: "ok", label: say("Roll.Button"), icon: "fa-solid fa-dice" },
    rejectClose: false,
    render: (event, dialog) => {
      const checks = [watchBonusDice(dialog.element, actor), watchModifiers(dialog.element, actor), watchTags(dialog.element)];
      refresh = () => checks.forEach(check => check());
      refresh();
    }
  });
  for (const [name, id] of watching) Hooks.off(name, id);
  return answers;
}

/**
 * Once two bonus dice are ticked, lock the boxes that are left. For one Weal die and one Woe die, ask which pays 2. If
 * the ticked dice can't be paid for, say why and lock the Roll button. Returns the function that checks again.
 */
function watchBonusDice(element, actor) {
  const boxes = [...element.querySelectorAll(".bonus-dice input")];
  const pool = element.querySelector("[name=pool]");
  const secondDie = element.querySelector("[name=secondDie]");
  const message = element.querySelector(".problem");
  const button = element.querySelector("[data-action=ok]");
  const update = () => {
    const full = boxes.filter(box => box.checked).length >= MAX_BONUS_DICE;
    for (const box of boxes) box.disabled = full && !box.checked;
    const bonus = countBonusDice(Object.fromEntries(boxes.map(box => [box.name, box.checked])));
    secondDie.closest(".row").hidden = !(bonus.weal && bonus.woe);
    const problem = findProblem(actor, bonus, { pool: pool.value, secondDie: secondDie.value });
    message.textContent = problem ?? "";
    message.hidden = !problem;
    if (button) button.disabled = !!problem;
  };
  for (const input of [...boxes, pool, secondDie]) input.addEventListener("change", update);
  return update;
}

/** Show which statuses and Conditions count. Returns the function that works them out again. */
export function watchModifiers(element, actor) {
  const inputs = [...element.querySelectorAll("[name^=status-], [name^=condition-]")];
  const line = element.querySelector(".counted");
  const update = () => {
    const answers = Object.fromEntries(inputs.map(input => [input.name, input.type === "checkbox" ? input.checked : input.value]));
    const counted = countModifiers(actor, answers).map(({ name, value }) => `${name} ${signed(value)}`);
    line.textContent = counted.length ? say("Roll.Counted", { list: counted.join(", ") }) : "";
  };
  for (const input of inputs) input.addEventListener("change", update);
  return update;
}

/** Once two tags count, lock the boxes that are left. Burned tags are always locked. An adversary has no box for other tags. */
export function watchTags(element) {
  const boxes = [...element.querySelectorAll(".tag-choices [type=checkbox]:not([disabled])")];
  const other = element.querySelector("[name=otherTags]");
  const update = () => {
    const full = boxes.filter(box => box.checked).length + whole(other?.value, 0, MAX_TAGS) >= MAX_TAGS;
    for (const box of boxes) box.disabled = full && !box.checked;
  };
  for (const input of [...boxes, other].filter(Boolean)) input.addEventListener("change", update);
  return update;
}

/** The highest helpful and harmful status, then the highest helpful and harmful Condition, from those the player chose. */
export function countModifiers(actor, answers) {
  const statuses = actor.system.statuses.filter(({ id }) => answers[`status-${id}`]).map(status => ({ name: status.name, value: statusValue(status) }));
  const signs = { helps: 1, hinders: -1 };
  const conditions = getScene().conditions.map(({ id, name, marks }) => ({ name, value: levelOf(marks) * (signs[answers[`condition-${id}`]] ?? 0) }));
  return [...pickModifiers(statuses), ...pickModifiers(conditions)];
}

/** The statuses and Conditions a roll window lists. */
export function modifierChoices(actor) {
  return {
    statuses: actor.system.statuses.map(status => ({ id: status.id, label: statusName(status), scope: status.scope })),
    conditions: getScene().conditions.map(({ id, name, marks, scope }) => ({ id, label: `${name} ${levelOf(marks)}`, scope }))
  };
}

/** Post a card to chat, following the player's chat setting. "ic" is for speech, so a card made in that mode is public. */
export async function postCard(actor, data) {
  const ChatMessage = getDocumentClass("ChatMessage");
  const mode = game.settings.get("core", "messageMode");
  await ChatMessage.create({ speaker: ChatMessage.getSpeaker({ actor }), ...data }, { messageMode: mode === "ic" ? "public" : mode });
}

async function makeRoll(actor, skill, answers, bonus) {
  const modifiers = [
    [say(`Skill.${skill}`), actor.system.skills[skill]],
    ...countModifiers(actor, answers).map(({ name, value }) => [name, value]),
    [say("Roll.OtherModifier"), whole(answers.otherModifier, -99, 99)]
  ];
  const modifier = modifiers.reduce((total, [, value]) => total + value, 0);
  const bonusDice = Object.values(bonus).reduce((total, dice) => total + dice, 0);
  const risky = whole(answers.risky, 0, 3);
  const { rolls, dice } = await rollDice({ bonusDice, modifier, risky });

  const difficulty = Number(answers.difficulty);
  const tagsUsed = TAGS.filter(id => answers[id] && actor.system.tags[id].name && !actor.system.tags[id].burned).slice(0, MAX_TAGS);
  const dry = runsDry(bonus, actor, answers.pool);
  const card = {
    actor: actor.uuid,
    heading: say("Card.Heading", { skill: say(`Skill.${skill}`), difficulty }),
    difficulty, risky, modifier, bonus, dice,
    tags: Math.min(MAX_TAGS, tagsUsed.length + whole(answers.otherTags, 0, MAX_TAGS)),
    tagsUsed, // These can't also be burned on this roll.
    tagNames: tagsUsed.map(id => actor.system.tags[id].name).join(", "),
    modifiers: modifiers.filter(([, value], index) => index === 0 || value).map(([label, value]) => `${label} ${signed(value)}`),
    pool: answers.pool,
    costs: bonusDiceCosts(bonus, actor, answers),
    dry: dry ? [dryNote(actor.name, answers.pool)] : [],
    dryOwed: dry ? [{ actor: actor.uuid, pool: answers.pool }] : [], // Running-dry statuses still to record.
    helpers: 0, // Bonus dice from Help that allies have paid for.
    invokes: 0, // Times an Invoke has added +2.
    complications: [],
    power: { effort: 0, weal: 0, burned: 0 }, // Power bought after the roll, or gained by burning tags.
    banked: null // Power turned into Weal. Any number here means the card is finished.
  };

  await postCard(actor, { ...await cardData(card), rolls, sound: CONFIG.sounds.dice });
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

/** Say what was paid for each bonus die. An ally pays for Help from the chat card. */
function bonusDiceCosts(bonus, actor, { pool, secondDie }) {
  const each = effortCost(actor.system.pools[pool].edge);
  const { weal, woe } = sharedCost(bonus, secondDie);
  const costs = {
    effort: { points: each * bonus.effort, pool: say(`Pool.${pool}`) },
    weal: { points: weal },
    woe: { points: woe },
    specialisation: {}
  };
  return Object.keys(bonus).filter(id => bonus[id] && costs[id]).map(id => say(`Cost.${id}`, { dice: bonus[id], ...costs[id] }));
}

/** Spending a pool's last points on Effort makes the character run dry (Core Rules §6.1). */
function runsDry(bonus, actor, pool) {
  const { value, edge } = actor.system.pools[pool];
  const spent = effortCost(edge) * bonus.effort;
  return spent > 0 && value === 0;
}
