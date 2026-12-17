/** Saved light/dark choice. The <html data-theme> attribute drives the colours. */
export type Theme = "light" | "dark";

export const THEME_STORAGE_KEY = "web-tuner:theme";

/**
 * Runs in <head> before first paint so a saved dark theme never flashes
 * light. Kept as a plain string because it is inlined into the HTML.
 */
export const THEME_INIT_SCRIPT = `(function(){try{if(localStorage.getItem(${JSON.stringify(
  THEME_STORAGE_KEY,
)})==="dark")document.documentElement.dataset.theme="dark"}catch(e){}})()`;

/** The saved theme, or light when nothing is saved or storage is blocked. */
export function savedTheme(): Theme {
  try {
    return localStorage.getItem(THEME_STORAGE_KEY) === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
}

export function currentTheme(): Theme {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

/** Applies a theme and remembers it for next time. */
export function setTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Private mode or storage disabled: the theme still applies this visit.
  }
}

/**
 * Switches theme with a short cross-fade (the View Transitions API fades
 * the old page into the new one). Browsers without it, or people who ask
 * for reduced motion, get an instant switch. Only the toggle calls this, so
 * page load never animates.
 */
export function switchTheme(theme: Theme) {
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  if (reduceMotion || !document.startViewTransition) {
    setTheme(theme);
    return;
  }
  document.startViewTransition(() => setTheme(theme));
}
