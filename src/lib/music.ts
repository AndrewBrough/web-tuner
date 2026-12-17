export const NOTE_NAMES = [
  "C",
  "C♯",
  "D",
  "D♯",
  "E",
  "F",
  "F♯",
  "G",
  "G♯",
  "A",
  "A♯",
  "B",
] as const;

/** How far from the target note still counts as in tune, in cents. */
export const IN_TUNE_CENTS = 10;

export function frequencyForMidi(midi: number) {
  return 440 * 2 ** ((midi - 69) / 12);
}

/** Fractional MIDI number, so 69.5 is a quarter tone above A4. */
export function midiForFrequency(frequency: number) {
  return 69 + 12 * Math.log2(frequency / 440);
}

/** Note letter without octave, e.g. "E" or "F♯". */
export function noteLetter(midi: number) {
  const pitchClass = ((Math.round(midi) % 12) + 12) % 12;
  return NOTE_NAMES[pitchClass];
}

/** Octave number in scientific pitch notation, e.g. 2 for E2. */
export function noteOctave(midi: number) {
  return Math.floor(Math.round(midi) / 12) - 1;
}

/** Scientific pitch name, e.g. "E2". */
export function noteName(midi: number) {
  return `${noteLetter(midi)}${noteOctave(midi)}`;
}

export function centsBetween(frequency: number, target: number) {
  return 1200 * Math.log2(frequency / target);
}

export function formatHz(frequency: number) {
  return `${frequency.toFixed(1)} Hz`;
}
