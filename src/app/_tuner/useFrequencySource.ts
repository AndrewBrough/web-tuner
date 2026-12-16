"use client";

import { useState } from "react";
import { useKeyToggle } from "@/hooks/useKeyToggle";
import { usePitch } from "@/hooks/usePitch";

/** Press this key to show or hide the demo pitch slider. */
export const DEMO_TOGGLE_KEY = "d";

/**
 * Picks where the tuner's frequency comes from: the demo slider while
 * it's shown, else the mic once it's listening, else the target note.
 */
export function useFrequencySource(fallbackFrequency: number) {
  const mic = usePitch();
  const showDemo = useKeyToggle(DEMO_TOGGLE_KEY);
  const [demoFrequency, setDemoFrequency] = useState(305.1);

  const frequency = showDemo
    ? demoFrequency
    : (mic.frequency ?? fallbackFrequency);
  const hearing = showDemo || (mic.status === "listening" && mic.hearing);

  return { mic, frequency, hearing, showDemo, demoFrequency, setDemoFrequency };
}
