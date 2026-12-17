import { createAverager } from "./averager";
import { centsBetween } from "./music";

/**
 * How often the scale and Hz readout update, in ms, for both the mic and the
 * demo slider. Each update shows the average of the readings since the last
 * one. Higher is steadier but slower to react.
 */
export const UPDATE_INTERVAL_MS = 333;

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
  /** Jumps bigger than this (cents) restart the average, e.g. a new string. */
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
  /** Last averaged frequency, or null if nothing has been heard yet. */
  frequency: number | null;
  /** True while sound is coming in (or within the hold time). */
  hearing: boolean;
}

/**
 * Turns noisy per-frame detections into a steady reading: a median filter
 * drops one-off spikes, then the reading changes once per UPDATE_INTERVAL_MS
 * to the average since the last change.
 */
export function createPitchTracker() {
  const recent: number[] = [];
  const averager = createAverager(UPDATE_INTERVAL_MS);
  let previous: number | null = null;
  let lastHeardAt = -Infinity;
  let reading: PitchReading = { frequency: null, hearing: false };

  return function push(detected: number | null, now: number): PitchReading {
    if (detected !== null) {
      lastHeardAt = now;
      recent.push(detected);
      if (recent.length > PITCH.medianWindow) recent.shift();

      const steady = median(recent);
      const jumped =
        previous !== null &&
        Math.abs(centsBetween(steady, previous)) > PITCH.snapCents;
      averager.add(steady, now);
      // Don't average two different notes into one in between.
      if (jumped) averager.replace(steady);
      previous = steady;
    } else if (now - lastHeardAt > PITCH.holdMs) {
      recent.length = 0;
      previous = null;
      averager.clear();
      if (reading.hearing) reading = { ...reading, hearing: false };
      return reading;
    }

    const average = averager.take(now);
    if (average !== null) reading = { frequency: average, hearing: true };
    return reading;
  };
}
