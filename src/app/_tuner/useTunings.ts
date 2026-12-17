"use client";

import { useMemo, useSyncExternalStore } from "react";
import { useUrlParam } from "@/hooks/useUrlParam";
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
  // The selection lives in ?tuning= so it survives a refresh. Standard
  // leaves the URL clean; an unknown id (e.g. a custom tuning from another
  // browser) falls back to Standard.
  const [tuningParam, setTuningParam] = useUrlParam("tuning");
  const tuning = findTuning(tuningParam ?? TUNINGS[0].id, tunings);

  function setTuningId(id: string) {
    setTuningParam(id === TUNINGS[0].id ? null : id);
  }

  /** Saves a new custom tuning, copying the notes of `baseId` if given. */
  function createTuning(name: string, baseId?: string) {
    const base = baseId ? findTuning(baseId, tunings) : undefined;
    const midi = base?.strings.map((guitarString) => guitarString.midi);
    setTuningId(addCustomTuning(name, midi));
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
