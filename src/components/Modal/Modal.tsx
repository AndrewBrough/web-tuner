"use client";

import type { FormEvent, ReactNode } from "react";
import { useModalDialog } from "@/hooks/useModalDialog";
import { useVisualViewport } from "@/hooks/useVisualViewport";
import { Button } from "../Button/Button";
import styles from "./Modal.module.css";

type ModalProps = {
  open: boolean;
  title: string;
  children?: ReactNode;
  /** Leave out for a modal without Cancel / Save, e.g. a menu. */
  onSave?: () => void;
  onCancel: () => void;
  saveDisabled?: boolean;
  /** Button text; defaults to Save and Cancel. Save is always on the right. */
  saveLabel?: string;
  cancelLabel?: string;
  /** Element to focus and scroll into view on open, e.g. the current item. */
  focusSelector?: string;
  className?: string;
};

/**
 * Centred card with a title, optional fields and Cancel / Save buttons (when
 * onSave is given). Uses a native modal <dialog>: Escape or a backdrop tap
 * cancels. Centres in the space left above a mobile keyboard.
 */
export function Modal({
  open,
  title,
  children,
  onSave,
  onCancel,
  saveDisabled,
  saveLabel = "Save",
  cancelLabel = "Cancel",
  focusSelector,
  className,
}: ModalProps) {
  const dialogRef = useModalDialog(open, focusSelector);
  // Keeps the card centred above an on-screen keyboard.
  useVisualViewport(dialogRef, open);

  function submit(event: FormEvent) {
    event.preventDefault();
    if (!saveDisabled) onSave?.();
  }

  return (
    <dialog
      ref={dialogRef}
      className={[styles.dialog, className].filter(Boolean).join(" ")}
      aria-label={title}
      onClose={onCancel}
      onClick={(event) => {
        if (event.target === event.currentTarget) onCancel();
      }}
    >
      <form className={styles.card} onSubmit={submit}>
        <h2 className={styles.title}>{title}</h2>
        {children}
        {onSave && (
          <div className={styles.actions}>
            <Button onClick={onCancel}>{cancelLabel}</Button>
            <Button type="submit" variant="filled" disabled={saveDisabled}>
              {saveLabel}
            </Button>
          </div>
        )}
      </form>
    </dialog>
  );
}
