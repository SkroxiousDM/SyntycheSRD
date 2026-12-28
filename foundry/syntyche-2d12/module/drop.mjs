// Adds a Descriptor, Playbook or Focus to a character. The player sees the changes and makes any choices first.
import { heldEntries } from "./abilities.mjs";
import { DOMAIN, PLAYBOOK_TAGS, planEntry, tagNames } from "./drop-rules.mjs";
import { say } from "./words.mjs";

const { renderTemplate } = foundry.applications.handlebars;

/** Returns the entry saved on the character, or null if the player cancels. */
export async function addEntry(actor, item) {
  const { _id, folder, sort, ownership, ...entry } = item.toObject();
  const choices = await askChoices(actor, entry);
  if (!choices) return null;
  // Work it out again, because the sheet may have changed while the window was open.
  const held = heldEntries(actor);
  const { update, noRoom } = planEntry(actor._source.system, held, entry, choices);
  const [saved] = await actor.createEmbeddedDocuments("Item", [entry]);
  if (!saved) return null;
  if (held[entry.type]) await actor.deleteEmbeddedDocuments("Item", [held[entry.type].id]);
  await actor.update(update);
  if (noRoom.length) ui.notifications.warn(say("Drop.NoRoom", { tags: noRoom.join(", ") }), { permanent: true });
  return saved;
}

const currentDomain = names => names.find(name => name.startsWith(DOMAIN))?.slice(DOMAIN.length) ?? "";

/** List what will change, in words. */
function describeChanges(actor, held, entry) {
  const { system } = actor._source;
  // Count what the window starts with ticked: tags and a Domain the character already has.
  const names = tagNames(system.tags);
  const tags = entry.system.tags.map(tag => tag.name).filter(name => names.includes(name));
  const plan = planEntry(system, held, entry, { tags, domain: entry.system.coreFeature ? currentDomain(names) : "" });
  const list = words => words.join(", ");
  const abilityNames = ids => list((held[entry.type]?.system.abilities ?? []).filter(ability => ids.includes(ability.id)).map(ability => ability.name));
  const free = entry.type === "focus" ? entry.system.abilities.filter(ability => ability.tier === "1") : [];
  const isPlaybook = entry.type === "playbook";
  return {
    changes: [
      system[entry.type] && system[entry.type] !== entry.name
        ? say("Drop.Replaces", { type: say(`Sentence.${entry.type}`), old: system[entry.type], name: entry.name })
        : say("Drop.Sets", { type: say(`Sentence.${entry.type}`), name: entry.name }),
      !isPlaybook && plan.added.length && say("Drop.AddsTags", { tags: list(plan.added) }),
      plan.removed.length && say("Drop.RemovesTags", { tags: list(plan.removed) }),
      free.length && say("Drop.AddsAbility", { ability: list(free.map(ability => ability.name)) }),
      plan.lostAbilities.length && say("Drop.RemovesAbilities", { abilities: abilityNames(plan.lostAbilities) }),
      !isPlaybook && plan.noRoom.length && say("Drop.NoRoom", { tags: list(plan.noRoom) })
    ].filter(Boolean),
    pools: Object.entries(plan.pools).filter(([id, pool]) => pool.max !== system.pools[id].max || pool.value !== system.pools[id].value)
      .map(([id, pool]) => say("Drop.Pool", { pool: say(`Pool.${id}`), oldValue: system.pools[id].value, oldMax: system.pools[id].max, value: pool.value, max: pool.max }))
  };
}

async function askChoices(actor, entry) {
  const held = heldEntries(actor);
  const isPlaybook = entry.type === "playbook";
  const names = tagNames(actor._source.system.tags);
  const edgeText = ({ note, edge }) => `${note ? `${note}: ` : ""}${Object.entries(edge).filter(([, points]) => points).map(([id, points]) => `${say(`Pool.${id}`)} ${points}`).join(", ")}`;
  const { edgeOptions = [], tags, tagIntro, coreFeature } = entry.system;
  const content = document.createElement("div");
  content.innerHTML = await renderTemplate("systems/syntyche-2d12/templates/drop-window.hbs", {
    ...describeChanges(actor, held, entry),
    canChangePools: entry.type !== "focus",
    poolsLabel: say(isPlaybook ? "Drop.ChangePoolsAndEdge" : "Drop.ChangePools"),
    tags: isPlaybook && tags.map((tag, index) => ({ ...tag, index, chosen: names.includes(tag.name) })),
    tagIntro,
    edges: isPlaybook && edgeOptions.map((option, index) => ({ index, label: edgeText(option) })),
    coreFeature,
    domain: currentDomain(names)
  });
  const answers = await foundry.applications.api.DialogV2.input({
    classes: ["syntyche"],
    window: { title: say("Drop.Title", { name: entry.name }) },
    position: { width: 540 },
    content,
    ok: { action: "ok", label: say("Drop.Button") },
    rejectClose: false,
    render: (event, dialog) => isPlaybook && watchChoices(dialog.element)
  });
  return answers && {
    changePools: Boolean(answers.changePools),
    domain: answers.domain ?? "",
    edge: edgeOptions[answers.edge]?.edge,
    tags: isPlaybook ? tags.filter((tag, index) => answers[`tag${index}`]).map(tag => tag.name) : []
  };
}

/** Keep the button off until the player has ticked two tags and picked an Edge. */
function watchChoices(element) {
  const boxes = [...element.querySelectorAll(".tag-choices input")];
  const edge = element.querySelector("[name=edge]");
  const changePools = element.querySelector("[name=changePools]");
  const update = () => {
    const ticked = boxes.filter(box => box.checked).length;
    for (const box of boxes) box.disabled = !box.checked && ticked >= PLAYBOOK_TAGS;
    edge.disabled = !changePools.checked;
    element.querySelector("[data-action=ok]").disabled = ticked !== PLAYBOOK_TAGS || (changePools.checked && edge.value === "");
  };
  for (const input of [...boxes, edge, changePools]) input.addEventListener("change", update);
  update();
}
