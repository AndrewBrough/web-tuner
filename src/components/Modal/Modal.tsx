"use client";

import type { FormEvent, ReactNode } from "react";
import { useModalDialog } from "@/hooks/useModalDialog";
import { Button } from "../Button/Button";
import styles from "./Modal.module.css";

type ModalProps = {
  open: boolean;
  title: string;
  children?: ReactNode;
  onSave: () => void;
  onCancel: () => void;
  saveDisabled?: boolean;
  /** Button text; defaults to Save and Cancel. Save is always on the right. */
  saveLabel?: string;
  cancelLabel?: string;
};

/**
 * Centred card with a title, optional fields and Cancel / Save buttons. Uses a
 * native modal <dialog>: Escape or a backdrop tap cancels.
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
}: ModalProps) {
  const dialogRef = useModalDialog(open);

  function submit(event: FormEvent) {
    event.preventDefault();
    if (!saveDisabled) onSave();
  }

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-label={title}
      onClose={onCancel}
      onClick={(event) => {
        if (event.target === event.currentTarget) onCancel();
      }}
    >
      <form className={styles.card} onSubmit={submit}>
        <h2 className={styles.title}>{title}</h2>
        {children}
        <div className={styles.actions}>
          <Button onClick={onCancel}>{cancelLabel}</Button>
          <Button type="submit" variant="filled" disabled={saveDisabled}>
            {saveLabel}
          </Button>
        </div>
      </form>
    </dialog>
  );
}
