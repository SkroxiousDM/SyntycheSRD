// Works out what changes on a character sheet when a Descriptor, Playbook or Focus is added. Nothing here saves or asks anything.

/** A Descriptor adds this to one pool (Descriptors chapter). */
export const DESCRIPTOR_BONUS = 2;

/** The player picks this many of a Playbook's six tags. */
export const PLAYBOOK_TAGS = 2;

/** An Adept's Domain is kept as a tag that starts with this. */
export const DOMAIN = "Domain: ";

/** The name in each tag slot. Foundry leaves a slot that was never filled in without a name, so that counts as blank. */
export const tagNames = tags => Object.values(tags).map(tag => tag.name ?? "");

/** What a Playbook and a Descriptor together give one pool. */
function startingPoints(pool, playbook, descriptor) {
  return (playbook?.system.pools[pool] ?? 0) + (descriptor?.system.pool === pool ? DESCRIPTOR_BONUS : 0);
}

/**
 * The new current and maximum points. A first Playbook sets them. After that they move by the difference,
 * so points the player added by hand are kept.
 */
export function planPools(pools, before, after) {
  const first = after.playbook && !before.playbook;
  return Object.fromEntries(Object.entries(pools).map(([id, { value, max }]) => {
    const points = startingPoints(id, after.playbook, after.descriptor);
    if (first) return [id, { value: points, max: points }];
    const change = points - startingPoints(id, before.playbook, before.descriptor);
    const newMax = Math.max(0, max + change);
    return [id, change ? { value: Math.min(newMax, Math.max(0, value + change)), max: newMax } : { value, max }];
  }));
}

/** Take out the old entry's tags, then put the new ones in the empty slots. A tag that stays keeps its Burned tick. */
export function planTags(tags, oldNames, newNames) {
  const next = Object.fromEntries(Object.entries(tags).map(([id, tag]) =>
    [id, oldNames.includes(tag.name) && !newNames.includes(tag.name) ? { name: "", burned: false } : { ...tag, name: tag.name ?? "" }]));
  const held = tagNames(next);
  const added = newNames.filter((name, index) => name && !held.includes(name) && newNames.indexOf(name) === index);
  const empty = Object.keys(next).filter(id => !next[id].name.trim());
  const noRoom = added.splice(empty.length);
  added.forEach((name, index) => { next[empty[index]] = { name, burned: false }; });
  const removed = tagNames(tags).filter(name => name && oldNames.includes(name) && !newNames.includes(name));
  return { tags: next, added, removed, noRoom };
}

/** Drop the old entry's abilities unless the new entry has them too. A Focus brings its Tier 1 ability. */
export function planAbilities(chosen, old, next) {
  const ids = entry => (entry?.system.abilities ?? []).map(ability => ability.id);
  const gone = ids(old).filter(id => !ids(next).includes(id));
  const free = next.type === "focus" ? next.system.abilities.filter(ability => ability.tier === "1").map(ability => ability.id) : [];
  return [...new Set([...chosen.filter(id => !gone.includes(id)), ...free])];
}

/** The Domain tags an old Adept leaves behind. Adding the same Playbook again replaces only the first. */
function oldDomains(tags, old, next) {
  if (!old?.system.coreFeature) return [];
  const domains = tagNames(tags).filter(name => name.startsWith(DOMAIN));
  return next.system.key === old.system.key ? domains.slice(0, 1) : domains;
}

/**
 * @param {object} system   The character's saved data.
 * @param {object} held     The entries already on the character, by type: descriptor, playbook and focus.
 * @param {object} next     The new entry.
 * @param {object} choices  The player's answers: tags (names), domain, edge (four numbers) and changePools.
 */
export function planEntry(system, held, next, { tags = [], domain = "", edge = null, changePools = true } = {}) {
  const { type } = next;
  const old = held[type];
  const isPlaybook = type === "playbook";
  const newTags = isPlaybook ? [...tags, ...(domain.trim() ? [DOMAIN + domain.trim()] : [])] : next.system.tags.map(tag => tag.name);
  const oldTags = [...(old?.system.tags ?? []).map(tag => tag.name), ...oldDomains(system.tags, old, next)];
  const tagPlan = planTags(system.tags, oldTags, newTags);
  const pools = changePools && type !== "focus" ? planPools(system.pools, held, { ...held, [type]: next }) : {};
  if (changePools && isPlaybook && edge) for (const id of Object.keys(pools)) pools[id].edge = edge[id];
  const abilities = planAbilities(system.abilities, old, next);
  return {
    ...tagPlan,
    pools,
    lostAbilities: system.abilities.filter(id => !abilities.includes(id)),
    update: {
      [`system.${type}`]: next.name,
      "system.tags": tagPlan.tags,
      "system.abilities": abilities,
      ...(Object.keys(pools).length ? { "system.pools": pools } : {})
    }
  };
}
