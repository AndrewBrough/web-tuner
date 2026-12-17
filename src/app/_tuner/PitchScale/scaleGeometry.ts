import { frequencyForMidi, IN_TUNE_CENTS } from "@/lib/music";
import { UPDATE_INTERVAL_MS } from "@/lib/pitchTracking";
import type { GuitarString } from "@/lib/tunings";

/**
 * Horizontal distance between two semitones on the scale. As tight as the
 * focused note's Hz label allows without touching its neighbours' labels.
 */
export const PX_PER_SEMITONE = 72;

/**
 * How long the scale takes to ease to a new pitch while following the mic
 * or demo slider, in ms. Matches the update interval so the scale keeps
 * moving until the next update instead of stopping in between.
 */
export const SCALE_SMOOTH_MS = UPDATE_INTERVAL_MS;

/** Range drawn on the scale: E1 to E5, well beyond guitar range. */
export const MIN_MIDI = 28;
export const MAX_MIDI = 76;

/** How close to the edge the focused note pins, in px. Matches .left/.right. */
export const PIN_INSET = 40;

/** X position of a (fractional) MIDI note along the scale strip. */
export function xForMidi(midi: number) {
  return (midi - MIN_MIDI) * PX_PER_SEMITONE;
}

/** Tick positions every half semitone; whole semitones are major ticks. */
export const TICKS = Array.from(
  { length: (MAX_MIDI - MIN_MIDI) * 2 + 1 },
  (_, step) => ({ midi: MIN_MIDI + step / 2, major: step % 2 === 0 }),
);

/** Every semitone on the scale, labelled like a ruler. */
export const SCALE_NOTES: GuitarString[] = Array.from(
  { length: MAX_MIDI - MIN_MIDI + 1 },
  (_, step) => ({
    midi: MIN_MIDI + step,
    frequency: frequencyForMidi(MIN_MIDI + step),
  }),
);

export type PinSide = "left" | "right" | null;

/** Which edge, if any, a note at screen position x should pin to. */
export function pinSideFor(x: number, width: number): PinSide {
  if (x < PIN_INSET) return "left";
  if (x > width - PIN_INSET) return "right";
  return null;
}

/** Labels closer than this to the pinned note are hidden so they don't overlap. */
const LABEL_CLEARANCE = PX_PER_SEMITONE;

export function overlapsPin(x: number, side: PinSide, width: number) {
  if (!side) return false;
  const pinX = side === "left" ? PIN_INSET : width - PIN_INSET;
  return Math.abs(x - pinX) < LABEL_CLEARANCE;
}

/** Centre line width inside the in-tune window, in rem. */
export const LINE_MIN_WIDTH_REM = 1;
/** Widest centre line as a share of the scale's width: phones / desktop. */
const LINE_MAX_SHARE_MOBILE = 1;
const LINE_MAX_SHARE_DESKTOP = 0.5;
/** Scale widths from here up count as desktop. Matches the CSS breakpoint. */
const DESKTOP_MIN_PX = 768;
/**
 * How long the centre line takes to ease to a new width, in ms. Higher is
 * smoother but lags behind the pitch more.
 */
export const LINE_SMOOTH_MS = 400;

/**
 * Horizontal scale for the centre line (drawn at LINE_MIN_WIDTH_REM):
 * 1 inside the in-tune window, growing linearly until at `widestCents`
 * (the Accuracy setting) or more it covers its max share of the scale's width.
 */
export function centreLineScale(
  cents: number,
  scaleWidth: number,
  widestCents: number,
) {
  const off = Math.abs(cents) - IN_TUNE_CENTS;
  if (!(off > 0) || !scaleWidth) return 1;
  const share =
    scaleWidth >= DESKTOP_MIN_PX ? LINE_MAX_SHARE_DESKTOP : LINE_MAX_SHARE_MOBILE;
  const maxScale = Math.max((scaleWidth * share) / (LINE_MIN_WIDTH_REM * 16), 1);
  const t = Math.min(off / (widestCents - IN_TUNE_CENTS), 1);
  return 1 + t * (maxScale - 1);
}
