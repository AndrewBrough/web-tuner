import { frequencyForMidi } from "./music";

export interface GuitarString {
  midi: number;
  frequency: number;
}

export interface Tuning {
  id: string;
  name: string;
  /** Lowest (6th) string first. */
  strings: GuitarString[];
  /** True for tunings the user made; their notes can be changed. */
  custom?: boolean;
}

/** Standard tuning, E2 A2 D3 G3 B3 E4. New custom tunings start from it. */
export const STANDARD_MIDI = [40, 45, 50, 55, 59, 64];

/**
 * Range of open-string notes offered for custom tunings: G1 (49 Hz, drop G
 * on a baritone) up to C5 (about where a .010 high E snaps on a 20" scale).
 */
export const LOWEST_STRING_MIDI = 31;
export const HIGHEST_STRING_MIDI = 72;

export const STRING_MIDI_CHOICES = Array.from(
  { length: HIGHEST_STRING_MIDI - LOWEST_STRING_MIDI + 1 },
  (_, step) => LOWEST_STRING_MIDI + step,
);

export function createTuning(
  id: string,
  name: string,
  midiNotes: number[],
  custom = false,
): Tuning {
  return {
    id,
    name,
    custom: custom || undefined,
    strings: midiNotes.map((midi) => ({
      midi,
      frequency: frequencyForMidi(midi),
    })),
  };
}

export const TUNINGS: Tuning[] = [
  createTuning("standard", "Standard", STANDARD_MIDI),
  createTuning("drop-d", "Drop D", [38, 45, 50, 55, 59, 64]),
  createTuning("dadgad", "DADGAD", [38, 45, 50, 55, 57, 62]),
  createTuning("open-g", "Open G", [38, 43, 50, 55, 59, 62]),
];

export function findTuning(id: string, tunings: Tuning[] = TUNINGS) {
  return tunings.find((tuning) => tuning.id === id) ?? TUNINGS[0];
}
