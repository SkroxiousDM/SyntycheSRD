// The lists of statuses, Situational Conditions and Truths: how their rows look, and what their buttons do.
import { POOLS } from "./data-models.mjs";
import { BOXES, addMark, levelOf, shiftMarks } from "./track-rules.mjs";
import { say, signed } from "./words.mjs";

const { renderTemplate } = foundry.applications.handlebars;

export const LIST_TEMPLATE = "systems/syntyche-2d12/templates/list.hbs";

/** How far a Truth reaches (Core Rules §8.2). */
export const SCALES = ["scene", "site", "region", "campaign"];

/** A status's tier as a modifier: above 0 if it helps, below 0 if it harms. */
export function statusValue({ helpful, marks }) {
  return helpful ? levelOf(marks) : -levelOf(marks);
}

/** A status as the book writes it, such as "wounded −2". */
export function statusName(status) {
  return `${status.name} ${signed(statusValue(status))}`;
}

/** What templates/list.hbs shows. The kind is "status", "condition" or "truth". */
export function listContext(kind, entries, editable) {
  return {
    kind, editable,
    addLabel: say(`List.add.${kind}`),
    empty: say(`List.empty.${kind}`),
    rows: entries.map(entry => {
      const level = levelOf(entry.marks ?? []);
      const notes = [entry.scope, entry.ending && say("List.Ends", { ending: entry.ending }), entry.pool && say("List.FromPool", { pool: say(`Pool.${entry.pool}`) })];
      return {
        id: entry.id,
        title: { status: () => statusName(entry), condition: () => `${entry.name} ${level}`, truth: () => `${entry.name} (${say(`Scale.${entry.scale}`)})` }[kind](),
        notes: notes.filter(Boolean),
        boxes: entry.marks && BOXES.map(box => ({ box, marked: entry.marks.includes(box), label: say(`List.apply.${kind}`, { box }) })),
        warning: level === 6 && !entry.helpful ? say(`List.six.${kind}`) : ""
      };
    })
  };
}

/**
 * Do what a list's button asks, then save the list.
 * @param {object} clicked   The button's data: its change, kind and row id, and for a box its number.
 * @param {Function} read    Returns the list as it is now.
 * @param {Function} save    Saves a new list.
 */
export async function changeList({ change, kind, id, box }, read, save) {
  const find = () => read().find(entry => entry.id === id);
  const replace = entry => save(read().map(old => (old.id === id ? entry : old)));
  const remove = () => save(read().filter(entry => entry.id !== id));
  if (change === "add") {
    const entry = await askEntry(kind);
    return entry && save([...read(), entry]);
  }
  const entry = find();
  if (!entry) return;
  if (change === "mark") return replace({ ...entry, marks: addMark(entry.marks, Number(box)) });
  if (change === "reduce") {
    const marks = shiftMarks(entry.marks, 1);
    return marks.length ? replace({ ...entry, marks }) : remove();
  }
  if (change === "edit") {
    const edited = await askEntry(kind, entry);
    return edited && replace(edited);
  }
  if (change === "remove") {
    const sure = await foundry.applications.api.DialogV2.confirm({
      classes: ["syntyche"],
      window: { title: say("List.RemoveTitle", { name: entry.name }) },
      content: say("List.RemoveHint"),
      rejectClose: false
    });
    return sure && remove();
  }
}

/** Ask for a new entry, or for changes to an old one. Returns null if the window is closed. */
async function askEntry(kind, entry) {
  const tracked = kind !== "truth";
  const choices = (ids, words, chosen) => ids.map(id => ({ id, label: say(`${words}.${id}`), selected: id === chosen }));
  const content = document.createElement("div");
  content.innerHTML = await renderTemplate("systems/syntyche-2d12/templates/entry-window.hbs", {
    ...entry,
    hint: say(`List.hint.${kind}`),
    effects: kind === "status" && choices(["harmful", "helpful"], "Effect", entry?.helpful ? "helpful" : "harmful"),
    pools: kind === "status" && choices(POOLS, "Pool", entry?.pool),
    scales: kind === "truth" && choices(SCALES, "Scale", entry?.scale ?? "scene"),
    levels: tracked && !entry && BOXES,
    levelLabel: say(kind === "status" ? "List.Tier" : "List.Rating"),
    boxes: tracked && entry && BOXES.map(box => ({ box, marked: entry.marks.includes(box) }))
  });
  const answers = await foundry.applications.api.DialogV2.input({
    classes: ["syntyche"],
    window: { title: entry ? say("List.EditTitle", { name: entry.name }) : say(`List.add.${kind}`) },
    position: { width: 440 },
    content,
    ok: { label: say("List.Save") },
    rejectClose: false
  });
  return answers && readEntry(kind, answers, entry);
}

const trimmed = text => String(text ?? "").trim();

/** Turn the window's answers into an entry. Without a name it is called "Unnamed", and an edit can't clear every box. */
export function readEntry(kind, answers, entry) {
  const next = {
    id: entry?.id ?? foundry.utils.randomID(),
    name: trimmed(answers.name) || say("List.Unnamed"),
    scope: trimmed(answers.scope),
    ending: trimmed(answers.ending)
  };
  if (kind === "truth") return { ...next, scale: SCALES.includes(answers.scale) ? answers.scale : "scene" };
  const ticked = BOXES.filter(box => answers[`box${box}`]);
  next.marks = entry ? (ticked.length ? ticked : entry.marks) : addMark([], Number(answers.level) || 1);
  return kind === "status" ? { ...next, helpful: answers.effect === "helpful", pool: POOLS.includes(answers.pool) ? answers.pool : "" } : next;
}

/**
 * Add a tier 1 running-dry status. Each pool has one, so a second time marks the same track (Core Rules §6.2).
 * @returns {object} The new list, and the status that changed.
 */
export function addRunningDry(statuses, pool, answers) {
  const old = findRunningDry(statuses, pool);
  const status = old ? { ...old, marks: addMark(old.marks, 1) } : readEntry("status", { ...answers, pool, level: 1, effect: "harmful" });
  return { status, statuses: old ? statuses.map(entry => (entry === old ? status : entry)) : [...statuses, status] };
}

export function findRunningDry(statuses, pool) {
  return statuses.find(status => status.pool === pool && !status.helpful);
}
