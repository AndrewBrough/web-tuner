import { formatHz, noteLetter, noteOctave } from "@/lib/music";
import type { GuitarString } from "@/lib/tunings";
import styles from "./PitchScale.module.css";

type ScaleNoteLabelProps = {
  guitarString: GuitarString;
  focused: boolean;
  /** Notes the current tuning uses are large; the rest are faded. */
  inTuning: boolean;
  /** Left position on the strip; omit when pinned. */
  x?: number;
  pinned?: "left" | "right";
  hidden?: boolean;
};

/** A string's note and octave with its real frequency underneath. */
export function ScaleNoteLabel({
  guitarString,
  focused,
  inTuning,
  x,
  pinned,
  hidden,
}: ScaleNoteLabelProps) {
  const classes = [
    styles.label,
    inTuning ? styles.tuning : styles.offTuning,
    focused && styles.focused,
    pinned && styles[pinned],
    hidden && styles.hidden,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <span className={classes} style={x === undefined ? undefined : { left: x }}>
      <span className={styles.letter}>
        <span>
          {noteLetter(guitarString.midi)}
          <span className={styles.octave}>{noteOctave(guitarString.midi)}</span>
        </span>
      </span>
      <span className={styles.hz}>{formatHz(guitarString.frequency)}</span>
    </span>
  );
}
