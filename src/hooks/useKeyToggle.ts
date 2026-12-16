"use client";

import { useEffect, useState } from "react";

/**
 * Toggles a boolean when a single key is pressed, ignoring presses with
 * modifiers or while typing in a form field.
 */
export function useKeyToggle(key: string, initial = false) {
  const [on, setOn] = useState(initial);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.metaKey || event.ctrlKey || event.altKey || event.repeat) return;
      if (event.key.toLowerCase() !== key) return;

      const { target } = event;
      const typing =
        target instanceof Element &&
        target.closest("input, textarea, select, [contenteditable]");
      if (typing) return;

      setOn((value) => !value);
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [key]);

  return on;
}
