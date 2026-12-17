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
  onToggleDemoSlider: () => void;
  onClose: () => void;
};

/** App settings, one button each; tapping a button steps its value on. */
export function OptionsMenu({
  open,
  settings,
  onCycleAccuracy,
  onToggleDemoSlider,
  onClose,
}: OptionsMenuProps) {
  return (
    <MenuDialog open={open} title="Options" onClose={onClose}>
      <li>
        <Button size="lg" bounce onClick={onCycleAccuracy}>
          Accuracy
          <span className={styles.value}>{settings.accuracyCents} cents</span>
        </Button>
      </li>
      <li className={styles.developer}>
        <h3 className={styles.heading}>Developer Settings</h3>
        <Button
          size="lg"
          bounce
          onClick={onToggleDemoSlider}
          aria-pressed={settings.demoSlider}
        >
          Demo slider
          <span className={styles.value}>
            {settings.demoSlider ? "On" : "Off"}
          </span>
        </Button>
      </li>
    </MenuDialog>
  );
}
