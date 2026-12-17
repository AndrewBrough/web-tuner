"use client";

import { useEffect, useEffectEvent } from "react";

/**
 * Calls `onPress` when a single key is pressed, ignoring presses with
 * modifiers or while typing in a form field.
 */
export function useKeyPress(key: string, onPress: () => void) {
  const press = useEffectEvent(onPress);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.metaKey || event.ctrlKey || event.altKey || event.repeat) return;
      if (event.key.toLowerCase() !== key) return;

      const { target } = event;
      const typing =
        target instanceof Element &&
        target.closest("input, textarea, select, [contenteditable]");
      if (typing) return;

      press();
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [key]);
}
