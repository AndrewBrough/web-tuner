"use client";

import { PitchDetector } from "pitchy";
import { useCallback, useEffect, useRef, useState } from "react";
import { openMicInput } from "@/lib/micInput";
import { isNoteSounding } from "@/lib/notePlayer";
import {
  createPitchTracker,
  isUsableReading,
  PITCH,
  type PitchReading,
} from "@/lib/pitchTracking";

export type MicStatus =
  | "idle"
  | "starting"
  | "listening"
  | "denied"
  | "unsupported"
  | "error";

const SILENT: PitchReading = { frequency: null, hearing: false };

/** Listens to the microphone and reports a steady pitch reading. */
export function usePitch() {
  const [status, setStatus] = useState<MicStatus>("idle");
  const [reading, setReading] = useState<PitchReading>(SILENT);
  const stopRef = useRef<(() => void) | null>(null);

  const stop = useCallback(() => {
    stopRef.current?.();
    stopRef.current = null;
    setReading(SILENT);
    setStatus("idle");
  }, []);

  const start = useCallback(async () => {
    if (stopRef.current) return;
    if (!navigator.mediaDevices?.getUserMedia) {
      setStatus("unsupported");
      return;
    }

    setStatus("starting");
    let input;
    try {
      input = await openMicInput(PITCH.windowSize);
    } catch (error) {
      const denied = error instanceof DOMException && error.name === "NotAllowedError";
      setStatus(denied ? "denied" : "error");
      return;
    }

    const detector = PitchDetector.forFloat32Array(input.analyser.fftSize);
    detector.minVolumeDecibels = PITCH.minVolumeDb;
    const samples = new Float32Array(detector.inputLength);
    const track = createPitchTracker();
    let frame = 0;

    const tick = () => {
      input.analyser.getFloatTimeDomainData(samples);
      const [pitch, clarity] = detector.findPitch(samples, input.sampleRate);
      const now = performance.now();
      // Don't let the tuner hear the note the user just tapped.
      const heard = isUsableReading(pitch, clarity) && !isNoteSounding(now);
      const next = track(heard ? pitch : null, now);
      // Only re-render when something visible changed.
      setReading((prev) =>
        prev.frequency === next.frequency && prev.hearing === next.hearing ? prev : next,
      );
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    stopRef.current = () => {
      cancelAnimationFrame(frame);
      input.close();
    };
    setStatus("listening");
  }, []);

  // Release the mic when the tab is hidden or the page unmounts.
  useEffect(() => {
    const onVisibility = () => document.hidden && stop();
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      stopRef.current?.();
    };
  }, [stop]);

  return { status, ...reading, start, stop };
}
