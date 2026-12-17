"use client";

import { useId, useState, type PointerEvent } from "react";
import styles from "./InfoTooltip.module.css";

type InfoTooltipProps = {
  /** What the tooltip explains. */
  children: string;
  /** Accessible name for the icon, e.g. "About base tuning". */
  label: string;
};

/**
 * Circled "i" that shows a short explanation above it on mouse hover, or
 * on tap (tap again, tap away or press Escape to hide).
 */
export function InfoTooltip({ children, label }: InfoTooltipProps) {
  const [open, setOpen] = useState(false);
  const tooltipId = useId();

  // Touch taps also send pointer enter/leave, so only mice hover.
  const hover = (show: boolean) => (event: PointerEvent) => {
    if (event.pointerType === "mouse") setOpen(show);
  };

  return (
    <span className={styles.wrapper}>
      <button
        type="button"
        className={styles.icon}
        aria-label={label}
        aria-describedby={open ? tooltipId : undefined}
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        onPointerEnter={hover(true)}
        onPointerLeave={hover(false)}
        onBlur={() => setOpen(false)}
        onKeyDown={(event) => {
          if (event.key === "Escape" && open) {
            // Close the tooltip, not the dialog around it.
            event.preventDefault();
            event.stopPropagation();
            setOpen(false);
          }
        }}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="2" />
          <path d="M12 11v6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <circle cx="12" cy="7.5" r="1.25" fill="currentColor" />
        </svg>
      </button>
      {open && (
        <span id={tooltipId} role="tooltip" className={styles.bubble}>
          {children}
        </span>
      )}
    </span>
  );
}
