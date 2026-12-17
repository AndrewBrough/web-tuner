"use client";

import type { Settings } from "@/lib/settings";
import { Button } from "../Button/Button";
import { MenuDialog } from "../MenuDialog/MenuDialog";
import styles from "./OptionsMenu.module.css";

type OptionsMenuProps = {
  open: boolean;
  settings: Settings;
  /** Steps Accuracy on to its next value. */
  onCycleAccuracy: () => void;
  onClose: () => void;
};

/** App settings, one button each; tapping a button steps its value on. */
export function OptionsMenu({
  open,
  settings,
  onCycleAccuracy,
  onClose,
}: OptionsMenuProps) {
  return (
    <MenuDialog open={open} label="Options" onClose={onClose}>
      <li>
        <Button size="lg" bounce onClick={onCycleAccuracy}>
          Accuracy
          <span className={styles.value}>{settings.accuracyCents} cents</span>
        </Button>
      </li>
    </MenuDialog>
  );
}
