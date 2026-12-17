"use client";

import { type RefObject, useEffect, useState } from "react";
import { startGlide } from "./glide";
import {
  MAX_MIDI,
  MIN_MIDI,
  PX_PER_SEMITONE,
  SCALE_SMOOTH_MS,
} from "./scaleGeometry";

/** How long the scale takes to slide back to the live pitch, in ms. */
const RETURN_MS = 350;

const clampMidi = (midi: number) =>
  Math.min(MAX_MIDI, Math.max(MIN_MIDI, midi));

type Drag = { id: number; x: number; time: number; velocity: number };

/**
 * While `enabled`, the scale slides with the wheel or trackpad anywhere over
 * it, or a drag that starts on the ticks (the note buttons keep their taps).
 * Returns the note to centre: the scrolled one, else `followMidi`. Changing
 * either input lets go of the scroll. The scrolled note (or null) goes to
 * `onScrolledMidi`; `transition` is the strip's CSS transition.
 */
export function useScaleScroll(
  ref: RefObject<HTMLElement | null>,
  followMidi: number,
  enabled: boolean,
  onScrolledMidi?: (midi: number | null) => void,
) {
  const [viewMidi, setViewMidi] = useState<number | null>(null);
  const [returning, setReturning] = useState(false);
  const [inputs, setInputs] = useState({ followMidi, enabled });
  if (inputs.followMidi !== followMidi || inputs.enabled !== enabled) {
    setInputs({ followMidi, enabled });
    setViewMidi(null);
    if (viewMidi !== null && !enabled) setReturning(true);
  }

  useEffect(() => onScrolledMidi?.(viewMidi), [viewMidi, onScrolledMidi]);

  useEffect(() => {
    if (!returning) return;
    const timer = setTimeout(() => setReturning(false), RETURN_MS);
    return () => clearTimeout(timer);
  }, [returning]);

  useEffect(() => {
    const element = ref.current;
    if (!element || !enabled) return;
    const moveBy = (px: number) =>
      setViewMidi((midi) => clampMidi((midi ?? followMidi) - px / PX_PER_SEMITONE));
    let stopGlide = () => {};
    let drag: Drag | null = null;

    function onWheel(event: WheelEvent) {
      const sideways = Math.abs(event.deltaX) >= Math.abs(event.deltaY);
      const delta = sideways ? event.deltaX : event.deltaY;
      if (!delta) return;
      event.preventDefault();
      stopGlide();
      moveBy(-delta * (event.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 : 1));
    }

    function onPointerDown(event: PointerEvent) {
      if (event.button !== 0) return;
      if ((event.target as Element).closest("button")) return;
      stopGlide();
      element!.setPointerCapture(event.pointerId);
      drag = { id: event.pointerId, x: event.clientX, time: event.timeStamp, velocity: 0 };
    }

    function onPointerMove(event: PointerEvent) {
      if (drag?.id !== event.pointerId) return;
      const dx = event.clientX - drag.x;
      const dt = event.timeStamp - drag.time;
      if (dt > 0) drag.velocity = 0.8 * (dx / dt) + 0.2 * drag.velocity;
      drag.x = event.clientX;
      drag.time = event.timeStamp;
      moveBy(dx);
    }

    function onPointerUp(event: PointerEvent) {
      if (drag?.id !== event.pointerId) return;
      // A finger that rested before lifting shouldn't fling the scale.
      const rested = event.timeStamp - drag.time > 80;
      if (event.type === "pointerup" && !rested) {
        stopGlide = startGlide(drag.velocity, moveBy);
      }
      drag = null;
    }

    const listeners = {
      wheel: onWheel,
      pointerdown: onPointerDown,
      pointermove: onPointerMove,
      pointerup: onPointerUp,
      pointercancel: onPointerUp,
    } as const;
    for (const [type, listener] of Object.entries(listeners)) {
      element.addEventListener(type, listener as EventListener, { passive: false });
    }
    return () => {
      stopGlide();
      for (const [type, listener] of Object.entries(listeners)) {
        element.removeEventListener(type, listener as EventListener);
      }
    };
  }, [ref, followMidi, enabled]);

  // Ease towards the pitch or back from a scroll; track a drag or wheel directly.
  const easeMs = returning ? RETURN_MS : viewMidi === null ? SCALE_SMOOTH_MS : 0;
  const transition = easeMs ? `transform ${easeMs}ms ease-out` : "none";
  return { centreMidi: viewMidi ?? followMidi, transition };
}
