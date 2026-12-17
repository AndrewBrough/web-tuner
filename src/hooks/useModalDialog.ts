"use client";

import { useEffect, useRef } from "react";

/**
 * Opens or closes a native <dialog> as a modal to match `open`. On open,
 * an element matching `focusSelector` (if any) gets focus and is scrolled
 * to the middle of the dialog, so a long list shows the current item.
 */
export function useModalDialog(open: boolean, focusSelector?: string) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (!open) {
      if (dialog.open) dialog.close();
      return;
    }
    if (dialog.open) return;

    dialog.showModal();
    const target = focusSelector
      ? dialog.querySelector<HTMLElement>(focusSelector)
      : null;
    if (target) {
      target.focus({ preventScroll: true });
      target.scrollIntoView({ block: "center" });
    }
  }, [open, focusSelector]);

  return ref;
}
