import { Button } from "../Button/Button";
import { TuningName } from "../TuningName/TuningName";
import styles from "./TuningTab.module.css";

type TuningTabProps = {
  name: string;
  open: boolean;
  onClick: () => void;
};

/** Bottom tab showing the current tuning; opens the tuning menu. */
export function TuningTab({ name, open, onClick }: TuningTabProps) {
  return (
    <Button
      size="lg"
      className={styles.tab}
      onClick={onClick}
      aria-haspopup="dialog"
      aria-expanded={open}
    >
      <TuningName name={name} />
      <svg
        className={`${styles.caret} ${open ? styles.open : ""}`}
        viewBox="0 0 12 12"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="m2.5 7.5 3.5-3 3.5 3"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
      </svg>
    </Button>
  );
}
