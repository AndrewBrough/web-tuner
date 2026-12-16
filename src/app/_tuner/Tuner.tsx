"use client";

import { useState } from "react";
import { TuningMenu } from "@/components/TuningMenu/TuningMenu";
import { TuningTab } from "@/components/TuningTab/TuningTab";
import { centsBetween, IN_TUNE_CENTS } from "@/lib/music";
import { findTuning, TUNINGS } from "@/lib/tunings";
import { DemoPitchSlider } from "./DemoPitchSlider";
import { FrequencyReadout } from "./FrequencyReadout";
import { MicPrompt } from "./MicPrompt";
import { PitchScale } from "./PitchScale/PitchScale";
import { StringRow } from "./StringRow";
import { SHOW_DEMO_SLIDER, useFrequencySource } from "./useFrequencySource";

/** Tuner screen: owns state and lays out the page sections. */
export function Tuner() {
  const [tuningId, setTuningId] = useState(TUNINGS[0].id);
  const [focusedIndex, setFocusedIndex] = useState(5);
  const [menuOpen, setMenuOpen] = useState(false);

  const tuning = findTuning(tuningId);
  const target = tuning.strings[focusedIndex];
  const source = useFrequencySource(target.frequency);
  const { frequency, hearing } = source;
  const inTune =
    hearing &&
    Math.abs(centsBetween(frequency, target.frequency)) <= IN_TUNE_CENTS;

  function selectTuning(id: string) {
    setTuningId(id);
    setMenuOpen(false);
  }

  return (
    <main className="mx-auto flex min-h-dvh max-w-[30rem] flex-col items-center overflow-hidden pb-[max(0.5rem,env(safe-area-inset-bottom))]">
      {SHOW_DEMO_SLIDER && (
        <DemoPitchSlider
          value={source.demoFrequency}
          onChange={source.setDemoFrequency}
        />
      )}
      <FrequencyReadout frequency={frequency} dimmed={!hearing} />
      <MicPrompt status={source.mic.status} onStart={source.mic.start} />
      <PitchScale
        frequency={frequency}
        strings={tuning.strings}
        focusedIndex={focusedIndex}
        inTune={inTune}
      />
      <div className="flex-1" />
      <StringRow
        strings={tuning.strings}
        focusedIndex={focusedIndex}
        onFocus={setFocusedIndex}
      />
      <TuningTab
        name={tuning.name}
        open={menuOpen}
        onClick={() => setMenuOpen(true)}
      />
      <TuningMenu
        open={menuOpen}
        options={TUNINGS}
        selectedId={tuningId}
        onSelect={selectTuning}
        onClose={() => setMenuOpen(false)}
      />
    </main>
  );
}
