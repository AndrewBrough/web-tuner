/**
 * Collects values and hands back their average once every `intervalMs`.
 * The clock starts at the first value after an update.
 */
export function createAverager(intervalMs: number) {
  let sum = 0;
  let count = 0;
  let startedAt = 0;

  return {
    add(value: number, now: number) {
      if (count === 0) startedAt = now;
      sum += value;
      count += 1;
    },
    /** The average since the last update, or null if one isn't due yet. */
    take(now: number): number | null {
      if (count === 0 || now - startedAt < intervalMs) return null;
      const average = sum / count;
      sum = count = 0;
      return average;
    },
    /** Swaps everything collected so far for `value`, without restarting the clock. */
    replace(value: number) {
      sum = value;
      count = 1;
    },
    clear() {
      sum = count = 0;
    },
  };
}
