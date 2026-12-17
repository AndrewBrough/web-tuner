import { isLongName, shownName } from "@/lib/tuningNames";
import styles from "./TuningName.module.css";

/**
 * A tuning's name as text: smaller past 25 characters, cut off with "…"
 * past 50 (the full name shows on hover).
 */
export function TuningName({ name }: { name: string }) {
  const shown = shownName(name);

  return (
    <span
      className={isLongName(name) ? styles.small : undefined}
      title={shown === name ? undefined : name}
    >
      {shown}
    </span>
  );
}
