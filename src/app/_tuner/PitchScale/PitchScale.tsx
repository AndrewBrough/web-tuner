"use client";

import { useElementWidth } from "@/hooks/useElementWidth";
import { useSettings } from "@/hooks/useSettings";
import { centsBetween, midiForFrequency, noteName } from "@/lib/music";
import type { GuitarString } from "@/lib/tunings";
import { ScaleNoteLabel } from "./ScaleNoteLabel";
import { ScaleTicks } from "./ScaleTicks";
import { useNotePlayer } from "./useNotePlayer";
import { useScaleScroll } from "./useScaleScroll";
import {
  centreLineScale,
  LINE_MIN_WIDTH_REM,
  LINE_SMOOTH_MS,
  overlapsPin,
  pinSideFor,
  SCALE_NOTES,
  xForMidi,
} from "./scaleGeometry";
import styles from "./PitchScale.module.css";

type PitchScaleProps = {
  frequency: number;
  strings: GuitarString[];
  focusedIndex: number;
  inTune: boolean;
  /** When true (mic off) the user can slide the scale around. */
  scrollable: boolean;
};

/**
 * A ruler of ticks and every semitone's note and Hz that slides so the
 * live pitch sits under the fixed centre line. The focused note pins to the nearest edge
 * while it is off screen. Tapping a note plucks it. While `scrollable` the
 * scale can be slid by wheel, trackpad or a drag on the ticks.
 */
export function PitchScale({
  frequency,
  strings,
  focusedIndex,
  inTune,
  scrollable,
}: PitchScaleProps) {
  const [ref, width] = useElementWidth<HTMLElement>();
  const { accuracyCents } = useSettings();
  const { playingMidi, play } = useNotePlayer();
  const { centreMidi, transition } = useScaleScroll(
    ref,
    midiForFrequency(frequency),
    scrollable,
  );
  const offset = width / 2 - xForMidi(centreMidi);
  const focused = strings[focusedIndex];
  const pinSide = pinSideFor(xForMidi(focused.midi) + offset, width);
  const lineScale = centreLineScale(
    centsBetween(frequency, focused.frequency),
    width,
    accuracyCents,
  );
  const tuningMidis = new Set(strings.map((guitarString) => guitarString.midi));

  return (
    <section
      ref={ref}
      className={`${styles.scale} ${scrollable ? styles.scrollable : ""}`}
      aria-label={`Pitch scale, target ${noteName(focused.midi)}`}
    >
      {/* The pitch line only shows while listening (mic or demo slider). */}
      {!scrollable && (
        <span
          className={`${styles.centerLine} ${inTune ? styles.inTune : ""}`}
          style={{
            width: `${LINE_MIN_WIDTH_REM}rem`,
            transform: `translateX(-50%) scaleX(${lineScale})`,
            transition: `background-color 180ms ease, transform ${LINE_SMOOTH_MS}ms ease-out`,
          }}
          aria-hidden="true"
        />
      )}
      <div
        className={styles.strip}
        style={{
          transform: `translate3d(${offset}px, 0, 0)`,
          visibility: width ? "visible" : "hidden",
          transition,
        }}
      >
        <ScaleTicks focusedMidi={focused.midi} />
        {SCALE_NOTES.map((note) => {
          const x = xForMidi(note.midi);
          const isFocused = note.midi === focused.midi;
          const hidden =
            (isFocused && pinSide !== null) ||
            overlapsPin(x + offset, pinSide, width);

          return (
            <ScaleNoteLabel
              key={note.midi}
              guitarString={note}
              focused={isFocused}
              inTuning={tuningMidis.has(note.midi)}
              playing={note.midi === playingMidi}
              onPlay={play}
              hidden={hidden}
              x={x}
            />
          );
        })}
      </div>
      {pinSide && (
        <ScaleNoteLabel
          guitarString={focused}
          focused
          inTuning
          playing={focused.midi === playingMidi}
          onPlay={play}
          pinned={pinSide}
        />
      )}
    </section>
  );
}
