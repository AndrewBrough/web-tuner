"use client";

import { useEffect, useRef, useState } from "react";
import { createAverager } from "@/lib/averager";

/**
 * Samples `value` every frame and, once per `intervalMs`, returns the average
 * of those samples. Only runs while `enabled`; otherwise keeps the last average.
 */
export function useAveragedValue(
  value: number,
  intervalMs: number,
  enabled: boolean,
) {
  const [averaged, setAveraged] = useState(value);
  const latest = useRef(value);

  useEffect(() => {
    latest.current = value;
  }, [value]);

  useEffect(() => {
    if (!enabled) return;
    const averager = createAverager(intervalMs);
    let frame = requestAnimationFrame(function sample() {
      const now = performance.now();
      averager.add(latest.current, now);
      const average = averager.take(now);
      if (average !== null) setAveraged(average);
      frame = requestAnimationFrame(sample);
    });
    return () => cancelAnimationFrame(frame);
  }, [enabled, intervalMs]);

  return averaged;
}
