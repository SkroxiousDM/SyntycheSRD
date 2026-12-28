// The Fill in window: sets an adversary's numbers from its Rank and Role, after showing the GM what will change.
import { NO_FEINT, RANKS, RATINGS, ROLES, planFill, weakChoices } from "./adversary-rules.mjs";
import { say, signed } from "./words.mjs";

const { renderTemplate } = foundry.applications.handlebars;

export async function fillCard(actor) {
  const { rank, role } = actor.system;
  if (!rank || !role) return;
  const answers = await askFill(actor, rank, role);
  if (!answers) return;
  const plan = planFill({ rank, role, best: answers.best, weak: answers.weak });
  const update = { "system.threat": plan.threat, "system.ratings": plan.ratings, "system.roleTrait": plan.roleTrait };
  if (rank === "minionGroup") {
    const bodies = readBodies(answers.bodies);
    update["system.bodies"] = { value: bodies, max: bodies };
  } else update["system.shrugs"] = { value: plan.shrugs, max: plan.shrugs };
  await actor.update(update);
}

const readBodies = value => Math.max(1, Math.trunc(Number(value)) || 1);
const left = ({ value, max }) => say("Fill.Left", { value, max });
const rating = value => (value === null ? say("Fill.None") : signed(value));

/** List what will change, in words. Shrugs or Bodies already used up come back. */
export function describeFill(system, plan, bodies) {
  const isGroup = system.rank === "minionGroup";
  const count = isGroup ? bodies : plan.shrugs;
  const lines = [
    [say("Adversary.Threat"), system.threat, plan.threat],
    [say(isGroup ? "Adversary.Bodies" : "Adversary.Shrugs"), left(isGroup ? system.bodies : system.shrugs), left({ value: count, max: count })],
    ...RATINGS.map(id => [say(`Rating.${id}`), rating(system.ratings[id]), rating(plan.ratings[id])]),
    [say("Adversary.RoleTrait"), system.roleTrait || say("Fill.None"), plan.roleTrait]
  ];
  return lines.filter(([, before, after]) => before !== after).map(([field, before, after]) => say("Fill.Change", { field, before, after }));
}

async function askFill(actor, rank, role) {
  const { system } = actor;
  const { best } = ROLES[role];
  const content = document.createElement("div");
  content.innerHTML = await renderTemplate("systems/syntyche-2d12/templates/fill-window.hbs", {
    reminder: say("Fill.Reminder", { rank: say(`Rank.${rank}`), weaknesses: RANKS[rank].weaknesses, specials: RANKS[rank].specials }),
    bests: best.map(id => ({ id, label: say(`Rating.${id}`) })),
    isGroup: rank === "minionGroup",
    bodies: system.bodies.max || 4
  });
  return foundry.applications.api.DialogV2.input({
    classes: ["syntyche"],
    window: { title: say("Fill.Title", { rank: say(`Rank.${rank}`), role: say(`Role.${role}`) }) },
    position: { width: 460 },
    content,
    ok: { action: "ok", label: say("Fill.Button") },
    rejectClose: false,
    render: (event, dialog) => watchChoices(dialog.element, system, role)
  });
}

/** Keep the Weak choices and the list of changes in step with the window. */
function watchChoices(element, system, role) {
  const best = element.querySelector("[name=best]");
  const weak = element.querySelector("[name=weak]");
  const bodies = element.querySelector("[name=bodies]");
  const list = element.querySelector(".changes");
  const row = text => Object.assign(document.createElement("li"), { textContent: text });
  const showChanges = () => {
    const changes = describeFill(system, planFill({ rank: system.rank, role, best: best.value, weak: weak.value }), readBodies(bodies?.value));
    list.replaceChildren(...(changes.length ? changes : [say("Fill.Same")]).map(row));
  };
  const showWeak = () => {
    const ids = weakChoices(best.value);
    const chosen = ids.includes(weak.value) ? weak.value : system.kind === "Beast" && ids.includes(NO_FEINT) ? NO_FEINT : ids[0];
    weak.replaceChildren(...ids.map(id => new Option(say(id === NO_FEINT ? "Fill.NoFeint" : `Rating.${id}`), id, false, id === chosen)));
    showChanges();
  };
  best.addEventListener("change", showWeak);
  weak.addEventListener("change", showChanges);
  bodies?.addEventListener("change", showChanges);
  showWeak();
}
