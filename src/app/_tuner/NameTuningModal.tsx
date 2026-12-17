"use client";

import { useState } from "react";
import { Modal } from "@/components/Modal/Modal";

type NameTuningModalProps = {
  open: boolean;
  onSave: (name: string) => void;
  onCancel: () => void;
};

/** Asks for a name for a new custom tuning. */
export function NameTuningModal({ open, onSave, onCancel }: NameTuningModalProps) {
  const [name, setName] = useState("");
  const trimmed = name.trim();

  function close(save: boolean) {
    if (save) onSave(trimmed);
    else onCancel();
    setName("");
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
          placeholder="e.g. Drop C♯"
          autoComplete="off"
          onChange={(event) => setName(event.target.value)}
        />
      </label>
    </Modal>
  );
}
