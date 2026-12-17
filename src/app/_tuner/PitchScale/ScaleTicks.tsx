import { memo } from "react";
import { TICKS, xForMidi } from "./scaleGeometry";
import styles from "./PitchScale.module.css";

type ScaleTicksProps = {
  /** The selected string's note; its tick is drawn taller and thicker. */
  focusedMidi: number;
};

/** Tick marks; memoised so they only re-render when the selection changes. */
export const ScaleTicks = memo(function ScaleTicks({
  focusedMidi,
}: ScaleTicksProps) {
  return TICKS.map(({ midi, major }) => {
    const classes = [
      styles.tick,
      major && styles.major,
      midi === focusedMidi && styles.focusedTick,
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <span key={midi} className={classes} style={{ left: xForMidi(midi) }} />
    );
  });
});
