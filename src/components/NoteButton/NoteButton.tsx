import styles from "./NoteButton.module.css";

type NoteButtonProps = {
  letter: string;
  /** Octave number shown small after the letter, e.g. 2 for E2. */
  octave?: number;
  /** Accessible name, e.g. "6th string, E2". */
  label: string;
  focused: boolean;
  onClick: () => void;
};

/** Circular button showing a note letter and, optionally, its octave. */
export function NoteButton({ letter, octave, label, focused, onClick }: NoteButtonProps) {
  return (
    <button
      type="button"
      className={`${styles.note} ${focused ? styles.focused : ""}`}
      aria-label={label}
      aria-pressed={focused}
      onClick={onClick}
    >
      <span>
        {letter}
        {octave !== undefined && <span className={styles.octave}>{octave}</span>}
      </span>
    </button>
  );
}
