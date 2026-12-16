"use client";

import { useEffect, useRef } from "react";
import { Button } from "../Button/Button";
import styles from "./TuningMenu.module.css";

type MenuOption = { id: string; name: string };

type TuningMenuProps = {
  open: boolean;
  options: MenuOption[];
  selectedId: string;
  onSelect: (id: string) => void;
  onClose: () => void;
};

/**
 * Centred list of tuning names. Uses a native modal <dialog>, which gives
 * focus trapping, Escape to close and focus return for free.
 */
export function TuningMenu({
  open,
  options,
  selectedId,
  onSelect,
  onClose,
}: TuningMenuProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      className={styles.menu}
      aria-label="Choose a tuning"
      onClose={onClose}
      onClick={(event) => {
        // Clicks on the backdrop land on the dialog element itself.
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <ul className={styles.list}>
        {options.map((option) => {
          const selected = option.id === selectedId;

          return (
            <li key={option.id}>
              <Button
                className={styles.option}
                variant={selected ? "filled" : "plain"}
                aria-current={selected || undefined}
                autoFocus={selected}
                onClick={() => onSelect(option.id)}
              >
                {option.name}
              </Button>
            </li>
          );
        })}
      </ul>
    </dialog>
  );
}
