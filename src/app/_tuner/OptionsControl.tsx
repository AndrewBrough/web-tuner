"use client";

import { useState } from "react";
import { Button } from "@/components/Button/Button";
import { OptionsMenu } from "@/components/OptionsMenu/OptionsMenu";
import { useSettings } from "@/hooks/useSettings";
import { nextAccuracy, toggleDemoSlider, updateSettings } from "@/lib/settings";

/** Plain "Options" text button that opens the options menu. */
export function OptionsControl({ className }: { className?: string }) {
  const [open, setOpen] = useState(false);
  const settings = useSettings();

  return (
    <>
      <Button
        bounce
        className={className}
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={open}
      >
        Options
      </Button>
      <OptionsMenu
        open={open}
        settings={settings}
        onCycleAccuracy={() =>
          updateSettings({ accuracyCents: nextAccuracy(settings.accuracyCents) })
        }
        onToggleDemoSlider={toggleDemoSlider}
        onClose={() => setOpen(false)}
      />
    </>
  );
}
