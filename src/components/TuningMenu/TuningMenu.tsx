"use client";

import { useModalDialog } from "@/hooks/useModalDialog";
import { Button } from "../Button/Button";
import { Divider } from "../Divider/Divider";
import styles from "./TuningMenu.module.css";

/** Custom options come first; a divider separates them from the rest. */
type MenuOption = { id: string; name: string; custom?: boolean };

type TuningMenuProps = {
  open: boolean;
  options: MenuOption[];
  selectedId: string;
  onSelect: (id: string) => void;
  onClose: () => void;
  /** Shows a "Custom tuning" item at the top of the list. */
  onCreate?: () => void;
  /** Shows a Delete button left of the selected option when it's custom. */
  onDelete?: (id: string) => void;
  /** Shows an Edit button right of the selected option when it's custom. */
  onEdit?: (id: string) => void;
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
  onDelete,
  onEdit,
}: TuningMenuProps) {
  // Opening focuses the current tuning and scrolls it into view.
  const dialogRef = useModalDialog(open, "[aria-current]");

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
        {options.map((option, index) => {
          const selected = option.id === selectedId;
          const afterCustom = !option.custom && options[index - 1]?.custom;

          return (
            <li key={option.id} className={styles.item}>
              {afterCustom && <Divider className={styles.divider} />}
              <span className={styles.row}>
                {selected && option.custom && onDelete && (
                  <Button
                    className={styles.delete}
                    aria-label={`Delete ${option.name}`}
                    onClick={() => onDelete(option.id)}
                  >
                    Delete
                  </Button>
                )}
                <Button
                  size="lg"
                  className={styles.name}
                  variant={selected ? "filled" : "plain"}
                  aria-current={selected || undefined}
                  onClick={() => onSelect(option.id)}
                >
                  {option.name}
                </Button>
                {selected && option.custom && onEdit && (
                  <Button
                    className={styles.edit}
                    aria-label={`Rename ${option.name}`}
                    onClick={() => onEdit(option.id)}
                  >
                    Edit
                  </Button>
                )}
              </span>
            </li>
          );
        })}
      </ul>
    </dialog>
  );
}
