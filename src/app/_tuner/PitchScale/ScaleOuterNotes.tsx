import { noteLetter, noteOctave } from "@/lib/music";
import type { GuitarString } from "@/lib/tunings";
import {
  MAX_MIDI,
  MIN_MIDI,
  overlapsPin,
  type PinSide,
  xForMidi,
} from "./scaleGeometry";
import styles from "./PitchScale.module.css";

type ScaleOuterNotesProps = {
  strings: GuitarString[];
  /** Current strip offset and scale width, to hide notes under the pin. */
  offset: number;
  width: number;
  pinSide: PinSide;
};

/**
 * Small note names for every semitone below the lowest string and above
 * the highest, so you can see what lies just outside the tuning.
 */
export function ScaleOuterNotes({
  strings,
  offset,
  width,
  pinSide,
}: ScaleOuterNotesProps) {
  const midis = strings.map((guitarString) => guitarString.midi);
  const lowest = Math.min(...midis);
  const highest = Math.max(...midis);
  const outer = [];
  for (let midi = MIN_MIDI; midi <= MAX_MIDI; midi++) {
    if (midi < lowest || midi > highest) outer.push(midi);
  }

  return outer.map((midi) => {
    const x = xForMidi(midi);
    const hidden = overlapsPin(x + offset, pinSide, width);

    return (
      <span
        key={midi}
        className={`${styles.label} ${styles.outer} ${hidden ? styles.hidden : ""}`}
        style={{ left: x }}
        aria-hidden="true"
      >
        <span className={styles.letter}>
          <span>
            {noteLetter(midi)}
            <span className={styles.octave}>{noteOctave(midi)}</span>
          </span>
        </span>
      </span>
    );
  });
}
