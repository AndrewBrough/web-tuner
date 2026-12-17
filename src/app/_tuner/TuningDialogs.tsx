"use client";

import { TuningMenu } from "@/components/TuningMenu/TuningMenu";
import { shownName } from "@/lib/tuningNames";
import { TUNINGS } from "@/lib/tunings";
import { DeleteTuningModal } from "./DeleteTuningModal";
import { NameTuningModal } from "./NameTuningModal";
import { StringNoteModal } from "./StringNoteModal";
import { stringLabel } from "./StringRow";
import type { useTunings } from "./useTunings";

export type OpenDialog = "menu" | "name" | "rename" | "note" | "delete" | null;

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
  renameTuning,
  deleteTuning,
}: TuningDialogsProps) {
  // A dialog's close event arrives after the next one may have opened, so
  // only move on if that dialog is still the open one.
  const closeTo = (which: OpenDialog, next: OpenDialog = null) => () =>
    setOpen((current) => (current === which ? next : current));
  const target = tuning.strings[focusedIndex];
  const customCount = tunings.filter((option) => option.custom).length;
  const names = tunings.map((option) => option.name);
  // Renaming may keep the current name (or change its case).
  const otherNames = names.filter((name) => name !== tuning.name);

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
        onEdit={() => setOpen("rename")}
        onClose={closeTo("menu")}
      />
      <NameTuningModal
        open={open === "name"}
        title="Custom tuning"
        defaultName={`Custom ${customCount + 1}`}
        takenNames={names}
        baseOptions={tunings}
        defaultBaseId={TUNINGS[0].id}
        onSave={(name, baseId) => {
          createTuning(name, baseId);
          setOpen(null);
        }}
        onCancel={closeTo("name")}
      />
      <NameTuningModal
        open={open === "rename"}
        title={`Rename "${shownName(tuning.name)}"`}
        defaultName={tuning.name}
        takenNames={otherNames}
        onSave={(name) => {
          renameTuning(name);
          setOpen(null);
        }}
        onCancel={closeTo("rename", "menu")}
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
