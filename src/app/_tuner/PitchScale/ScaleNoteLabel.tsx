import { formatHz, noteLetter } from "@/lib/music";
import type { GuitarString } from "@/lib/tunings";
import styles from "./PitchScale.module.css";

type ScaleNoteLabelProps = {
  guitarString: GuitarString;
  focused: boolean;
  /** Left position on the strip; omit when pinned. */
  x?: number;
  pinned?: "left" | "right";
  hidden?: boolean;
};

/** A string's note letter with its real frequency underneath. */
export function ScaleNoteLabel({
  guitarString,
  focused,
  x,
  pinned,
  hidden,
}: ScaleNoteLabelProps) {
  const classes = [
    styles.label,
    focused && styles.focused,
    pinned && styles[pinned],
    hidden && styles.hidden,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <span className={classes} style={x === undefined ? undefined : { left: x }}>
      <span className={styles.letter}>{noteLetter(guitarString.midi)}</span>
      <span className={styles.hz}>{formatHz(guitarString.frequency)}</span>
    </span>
  );
}
