"use client";

import { useState } from "react";
import { Modal } from "@/components/Modal/Modal";
import { formatHz, frequencyForMidi, noteName } from "@/lib/music";
import { STRING_MIDI_CHOICES } from "@/lib/tunings";

type StringNoteModalProps = {
  open: boolean;
  /** e.g. "6th string". */
  stringLabel: string;
  currentMidi: number;
  onSave: (midi: number) => void;
  onCancel: () => void;
};

/** Picks a new open-string note for one string of a custom tuning. */
export function StringNoteModal({
  open,
  stringLabel,
  currentMidi,
  onSave,
  onCancel,
}: StringNoteModalProps) {
  const [draft, setDraft] = useState<number | null>(null);
  const midi = draft ?? currentMidi;

  function close(save: boolean) {
    if (save) onSave(midi);
    else onCancel();
    setDraft(null);
  }

  return (
    <Modal
      open={open}
      title={stringLabel}
      onSave={() => close(true)}
      onCancel={() => close(false)}
    >
      <label className="flex flex-col gap-2">
        Note
        <select
          value={midi}
          onChange={(event) => setDraft(Number(event.target.value))}
        >
          {STRING_MIDI_CHOICES.map((choice) => (
            <option key={choice} value={choice}>
              {noteName(choice)} · {formatHz(frequencyForMidi(choice))}
            </option>
          ))}
        </select>
      </label>
    </Modal>
  );
}
