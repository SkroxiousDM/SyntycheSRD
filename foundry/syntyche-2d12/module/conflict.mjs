// The conflict window. Its layout is in templates/conflict.hbs. The setup steps are in conflict-setup.mjs.
import { ACTIONS, CONFLICT_TYPES } from "./adversary-rules.mjs";
import { CHANGE_COST, SIDES, VOLLEYS, canAct, canGoBack, checkRotation, dispositionOf, interact, scriptFor, setupWinner, stageOf, suggestedCost } from "./conflict-rules.mjs";
import { rollForDisposition, setupContext } from "./conflict-setup.mjs";
import { CONFLICT_CHANGED, getConflict, readSheets, requestChange } from "./conflict-store.mjs";
import { say } from "./words.mjs";

const { ApplicationV2, DialogV2, HandlebarsApplicationMixin } = foundry.applications.api;
const { renderTemplate } = foundry.applications.handlebars;

const mySide = () => (game.user.isGM ? "gm" : "party");
const actionName = id => say(`Rating.${id}`);
const nameOf = (side, id) => side.participants.find(person => person.id === id)?.name ?? "";
const emptyDraft = () => Array.from({ length: VOLLEYS }, () => ({ action: "", actor: "" }));

export class ConflictWindow extends HandlebarsApplicationMixin(ApplicationV2) {
  static DEFAULT_OPTIONS = {
    id: "syntyche-conflict",
    classes: ["syntyche"],
    position: { width: 760, height: 760 },
    window: { title: "SYNTYCHE.Conflict.Title", resizable: true },
    actions: {
      begin: ConflictWindow.#onBegin,
      end: ConflictWindow.#onEnd,
      addPerson: ConflictWindow.#onAddPerson,
      removePerson: ConflictWindow.#onRemovePerson,
      rollDisposition: ConflictWindow.#onRollDisposition,
      finishSetup: ConflictWindow.#onFinishSetup,
      backToSetup: ConflictWindow.#onBackToSetup,
      lock: ConflictWindow.#onLock,
      change: ConflictWindow.#onChange,
      reveal: ConflictWindow.#onReveal,
      nextExchange: ConflictWindow.#onNextExchange
    }
  };

  static PARTS = {
    conflict: { template: "systems/syntyche-2d12/templates/conflict.hbs", templates: ["systems/syntyche-2d12/templates/conflict-setup.hbs"], scrollable: [""] }
  };

  /** The script being chosen. Only this screen has it until it is locked in. */
  #draft = emptyDraft();
  #draftFor = "";

  /** The skill chosen for the leader's roll. Only this screen has it until the roll. */
  #skill = "";

