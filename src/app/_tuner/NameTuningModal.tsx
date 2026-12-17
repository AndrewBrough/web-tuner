"use client";

import { useState } from "react";
import { Modal } from "@/components/Modal/Modal";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";

type NameTuningModalProps = {
  open: boolean;
  /** Pre-filled name, e.g. "Custom 6". */
  defaultName: string;
  /** Names already in use, presets included. Matched ignoring case. */
  takenNames: string[];
  onSave: (name: string) => void;
  onCancel: () => void;
};

/** Wait this long after typing stops before warning about a taken name. */
const WARNING_DELAY_MS = 500;

/** Asks for a name for a new custom tuning, pre-filled and selected. */
export function NameTuningModal({
  open,
  defaultName,
  takenNames,
  onSave,
  onCancel,
}: NameTuningModalProps) {
  // null until the user types, so the default stays current between opens.
  const [draft, setDraft] = useState<string | null>(null);
  const name = draft ?? defaultName;
  const trimmed = name.trim();
  const taken = takenNames.some(
    (takenName) => takenName.toLowerCase() === trimmed.toLowerCase(),
  );
  // Save is blocked straight away; only the message waits for a pause.
  const showWarning = useDebouncedValue(taken, WARNING_DELAY_MS) && taken;

  function close(save: boolean) {
    if (save) onSave(trimmed);
    else onCancel();
    setDraft(null);
  }

  return (
    <Modal
      open={open}
      title="Custom tuning"
      saveDisabled={!trimmed || taken}
      onSave={() => close(true)}
      onCancel={() => close(false)}
    >
      <label className="flex flex-col gap-2">
        Name
        <input
          type="text"
          value={name}
          maxLength={30}
          placeholder={`e.g. ${defaultName}`}
          autoComplete="off"
          aria-invalid={showWarning || undefined}
          aria-describedby="tuning-name-warning"
          // Selected on focus so typing replaces the default name.
          onFocus={(event) => event.target.select()}
          onChange={(event) => setDraft(event.target.value)}
        />
      </label>
      <p
        id="tuning-name-warning"
        className="m-0 -mt-2 min-h-5 text-sm text-warning"
        aria-live="polite"
      >
        {showWarning && `There's already a tuning called “${trimmed}”.`}
      </p>
    </Modal>
  );
}
