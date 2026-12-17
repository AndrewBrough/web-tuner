"use client";

import { useElementWidth } from "@/hooks/useElementWidth";
import { midiForFrequency, noteName } from "@/lib/music";
import type { GuitarString } from "@/lib/tunings";
import { ScaleNoteLabel } from "./ScaleNoteLabel";
import { ScaleOuterNotes } from "./ScaleOuterNotes";
import { ScaleTicks } from "./ScaleTicks";
import { overlapsPin, pinSideFor, xForMidi } from "./scaleGeometry";
import styles from "./PitchScale.module.css";

type PitchScaleProps = {
  frequency: number;
  strings: GuitarString[];
  focusedIndex: number;
  inTune: boolean;
};

/**
 * A strip of ticks and string notes that slides so the live pitch sits
 * under the fixed centre line. The focused note pins to the nearest edge
 * while it is off screen.
 */
export function PitchScale({
  frequency,
  strings,
  focusedIndex,
  inTune,
}: PitchScaleProps) {
  const [ref, width] = useElementWidth<HTMLElement>();
  const offset = width / 2 - xForMidi(midiForFrequency(frequency));
  const focused = strings[focusedIndex];
  const pinSide = pinSideFor(xForMidi(focused.midi) + offset, width);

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
        <ScaleOuterNotes
          strings={strings}
          offset={offset}
          width={width}
          pinSide={pinSide}
        />
        {strings.map((guitarString, index) => {
          const x = xForMidi(guitarString.midi);
          const hidden =
            (index === focusedIndex && pinSide !== null) ||
            overlapsPin(x + offset, pinSide, width);

          return (
            <ScaleNoteLabel
              key={index}
              guitarString={guitarString}
              focused={index === focusedIndex}
              hidden={hidden}
              x={x}
            />
          );
        })}
      </div>
      {pinSide && (
        <ScaleNoteLabel guitarString={focused} focused pinned={pinSide} />
      )}
    </section>
  );
}
