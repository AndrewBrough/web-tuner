/** Names longer than this show in smaller text. */
export const SMALL_NAME_CHARS = 25;
/** Names longer than this are cut off with an ellipsis when shown. */
export const MAX_SHOWN_NAME_CHARS = 50;
/** Longest name the naming box accepts; anything shown is still cut at 50. */
export const MAX_NAME_INPUT_CHARS = 100;

export function isLongName(name: string) {
  return name.length > SMALL_NAME_CHARS;
}

/** The name as shown: cut to MAX_SHOWN_NAME_CHARS with "…" if longer. */
export function shownName(name: string) {
  return name.length > MAX_SHOWN_NAME_CHARS
    ? `${name.slice(0, MAX_SHOWN_NAME_CHARS).trimEnd()}…`
    : name;
}
