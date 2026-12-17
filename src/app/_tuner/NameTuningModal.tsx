"use client";

import { useState } from "react";
import { Modal } from "@/components/Modal/Modal";

type NameTuningModalProps = {
  open: boolean;
  /** Pre-filled name, e.g. "Custom 6". */
  defaultName: string;
  onSave: (name: string) => void;
  onCancel: () => void;
};

/** Asks for a name for a new custom tuning, pre-filled and selected. */
export function NameTuningModal({
  open,
  defaultName,
  onSave,
  onCancel,
}: NameTuningModalProps) {
  // null until the user types, so the default stays current between opens.
  const [draft, setDraft] = useState<string | null>(null);
  const name = draft ?? defaultName;
  const trimmed = name.trim();

  function close(save: boolean) {
    if (save) onSave(trimmed);
    else onCancel();
    setDraft(null);
  }

  return (
    <Modal
      open={open}
      title="Custom tuning"
      saveDisabled={!trimmed}
      onSave={() => close(true)}
      onCancel={() => close(false)}
    >
      <label className="flex flex-col gap-2">
        Name
        <input
          type="text"
          value={name}
          maxLength={30}
          autoComplete="off"
          // Selected on focus so typing replaces the default name.
          onFocus={(event) => event.target.select()}
          onChange={(event) => setDraft(event.target.value)}
        />
      </label>
    </Modal>
  );
}