  /** Start with an empty script in each new exchange. */
  #readDraft(conflict) {
    const key = `${conflict.id} ${conflict.exchange}`;
    if (key !== this.#draftFor) [this.#draft, this.#draftFor] = [emptyDraft(), key];
    const { participants } = conflict.sides[mySide()];
    for (const step of this.#draft) if (!participants.some(person => person.id === step.actor)) step.actor = "";
    return this.#draft;
  }

  /** Gather what the template shows. The other side's hidden actions never reach the template. */
  async _prepareContext(options) {
    const context = await super._prepareContext(options);
    const conflict = getConflict();
    const { isGM } = game.user;
    if (!conflict) return Object.assign(context, { isGM, conflict: false });
    const stage = stageOf(conflict);
    const settingUp = stage === "setup";
    // A player's screen reads only the party's sheets, so the GM side's numbers never reach the template.
    const sheets = await readSheets(conflict, isGM ? SIDES : ["party"], game.user);
    const sides = SIDES.map(side => (settingUp ? this.#setupSide(conflict, side, sheets) : this.#sideContext(conflict, side)));
    const winner = stage === "defeat" && setupWinner(conflict);
    const locked = SIDES.every(side => conflict.sides[side].script);
    const finished = conflict.revealed >= VOLLEYS;
    return Object.assign(context, {
      isGM,
      conflict: true,
      type: conflict.type,
      types: CONFLICT_TYPES,
      exchange: stage === "scripts" ? say("Conflict.Exchange", { number: conflict.exchange }) : say("Setup.Title"),
      settingUp, sides,
      scripting: stage === "scripts",
      defeat: winner && { title: say(`Setup.Winner.${winner}`), text: say(`Setup.WinnerHint.${winner === "mutual" ? "mutual" : "one"}`) },
      canGoBack: canGoBack(conflict),
      canFinish: settingUp && sides.every(({ setup }) => !setup.problem),
      volleys: Array.from({ length: conflict.revealed }, (_, index) => volleyContext(conflict, index)),
      canReveal: locked && !finished,
      finished,
      revealLabel: say("Conflict.Reveal", { number: Math.min(conflict.revealed + 1, VOLLEYS) }),
      waiting: !locked
    });
  }

  #setupSide(conflict, id, sheets) {
    const { objective, bossSide, participants } = conflict.sides[id];
    const { isGM } = game.user;
    const setup = setupContext(conflict, id, sheets, { isGM, skill: this.#skill });
    return {
      id, isGM, objective, setup,
      label: say(`Conflict.Side.${id}`),
      isGMSide: id === "gm",
      bossSide: isGM && bossSide,
      people: participants.map(({ name }) => ({ name }))
    };
  }

  #sideContext(conflict, id) {
    const side = conflict.sides[id];
    const mine = id === mySide();
    const script = scriptFor(conflict, id, mySide());
    const steps = this.#readDraft(conflict);
    const problems = mine && !script ? checkRotation(side, steps.map(step => step.actor)) : [];
    return {
      id, mine,
      label: say(`Conflict.Side.${id}`),
      isGM: game.user.isGM,
      isGMSide: id === "gm",
      objective: side.objective,
      start: side.start,
      current: dispositionOf(side),
      bossSide: side.bossSide,
      typeCurrent: game.user.isGM && !side.bossSide,
      canRemove: game.user.isGM && !side.script,
      people: side.participants.map(({ value, tags, backing, ...person }) => ({ ...person, bossSide: side.bossSide, cleared: !person.out && !canAct(side, person) })),
      choosing: mine && !script,
      draft: steps.map((step, index) => ({
        index,
        label: say("Conflict.Volley", { number: index + 1 }),
        actions: ACTIONS.map(action => ({ id: action, label: actionName(action), selected: action === step.action })),
        people: side.participants.map(person => ({ id: person.id, name: person.name, selected: person.id === step.actor })),
        problem: problems[index] && say(`Conflict.Rotation.${problems[index]}`, { name: nameOf(side, step.actor) })
      })),
      script: mine && script ? script.map((step, index) => ({
        text: say("Conflict.Step", { number: index + 1, action: actionName(step.action), name: nameOf(side, step.actor) }),
        done: index < conflict.revealed
      })) : null,
      canChange: mine && Boolean(script) && conflict.revealed < VOLLEYS,
      status: say(side.script ? "Conflict.LockedIn" : "Conflict.Choosing"),
      locked: Boolean(side.script)
    };
  }

  async _onRender(context, options) {
    await super._onRender(context, options);
    const { element } = this;
    // The GM's boxes: save each one as soon as it changes.
    for (const input of element.querySelectorAll("[data-set]")) {
      input.addEventListener("change", async () => {
        const { set, side, id, field } = input.dataset;
        await requestChange({ type: set, side, id, field, value: input.type === "checkbox" ? input.checked : input.value });
        this.render();
      });
    }
    for (const select of element.querySelectorAll("[data-draft]")) {
      select.addEventListener("change", () => {
        this.#draft[select.dataset.volley][select.dataset.draft] = select.value;
        this.render();
      });
    }
    element.querySelector("[data-skill]")?.addEventListener("change", event => { this.#skill = event.target.value; });
    if (!game.user.isGM) return;
    for (const box of element.querySelectorAll("[data-drop]")) {
      box.addEventListener("dragover", event => event.preventDefault());
      box.addEventListener("drop", event => this.#onDrop(event, box.dataset.drop));
    }
    for (const input of element.querySelectorAll("[data-new-name]")) {
      input.addEventListener("keydown", event => { if (event.key === "Enter") addTyped(input); });
    }
  }

  /** Add a character or adversary that was dragged here. */
  async #onDrop(event, side) {
    event.preventDefault();
    const data = foundry.applications.ux.TextEditor.implementation.getDragEventData(event);
    const actor = data.type === "Actor" && data.uuid ? await fromUuid(data.uuid) : null;
    if (!actor) return void ui.notifications.warn(say("Conflict.DropActors"));
    const isAdversary = actor.type === "adversary";
    await requestChange({ type: "addPerson", side, person: {
      id: foundry.utils.randomID(), uuid: actor.uuid, name: actor.name,
      character: actor.type === "character",
      leader: isAdversary && actor.system.role === "leader",
      boss: isAdversary && actor.system.boss
    } });
  }

  static #onBegin() {
    return requestChange({ type: "begin", id: foundry.utils.randomID() });
  }

  static async #onEnd() {
    if (await confirm("End")) await requestChange({ type: "end" });
  }

  static #onAddPerson(event, target) {
    return addTyped(target.parentElement.querySelector("[data-new-name]"));
  }

  static #onRemovePerson(event, target) {
    return requestChange({ type: "removePerson", side: target.dataset.side, id: target.dataset.id });
  }

  static #onRollDisposition() {
    return rollForDisposition(this.element.querySelector("[data-skill]").value);
  }

