export interface GuitarString {
  note: string;
  midi: number;
  frequency: number;
}

export interface Tuning {
  id: string;
  name: string;
  strings: GuitarString[];
}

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

export function frequencyForMidi(midi: number) {
  return 440 * 2 ** ((midi - 69) / 12);
}

export function noteForMidi(midi: number) {
  const pitchClass = ((midi % 12) + 12) % 12;

  return `${NOTE_NAMES[pitchClass]}${Math.floor(midi / 12) - 1}`;
}

function createTuning(id: string, name: string, midiNotes: number[]): Tuning {
  return {
    id,
    name,
    strings: midiNotes.map((midi) => ({
      note: noteForMidi(midi),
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
