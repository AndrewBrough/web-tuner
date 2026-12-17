"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import {
  addCustomTuning,
  getCustomTunings,
  getServerCustomTunings,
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

  return { tunings, tuning, selectTuning: setTuningId, createTuning, setStringNote };
}