  static #onFinishSetup() {
    return requestChange({ type: "finishSetup" });
  }

  static #onBackToSetup() {
    return requestChange({ type: "backToSetup" });
  }

  static async #onLock() {
    const conflict = getConflict();
    if (!conflict) return;
    const script = this.#readDraft(conflict).map(step => ({ ...step }));
    if (script.some(step => !step.action || !step.actor)) return void ui.notifications.warn(say("Conflict.Incomplete"));
    if (await confirm("Lock")) await requestChange({ type: "lock", conflict: conflict.id, exchange: conflict.exchange, script });
  }

  static #onChange() {
    return askChange();
  }

  static #onReveal() {
    return requestChange({ type: "reveal", revealed: getConflict()?.revealed });
  }

  static #onNextExchange() {
    return requestChange({ type: "nextExchange" });
  }
}

/** Show both sides of a revealed volley. */
function volleyContext(conflict, index) {
  const steps = SIDES.map(side => conflict.sides[side].script[index]);
  const results = interact(...steps.map(step => step.action));
  return {
    label: say("Conflict.Volley", { number: index + 1 }),
    latest: index === conflict.revealed - 1,
    actions: SIDES.map((id, place) => ({
      side: say(`Conflict.Side.${id}`),
      action: actionName(steps[place].action),
      name: nameOf(conflict.sides[id], steps[place].actor),
      result: say(`Conflict.Result.${results[place]}`),
      trumped: results[place] === "trumped"
    }))
  };
}

function addTyped(input) {
  const name = input.value.trim();
  return name && requestChange({ type: "addPerson", side: input.dataset.newName, person: { id: foundry.utils.randomID(), name } });
}

function confirm(what) {
  return DialogV2.confirm({
    classes: ["syntyche"],
    window: { title: say(`Conflict.Confirm.${what}`) },
    content: `<p>${say(`Conflict.ConfirmHint.${what}`)}</p>`,
    rejectClose: false
  });
}

/** Ask which hidden action to replace. The rules take the cost when the change is saved. */
async function askChange() {
  const conflict = getConflict();
  const id = mySide();
  const side = conflict?.sides[id];
  if (!side?.script) return;
  const isGM = id === "gm";
  const content = document.createElement("div");
  content.innerHTML = await renderTemplate("systems/syntyche-2d12/templates/conflict-change.hbs", {
    isGM,
    cost: isGM ? suggestedCost(side) : CHANGE_COST.party,
    steps: side.script.map((step, index) => ({ index, label: say("Conflict.Step", { number: index + 1, action: actionName(step.action), name: nameOf(side, step.actor) }) })).slice(conflict.revealed),
    actions: ACTIONS.map(action => ({ id: action, label: actionName(action) }))
  });
  const answers = await DialogV2.input({
    classes: ["syntyche"],
    window: { title: say("Conflict.ChangeTitle") },
    position: { width: 460 },
    content,
    ok: { action: "ok", label: say("Conflict.ChangeButton") },
    rejectClose: false
  });
  if (answers) await requestChange({ type: "change", conflict: conflict.id, exchange: conflict.exchange, volley: Number(answers.volley), action: answers.action, cost: answers.cost });
}

let conflictWindow;

export function openConflict() {
  conflictWindow ??= new ConflictWindow();
  return conflictWindow.render({ force: true });
}

/** Keep the window up to date. During setup, its numbers also come from the sheets. */
export function watchConflict() {
  const refresh = () => { if (conflictWindow?.rendered) conflictWindow.render(); };
  Hooks.on(CONFLICT_CHANGED, refresh);
  Hooks.on("updateActor", () => {
    const conflict = getConflict();
    if (conflict && stageOf(conflict) === "setup") refresh();
  });
}
