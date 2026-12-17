"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import {
  addCustomTuning,
  getCustomTunings,
  getServerCustomTunings,
  removeCustomTuning,
  renameCustomTuning,
  setCustomTuningNote,
  subscribeCustomTunings,
} from "@/lib/customTunings";
import { findTuning, TUNINGS } from "@/lib/tunings";

/** All tunings (saved custom ones first), the selected one, and edits. */
export function useTunings() {
  const custom = useSyncExternalStore(
    subscribeCustomTunings,
    getCustomTunings,
    getServerCustomTunings,
  );
  const tunings = useMemo(() => [...custom, ...TUNINGS], [custom]);
  const [tuningId, setTuningId] = useState(TUNINGS[0].id);
  const tuning = findTuning(tuningId, tunings);

  function createTuning(name: string) {
    setTuningId(addCustomTuning(name));
  }

  function setStringNote(index: number, midi: number) {
    if (tuning.custom) setCustomTuningNote(tuning.id, index, midi);
  }

  function renameTuning(name: string) {
    if (tuning.custom) renameCustomTuning(tuning.id, name);
  }

  /** Deletes the selected custom tuning and falls back to Standard. */
  function deleteTuning() {
    if (!tuning.custom) return;
    removeCustomTuning(tuning.id);
    setTuningId(TUNINGS[0].id);
  }

  return {
    tunings,
    tuning,
    selectTuning: setTuningId,
    createTuning,
    setStringNote,
    renameTuning,
    deleteTuning,
  };
}
