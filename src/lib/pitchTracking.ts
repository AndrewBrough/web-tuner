import { centsBetween } from "./music";

/** Tuning knobs for mic pitch detection. Adjust these after testing. */
export const PITCH = {
  /** Samples per analysis window. 4096 at 48 kHz is about 85 ms. */
  windowSize: 4096,
  /** Ignore detections outside this range (Hz). Low end leaves room for G1 (49 Hz). */
  minHz: 45,
  maxHz: 1000,
  /** Reject frames quieter than this (dB relative to full scale). */
  minVolumeDb: -45,
  /** Reject frames pitchy is less sure about (0 to 1). */
  minClarity: 0.9,
  /** Readings in the median filter; higher is steadier but slower. */
  medianWindow: 5,
  /** Glide time constant (ms); lower is snappier, higher is steadier. */
  smoothingMs: 60,
  /** Jumps bigger than this (cents) snap instead of gliding, e.g. a new string. */
  snapCents: 60,
  /** How long to keep showing the last note after the sound stops (ms). */
  holdMs: 1200,
} as const;

export function isUsableReading(pitch: number, clarity: number) {
  return (
    clarity >= PITCH.minClarity && pitch >= PITCH.minHz && pitch <= PITCH.maxHz
  );
}

function median(values: number[]) {
  const sorted = [...values].sort((a, b) => a - b);
  return sorted[Math.floor(sorted.length / 2)];
}

export interface PitchReading {
  /** Last heard frequency, or null if nothing has been heard yet. */
  frequency: number | null;
  /** True while sound is coming in (or within the hold time). */
  hearing: boolean;
}

/**
 * Turns noisy per-frame detections into a steady reading: a median filter
 * drops one-off spikes, then the value glides towards the target in cents.
 */
export function createPitchTracker() {
  const recent: number[] = [];
  let smoothed: number | null = null;
  let lastHeardAt = -Infinity;
  let lastUpdateAt = 0;

  return function push(detected: number | null, now: number): PitchReading {
    if (detected === null) {
      const hearing = now - lastHeardAt <= PITCH.holdMs;
      if (!hearing) recent.length = 0;
      return { frequency: smoothed, hearing };
    }

    const elapsed = Math.min(now - lastUpdateAt, 250);
    lastHeardAt = now;
    lastUpdateAt = now;
    recent.push(detected);
    if (recent.length > PITCH.medianWindow) recent.shift();

    const target = median(recent);
    const gap = smoothed === null ? Infinity : centsBetween(target, smoothed);

    smoothed =
      Math.abs(gap) > PITCH.snapCents || smoothed === null
        ? target
        : smoothed * 2 ** ((gap * (1 - Math.exp(-elapsed / PITCH.smoothingMs))) / 1200);

    return { frequency: smoothed, hearing: true };
  };
}
