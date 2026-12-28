// An adversary's Specials: adding, editing and removing them, and paying Woe to use one.
import { linkSections } from "./adversary-rules.mjs";
import { postCard } from "./roll.mjs";
import { changeTotals } from "./shared-totals.mjs";
import { say } from "./words.mjs";

const TEMPLATES = "systems/syntyche-2d12/templates";
const { renderTemplate } = foundry.applications.handlebars;

/** A Special's cost, such as "1 Woe per Hired Gun". */
export function costLabel({ cost, costNote }) {
  return [say("Special.Cost", { cost }), costNote].filter(Boolean).join(" ");
}

/** Take the Woe, then post the Special to chat. */
export async function useSpecial(actor, id) {
  const special = actor.system.specials.find(entry => entry.id === id);
  if (!special || (special.cost && !await changeTotals({ add: { woe: -special.cost } }))) return;
  const content = await renderTemplate(`${TEMPLATES}/special-card.hbs`, {
    name: special.name,
    paid: say(special.cost ? "Special.Paid" : "Special.Free", { cost: special.cost }),
    text: linkSections(special.text, special.links)
  });
  await postCard(actor, { content });
}

/** Do what a Special's button asks, then save the list. */
export async function changeSpecials(actor, { change, id }) {
  const read = () => actor._source.system.specials;
  const save = specials => actor.update({ "system.specials": specials });
  const old = read().find(entry => entry.id === id);
  if (change === "add") {
    const special = await askSpecial();
    return special && save([...read(), special]);
  }
  if (!old) return;
  if (change === "edit") {
    const special = await askSpecial(old);
    return special && save(read().map(entry => (entry.id === id ? special : entry)));
  }
  const sure = await foundry.applications.api.DialogV2.confirm({
    classes: ["syntyche"],
    window: { title: say("List.RemoveTitle", { name: old.name }) },
    content: say("List.RemoveHint"),
    rejectClose: false
  });
  return sure && save(read().filter(entry => entry.id !== id));
}

async function askSpecial(old) {
  const content = document.createElement("div");
  content.innerHTML = await renderTemplate(`${TEMPLATES}/special-window.hbs`, { cost: 1, ...old });
  const answers = await foundry.applications.api.DialogV2.input({
    classes: ["syntyche"],
    window: { title: old ? say("List.EditTitle", { name: old.name }) : say("Special.Add") },
    position: { width: 480 },
    content,
    ok: { label: say("List.Save") },
    rejectClose: false
  });
  return answers && readSpecial(answers, old);
}

/** Turn the window's answers into a Special. Editing keeps the links to the book. */
export function readSpecial(answers, old) {
  const trimmed = text => String(text ?? "").trim();
  return {
    id: old?.id ?? foundry.utils.randomID(),
    name: trimmed(answers.name) || say("List.Unnamed"),
    cost: Math.max(0, Math.trunc(Number(answers.cost) || 0)),
    costNote: trimmed(answers.costNote),
    text: trimmed(answers.text),
    links: old?.links ?? []
  };
}
