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
}

function createTuning(id: string, name: string, midiNotes: number[]): Tuning {
  return {
    id,
    name,
    strings: midiNotes.map((midi) => ({
      midi,
      frequency: frequencyForMidi(midi),
    })),
  };
}

export const TUNINGS: Tuning[] = [
  createTuning("standard", "Standard", [40, 45, 50, 55, 59, 64]),
  createTuning("drop-d", "Drop D", [38, 45, 50, 55, 59, 64]),
  createTuning("dadgad", "DADGAD", [38, 45, 50, 55, 57, 62]),
  createTuning("open-g", "Open G", [38, 43, 50, 55, 59, 62]),
];

export function findTuning(id: string) {
  return TUNINGS.find((tuning) => tuning.id === id) ?? TUNINGS[0];
}
