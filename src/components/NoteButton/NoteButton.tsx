import styles from "./NoteButton.module.css";

type NoteButtonProps = {
  letter: string;
  /** Accessible name, e.g. "6th string, E2". */
  label: string;
  focused: boolean;
  onClick: () => void;
};

/** Circular button showing a single note letter. */
export function NoteButton({ letter, label, focused, onClick }: NoteButtonProps) {
  return (
    <button
      type="button"
      className={`${styles.note} ${focused ? styles.focused : ""}`}
      aria-label={label}
      aria-pressed={focused}
      onClick={onClick}
    >
      {letter}
    </button>
  );
}
