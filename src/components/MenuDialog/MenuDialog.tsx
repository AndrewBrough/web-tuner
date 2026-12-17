"use client";

import type { ReactNode } from "react";
import { useModalDialog } from "@/hooks/useModalDialog";
import styles from "./MenuDialog.module.css";

type MenuDialogProps = {
  open: boolean;
  label: string;
  onClose: () => void;
  /** Element to focus and scroll into view on open, e.g. the current item. */
  focusSelector?: string;
  /** The menu's <li> items. */
  children: ReactNode;
};

/**
 * Centred list of buttons over a blurred page. Uses a native modal <dialog>,
 * which gives focus trapping, Escape to close and focus return for free.
 */
export function MenuDialog({
  open,
  label,
  onClose,
  focusSelector,
  children,
}: MenuDialogProps) {
  const dialogRef = useModalDialog(open, focusSelector);

  return (
    <dialog
      ref={dialogRef}
      className={styles.menu}
      aria-label={label}
      onClose={onClose}
      onClick={(event) => {
        // Clicks on the backdrop land on the dialog element itself.
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <ul className={styles.list}>{children}</ul>
    </dialog>
  );
}
