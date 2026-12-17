import { LINE_MIN_WIDTH_REM, LINE_SMOOTH_MS } from "./scaleGeometry";
import styles from "./PitchScale.module.css";

type CenterLineProps = {
  inTune: boolean;
  /** Horizontal stretch from centreLineScale; 1 is the in-tune width. */
  scale: number;
};

/** The fixed red/green pitch line, widened the further off pitch we are. */
export function CenterLine({ inTune, scale }: CenterLineProps) {
  return (
    <span
      className={`${styles.centerLine} ${inTune ? styles.inTune : ""}`}
      style={{
        width: `${LINE_MIN_WIDTH_REM}rem`,
        transform: `translateX(-50%) scaleX(${scale})`,
        transition: `background-color 180ms ease, transform ${LINE_SMOOTH_MS}ms ease-out`,
      }}
      aria-hidden="true"
    />
  );
}
