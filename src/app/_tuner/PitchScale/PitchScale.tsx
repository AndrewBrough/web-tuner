"use client";

import { useElementWidth } from "@/hooks/useElementWidth";
import { midiForFrequency, noteName } from "@/lib/music";
import type { GuitarString } from "@/lib/tunings";
import { ScaleNoteLabel } from "./ScaleNoteLabel";
import { ScaleTicks } from "./ScaleTicks";
import { useNotePlayer } from "./useNotePlayer";
import { overlapsPin, pinSideFor, SCALE_NOTES, xForMidi } from "./scaleGeometry";
import styles from "./PitchScale.module.css";

type PitchScaleProps = {
  frequency: number;
  strings: GuitarString[];
  focusedIndex: number;
  inTune: boolean;
};

/**
 * A ruler of ticks and every semitone's note and Hz that slides so the
 * live pitch sits under the fixed centre line. The focused note pins to the nearest edge
 * while it is off screen. Tapping a note plucks it.
 */
export function PitchScale({
  frequency,
  strings,
  focusedIndex,
  inTune,
}: PitchScaleProps) {
  const [ref, width] = useElementWidth<HTMLElement>();
  const { playingMidi, play } = useNotePlayer();
  const offset = width / 2 - xForMidi(midiForFrequency(frequency));
  const focused = strings[focusedIndex];
  const pinSide = pinSideFor(xForMidi(focused.midi) + offset, width);
  const tuningMidis = new Set(strings.map((guitarString) => guitarString.midi));

  return (
    <section
      ref={ref}
      className={styles.scale}
      aria-label={`Pitch scale, target ${noteName(focused.midi)}`}
    >
      <span
        className={`${styles.centerLine} ${inTune ? styles.inTune : ""}`}
        aria-hidden="true"
      />
      <div
        className={styles.strip}
        style={{
          transform: `translate3d(${offset}px, 0, 0)`,
          visibility: width ? "visible" : "hidden",
        }}
      >
        <ScaleTicks />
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
