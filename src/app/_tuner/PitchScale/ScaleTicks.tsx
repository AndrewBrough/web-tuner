import { memo } from "react";
import { TICKS, xForMidi } from "./scaleGeometry";
import styles from "./PitchScale.module.css";

/** Static tick marks; memoised because they never change. */
export const ScaleTicks = memo(function ScaleTicks() {
  return TICKS.map(({ midi, major }) => (
    <span
      key={midi}
      className={`${styles.tick} ${major ? styles.major : ""}`}
      style={{ left: xForMidi(midi) }}
    />
  ));
});
