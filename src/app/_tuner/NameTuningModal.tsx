"use client";

import { Modal } from "@/components/Modal/Modal";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";
import { useId, useState } from "react";
import { MAX_NAME_INPUT_CHARS } from "@/lib/tuningNames";
import { BaseTuningField } from "./BaseTuningField";

type NameTuningModalProps = {
  open: boolean;
  title: string;
  /** Pre-filled name, e.g. "Custom 6". */
  defaultName: string;
  /** Names already in use, presets included. Matched ignoring case. */
  takenNames: string[];
  /** When given, shows a "Based on" picker, starting on defaultBaseId. */
  baseOptions?: { id: string; name: string }[];
  defaultBaseId?: string;
  onSave: (name: string, baseId?: string) => void;
  onCancel: () => void;
};

/** Wait this long after typing stops before warning about a taken name. */
const WARNING_DELAY_MS = 500;

/** Asks for a custom tuning name, pre-filled and selected. */
export function NameTuningModal({
  open,
  title,
  defaultName,
  takenNames,
  baseOptions,
  defaultBaseId,
  onSave,
  onCancel,
}: NameTuningModalProps) {
  const warningId = useId();
  // null until the user changes them, so defaults stay current between opens.
  const [draft, setDraft] = useState<string | null>(null);
  const [baseDraft, setBaseDraft] = useState<string | null>(null);
  const name = draft ?? defaultName;
  const baseId = baseDraft ?? defaultBaseId ?? baseOptions?.[0]?.id;
  const trimmed = name.trim();
  const taken = takenNames.some(
    (takenName) => takenName.toLowerCase() === trimmed.toLowerCase(),
  );
  // Save is blocked straight away; only the message waits for a pause.
  const showWarning = useDebouncedValue(taken, WARNING_DELAY_MS) && taken;

  function close(save: boolean) {
    if (save) onSave(trimmed, baseId);
    else onCancel();
    setDraft(null);
    setBaseDraft(null);
  }

  return (
    <Modal
      open={open}
      title={title}
      saveDisabled={!trimmed || taken}
      onSave={() => close(true)}
      onCancel={() => close(false)}
    >
      <label className="flex flex-col gap-2">
        <input
          type="text"
          value={name}
          maxLength={MAX_NAME_INPUT_CHARS}
          placeholder={`e.g. ${defaultName}`}
          autoComplete="off"
          aria-invalid={showWarning || undefined}
          aria-describedby={showWarning ? warningId : undefined}
          // Selected on focus so typing replaces the default name.
          onFocus={(event) => event.target.select()}
          onChange={(event) => setDraft(event.target.value)}
        />
      </label>
      {/* Only rendered with a message, so it leaves no gap otherwise. */}
      {showWarning && (
        <p id={warningId} className="m-0 -mt-2 text-sm text-warning" role="alert">
          There&apos;s already a tuning called “{trimmed}”.
        </p>
      )}
      {baseOptions && baseId && (
        <BaseTuningField
          options={baseOptions}
          value={baseId}
          onChange={setBaseDraft}
        />
      )}
    </Modal>
  );
}
