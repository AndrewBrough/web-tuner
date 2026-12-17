"use client";

import { useLayoutEffect } from "react";
import { currentTheme, savedTheme, switchTheme } from "@/lib/theme";
import styles from "./ThemeToggle.module.css";

/**
 * Sun/moon button that flips between the light and dark themes. Both icons
 * render and CSS picks one from <html data-theme>, so the right icon shows
 * on first paint without waiting for React.
 */
export function ThemeToggle({ className }: { className?: string }) {
  // The head script sets the theme before first paint, but if React has to
  // re-render the page from scratch (a hydration mismatch, which Safari can
  // trigger) it rebuilds <html> and drops data-theme. Re-apply it before
  // paint so the saved theme always wins.
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = savedTheme();
  }, []);

  function toggle() {
    switchTheme(currentTheme() === "dark" ? "light" : "dark");
  }

  return (
    <button
      type="button"
      className={[styles.toggle, className].filter(Boolean).join(" ")}
      onClick={toggle}
      aria-label="Switch light or dark theme"
      title="Switch light or dark theme"
    >
      <svg className={styles.moon} viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
      </svg>
      <svg className={styles.sun} viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
      </svg>
    </button>
  );
}
