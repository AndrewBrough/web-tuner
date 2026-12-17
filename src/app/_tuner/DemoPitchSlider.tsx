import type { PointerEvent } from "react";
import { formatHz } from "@/lib/music";
import styles from "./DemoPitchSlider.module.css";

const MIN_HZ = 70;
const MAX_HZ = 400;
const STEP_HZ = 0.1;

type DemoPitchSliderProps = {
  value: number;
  onChange: (frequency: number) => void;
};

/**
 * Developer tool that stands in for the microphone: a bar across the top of
 * the screen that fills up to the chosen pitch. Touches anywhere on the bar
 * are handled here because iOS only lets a range input's thumb be dragged.
 */
export function DemoPitchSlider({ value, onChange }: DemoPitchSliderProps) {
  function moveTo(event: PointerEvent<HTMLDivElement>) {
    const { left, width } = event.currentTarget.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (event.clientX - left) / width));
    const hz = MIN_HZ + ratio * (MAX_HZ - MIN_HZ);
    onChange(Math.round(hz / STEP_HZ) * STEP_HZ);
  }

  return (
    <div
      className={styles.bar}
      onPointerDown={(event) => {
        if (event.button !== 0) return;
        event.currentTarget.setPointerCapture(event.pointerId);
        moveTo(event);
      }}
      onPointerMove={(event) => {
        if (event.currentTarget.hasPointerCapture(event.pointerId)) {
          moveTo(event);
        }
      }}
    >
      <div
        className={styles.fill}
        style={{
          transform: `scaleX(${(value - MIN_HZ) / (MAX_HZ - MIN_HZ)})`,
        }}
      />
      <span className={styles.value} aria-hidden="true">
        {formatHz(value)}
      </span>
      <input
        className={styles.input}
        type="range"
        min={MIN_HZ}
        max={MAX_HZ}
        step={STEP_HZ}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        aria-label="Demo pitch"
        aria-valuetext={formatHz(value)}
      />
    </div>
  );
}
