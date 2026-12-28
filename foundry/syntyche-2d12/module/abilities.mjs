// Shows Playbook and Focus abilities, and runs the window for choosing them.
import { say } from "./words.mjs";

const { renderTemplate } = foundry.applications.handlebars;

export const ABILITY_TEMPLATE = "systems/syntyche-2d12/templates/ability.hbs";

/** The character's Descriptor, Playbook and Focus, if they were dragged onto the sheet. */
export function heldEntries(actor) {
  const find = type => actor.items.find(item => item.type === type);
  return { descriptor: find("descriptor"), playbook: find("playbook"), focus: find("focus") };
}

/** What templates/ability.hbs shows. PLAYTEST notes are for the GM only. */
export function abilityView(ability, type) {
  const tier = ability.capstone ? "capstone" : type === "focus" ? `tier${ability.tier[0]}` : ability.major ? "major" : "";
  return {
    ...ability,
    title: `${ability.capstone ? "◆ " : ability.major ? "★ " : ""}${ability.name}`,
    tierLabel: tier && say(`Tier.${tier}`),
    moduleLabel: ability.modules.length ? say("Ability.Mentions", { modules: ability.modules.join(", ") }) : "",
    gmNotes: game.user.isGM ? ability.gmNotes : []
  };
}

/** The abilities the character has, in the book's order. */
export function chosenAbilities(actor) {
  const { playbook, focus } = heldEntries(actor);
  return [playbook, focus].filter(Boolean).flatMap(entry =>
    entry.system.abilities.filter(ability => actor.system.abilities.includes(ability.id))
      .map(ability => ({ ...abilityView(ability, entry.type), from: entry.name })));
}

/** Let the player tick the abilities the character has. */
export async function chooseAbilities(actor) {
  const { playbook, focus } = heldEntries(actor);
  const entries = [playbook, focus].filter(Boolean);
  if (!entries.length) return ui.notifications.warn(say("Ability.NoEntries"));
  const content = document.createElement("div");
  content.innerHTML = await renderTemplate("systems/syntyche-2d12/templates/ability-window.hbs", {
    refresh: say("Ability.RefreshNow", { refresh: actor.system.tyche.refresh }),
    entries: entries.map(entry => ({
      name: entry.name,
      hint: say(`Ability.hint.${entry.type}`),
      abilities: entry.system.abilities.map(ability => ({ ...abilityView(ability, entry.type), chosen: actor.system.abilities.includes(ability.id) }))
    }))
  });
  const answers = await foundry.applications.api.DialogV2.input({
    classes: ["syntyche"],
    window: { title: say("Ability.Title", { name: actor.name }) },
    position: { width: 560 },
    content,
    ok: { label: say("List.Save") },
    rejectClose: false
  });
  if (!answers) return;
  const listed = entries.flatMap(entry => entry.system.abilities.map(ability => ability.id));
  return actor.update({ "system.abilities": listed.filter(id => answers[id]) });
}
