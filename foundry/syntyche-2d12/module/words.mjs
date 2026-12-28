// Small helpers for the words shown on screen.
export const say = (key, data) => game.i18n.format(`SYNTYCHE.${key}`, data ?? {});
export const signed = number => (number < 0 ? `−${-number}` : `+${number}`);
