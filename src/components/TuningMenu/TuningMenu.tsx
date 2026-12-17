"use client";

import { useModalDialog } from "@/hooks/useModalDialog";
import { Button } from "../Button/Button";
import styles from "./TuningMenu.module.css";

type MenuOption = { id: string; name: string };

type TuningMenuProps = {
  open: boolean;
  options: MenuOption[];
  selectedId: string;
  onSelect: (id: string) => void;
  onClose: () => void;
  /** Shows a "Custom tuning" item at the top of the list. */
  onCreate?: () => void;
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
  onCreate,
}: TuningMenuProps) {
  const dialogRef = useModalDialog(open);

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
        {onCreate && (
          <li>
            <Button size="lg" className={styles.create} onClick={onCreate}>
              + Custom tuning
            </Button>
          </li>
        )}
        {options.map((option) => {
          const selected = option.id === selectedId;

          return (
            <li key={option.id}>
              <Button
                size="lg"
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
