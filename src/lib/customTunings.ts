import {
  createTuning,
  HIGHEST_STRING_MIDI,
  LOWEST_STRING_MIDI,
  STANDARD_MIDI,
  type Tuning,
} from "./tunings";

/**
 * Custom tunings saved in localStorage, newest first. Shaped as an external
 * store for useSyncExternalStore: subscribe, getSnapshot, getServerSnapshot.
 */

const STORAGE_KEY = "web-tuner:custom-tunings";
const NO_TUNINGS: Tuning[] = [];

type StoredTuning = { id: string; name: string; midi: number[] };

const listeners = new Set<() => void>();
/** Used when localStorage can't be written, e.g. some private modes. */
let memoryRaw: string | null = null;
let cachedRaw: string | null = null;
let cached: Tuning[] = NO_TUNINGS;

function readRaw() {
  if (memoryRaw !== null) return memoryRaw;
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function isStoredTuning(value: unknown): value is StoredTuning {
  const item = value as StoredTuning;
  return (
    typeof item?.id === "string" &&
    typeof item.name === "string" &&
    Array.isArray(item.midi) &&
    item.midi.length === STANDARD_MIDI.length &&
    item.midi.every(
      (midi) =>
        Number.isInteger(midi) &&
        midi >= LOWEST_STRING_MIDI &&
        midi <= HIGHEST_STRING_MIDI,
    )
  );
}

function parse(raw: string | null): StoredTuning[] {
  if (!raw) return [];
  try {
    const value: unknown = JSON.parse(raw);
    return Array.isArray(value) ? value.filter(isStoredTuning) : [];
  } catch {
    return [];
  }
}

function write(stored: StoredTuning[]) {
  const raw = JSON.stringify(stored);
  try {
    localStorage.setItem(STORAGE_KEY, raw);
    memoryRaw = null;
  } catch {
    memoryRaw = raw;
  }
  listeners.forEach((listener) => listener());
}

export function getCustomTunings(): Tuning[] {
  const raw = readRaw();
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    cached = parse(raw).map(({ id, name, midi }) =>
      createTuning(id, name, midi, true),
    );
  }
  return cached;
}

export function getServerCustomTunings() {
  return NO_TUNINGS;
}

export function subscribeCustomTunings(listener: () => void) {
  listeners.add(listener);
  // Keeps other open tabs in sync.
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

/** Saves a new tuning (Standard unless other notes are given); returns its id. */
export function addCustomTuning(name: string, midi: number[] = STANDARD_MIDI) {
  const id = `custom-${Date.now().toString(36)}`;
  write([{ id, name, midi: [...midi] }, ...parse(readRaw())]);
  return id;
}

export function setCustomTuningNote(id: string, index: number, midi: number) {
  write(
    parse(readRaw()).map((tuning) =>
      tuning.id === id
        ? { ...tuning, midi: tuning.midi.map((m, i) => (i === index ? midi : m)) }
        : tuning,
    ),
  );
}

export function removeCustomTuning(id: string) {
  write(parse(readRaw()).filter((tuning) => tuning.id !== id));
}

export function renameCustomTuning(id: string, name: string) {
  write(
    parse(readRaw()).map((tuning) =>
      tuning.id === id ? { ...tuning, name } : tuning,
    ),
  );
}
