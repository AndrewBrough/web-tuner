"use client";

import { useState } from "react";
import { usePitch } from "@/hooks/usePitch";

/** The demo slider only appears in development builds. */
export const SHOW_DEMO_SLIDER = process.env.NODE_ENV === "development";

/**
 * Picks where the tuner's frequency comes from: the mic once it's
 * listening, otherwise the dev-only demo slider, otherwise the target note.
 */
export function useFrequencySource(fallbackFrequency: number) {
  const mic = usePitch();
  const [demoFrequency, setDemoFrequency] = useState(305.1);

  const usingDemo = SHOW_DEMO_SLIDER && mic.status !== "listening";
  const frequency = usingDemo
    ? demoFrequency
    : (mic.frequency ?? fallbackFrequency);
  const hearing = usingDemo || (mic.status === "listening" && mic.hearing);

  return { mic, frequency, hearing, demoFrequency, setDemoFrequency };
}
