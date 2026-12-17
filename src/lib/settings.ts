/**
 * App settings saved in localStorage as one JSON object, so new settings
 * only need a field, a default and a check here. Shaped as an external
 * store for useSyncExternalStore: subscribe, getSnapshot, getServerSnapshot.
 */

/** Cents off at which the centre line reaches its widest. */
export const ACCURACY_OPTIONS = [50, 100, 200, 300] as const;
export type Accuracy = (typeof ACCURACY_OPTIONS)[number];

export type Settings = {
  accuracyCents: Accuracy;
  /** Developer setting: the demo slider drives the tuner, not the mic. */
  demoSlider: boolean;
};

export const DEFAULT_SETTINGS: Settings = {
  accuracyCents: 50,
  demoSlider: false,
};

const STORAGE_KEY = "web-tuner:settings";

const listeners = new Set<() => void>();
/** Used when localStorage can't be written, e.g. some private modes. */
let memoryRaw: string | null = null;
let cachedRaw: string | null = null;
let cached: Settings = DEFAULT_SETTINGS;

function readRaw() {
  if (memoryRaw !== null) return memoryRaw;
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

/** Keeps each valid saved field and falls back to the default for the rest. */
function parse(raw: string | null): Settings {
  if (!raw) return DEFAULT_SETTINGS;
  try {
    const saved = JSON.parse(raw) as Partial<Record<keyof Settings, unknown>>;
    const accuracy = ACCURACY_OPTIONS.find((a) => a === saved?.accuracyCents);
    return {
      accuracyCents: accuracy ?? DEFAULT_SETTINGS.accuracyCents,
      demoSlider: saved?.demoSlider === true,
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function getSettings(): Settings {
  const raw = readRaw();
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    cached = parse(raw);
  }
  return cached;
}

export function getServerSettings() {
  return DEFAULT_SETTINGS;
}

export function subscribeSettings(listener: () => void) {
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

/** Saves a change to one or more settings. */
export function updateSettings(change: Partial<Settings>) {
  const raw = JSON.stringify({ ...getSettings(), ...change });
  try {
    localStorage.setItem(STORAGE_KEY, raw);
    memoryRaw = null;
  } catch {
    memoryRaw = raw;
  }
  listeners.forEach((listener) => listener());
}

/** Shows the demo slider if it's hidden, and the other way round. */
export function toggleDemoSlider() {
  updateSettings({ demoSlider: !getSettings().demoSlider });
}

/** The accuracy after `current`, wrapping the last back round to the first. */
export function nextAccuracy(current: Accuracy): Accuracy {
  const index = ACCURACY_OPTIONS.indexOf(current);
  return ACCURACY_OPTIONS[(index + 1) % ACCURACY_OPTIONS.length];
}
