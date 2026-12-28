// The rules for six-box tracks (Core Rules §5.1, §5.2). Statuses and Situational Conditions both use them. This file
// doesn't use Foundry, so the tests can check it on its own. A track is a list of its marked boxes, such as [2, 4].

export const BOXES = [1, 2, 3, 4, 5, 6];

/** The highest marked box is the status's tier or the Condition's rating. With no marks it is 0. */
export function levelOf(marks) {
  return Math.max(0, ...marks);
}

/** Mark the box for an incoming tier, or the next empty box to its right. If there isn't one, nothing changes. */
export function addMark(marks, tier) {
  const box = BOXES.find(number => number >= tier && !marks.includes(number));
  return box ? [...marks, box].sort((a, b) => a - b) : marks;
}

/** Reduce a track: move every mark left, and drop the marks that go below box 1. */
export function shiftMarks(marks, tiers) {
  return marks.map(box => box - tiers).filter(box => box >= 1);
}

/** Of the modifiers that apply, a roll uses only the highest helpful one and the highest harmful one (Core Rules §2). */
export function pickModifiers(modifiers) {
  const helpful = modifiers.filter(({ value }) => value > 0).sort((a, b) => b.value - a.value);
  const harmful = modifiers.filter(({ value }) => value < 0).sort((a, b) => a.value - b.value);
  return [...helpful.slice(0, 1), ...harmful.slice(0, 1)];
}
