import { formatHz, noteLetter, noteName, noteOctave } from "@/lib/music";
import type { GuitarString } from "@/lib/tunings";
import styles from "./PitchScale.module.css";

type ScaleNoteLabelProps = {
  guitarString: GuitarString;
  focused: boolean;
  /** Notes the current tuning uses are large; the rest are faded. */
  inTuning: boolean;
  /** True while this note's tapped sound is ringing. */
  playing: boolean;
  onPlay: (midi: number) => void;
  /** Left position on the strip; omit when pinned. */
  x?: number;
  pinned?: "left" | "right";
  hidden?: boolean;
};

/** A tappable note and octave with its real frequency underneath. */
export function ScaleNoteLabel({
  guitarString,
  focused,
  inTuning,
  playing,
  onPlay,
  x,
  pinned,
  hidden,
}: ScaleNoteLabelProps) {
  const classes = [
    styles.label,
    inTuning ? styles.tuning : styles.offTuning,
    focused && styles.focused,
    playing && styles.playing,
    pinned && styles[pinned],
    hidden && styles.hidden,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      type="button"
      className={classes}
      style={x === undefined ? undefined : { left: x }}
      aria-label={`Play ${noteName(guitarString.midi)}`}
      aria-pressed={playing}
      tabIndex={hidden ? -1 : undefined}
      onClick={() => onPlay(guitarString.midi)}
    >
      <span className={styles.letter}>
        <span>
          {noteLetter(guitarString.midi)}
          <span className={styles.octave}>{noteOctave(guitarString.midi)}</span>
        </span>
      </span>
      <span className={styles.hz}>{formatHz(guitarString.frequency)}</span>
    </button>
  );
}
