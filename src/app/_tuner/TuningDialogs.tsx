"use client";

import { TuningMenu } from "@/components/TuningMenu/TuningMenu";
import { DeleteTuningModal } from "./DeleteTuningModal";
import { NameTuningModal } from "./NameTuningModal";
import { StringNoteModal } from "./StringNoteModal";
import { stringLabel } from "./StringRow";
import type { useTunings } from "./useTunings";

export type OpenDialog = "menu" | "name" | "note" | "delete" | null;

type TuningDialogsProps = ReturnType<typeof useTunings> & {
  open: OpenDialog;
  setOpen: (dialog: OpenDialog | ((current: OpenDialog) => OpenDialog)) => void;
  focusedIndex: number;
};

/** The tuning menu and the modals for creating, editing and deleting tunings. */
export function TuningDialogs({
  open,
  setOpen,
  focusedIndex,
  tunings,
  tuning,
  selectTuning,
  createTuning,
  setStringNote,
  deleteTuning,
}: TuningDialogsProps) {
  // A dialog's close event arrives after the next one may have opened, so
  // only move on if that dialog is still the open one.
  const closeTo = (which: OpenDialog, next: OpenDialog = null) => () =>
    setOpen((current) => (current === which ? next : current));
  const target = tuning.strings[focusedIndex];
  const customCount = tunings.filter((option) => option.custom).length;

  return (
    <>
      <TuningMenu
        open={open === "menu"}
        options={tunings}
        selectedId={tuning.id}
        onSelect={(id) => {
          selectTuning(id);
          setOpen(null);
        }}
        onCreate={() => setOpen("name")}
        onDelete={() => setOpen("delete")}
        onClose={closeTo("menu")}
      />
      <NameTuningModal
        open={open === "name"}
        defaultName={`Custom ${customCount + 1}`}
        takenNames={tunings.map((option) => option.name)}
        onSave={(name) => {
          createTuning(name);
          setOpen(null);
        }}
        onCancel={closeTo("name")}
      />
      <StringNoteModal
        open={open === "note"}
        stringLabel={stringLabel(focusedIndex, tuning.strings.length)}
        currentMidi={target.midi}
        onSave={(midi) => {
          setStringNote(focusedIndex, midi);
          setOpen(null);
        }}
        onCancel={closeTo("note")}
      />
      <DeleteTuningModal
        open={open === "delete"}
        name={tuning.name}
        onConfirm={() => {
          deleteTuning();
          setOpen(null);
        }}
        onCancel={closeTo("delete", "menu")}
      />
    </>
  );
}
