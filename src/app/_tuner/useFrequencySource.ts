"use client";

import { useState } from "react";
import { useAveragedValue } from "@/hooks/useAveragedValue";
import { useKeyPress } from "@/hooks/useKeyPress";
import { usePitch } from "@/hooks/usePitch";
import { useSettings } from "@/hooks/useSettings";
import { UPDATE_INTERVAL_MS } from "@/lib/pitchTracking";
import { toggleDemoSlider } from "@/lib/settings";

/** Same as the Demo slider button in Options, for keyboards. */
export const DEMO_TOGGLE_KEY = "d";

/**
 * Picks where the tuner's frequency comes from: the demo slider while
 * it's shown, else the mic once it's listening, else the target note.
 * `live` is true while either the slider or the mic drives it.
 */
export function useFrequencySource(fallbackFrequency: number) {
  const mic = usePitch();
  const { demoSlider: showDemo } = useSettings();
  useKeyPress(DEMO_TOGGLE_KEY, toggleDemoSlider);
  const [demoFrequency, setDemoFrequency] = useState(305.1);
  // The slider's own bar follows the finger; the scale gets the average,
  // like the mic's readings (averaged in the pitch tracker).
  const averagedDemo = useAveragedValue(
    demoFrequency,
    UPDATE_INTERVAL_MS,
    showDemo,
  );

  const frequency = showDemo
    ? averagedDemo
    : (mic.frequency ?? fallbackFrequency);
  const live = showDemo || mic.status === "listening";
  const hearing = live && (showDemo || mic.hearing);

  return {
    mic,
    frequency,
    hearing,
    live,
    showDemo,
    demoFrequency,
    setDemoFrequency,
  };
}
