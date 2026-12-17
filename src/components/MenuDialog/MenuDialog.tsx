"use client";

import type { ReactNode } from "react";
import { Modal } from "../Modal/Modal";
import styles from "./MenuDialog.module.css";

type MenuDialogProps = {
  open: boolean;
  title: string;
  onClose: () => void;
  /** Element to focus and scroll into view on open, e.g. the current item. */
  focusSelector?: string;
  /** The menu's <li> items. */
  children: ReactNode;
};

/**
 * A titled list of buttons in the shared Modal card, with no Cancel / Save.
 * Escape or a backdrop tap closes it.
 */
export function MenuDialog({
  open,
  title,
  onClose,
  focusSelector,
  children,
}: MenuDialogProps) {
  return (
    <Modal
      open={open}
      title={title}
      onCancel={onClose}
      focusSelector={focusSelector}
      className={styles.menu}
    >
      <ul className={styles.list}>{children}</ul>
    </Modal>
  );
}
