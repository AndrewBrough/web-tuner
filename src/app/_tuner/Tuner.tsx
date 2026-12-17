"use client";

import { useState } from "react";
import { TuningMenu } from "@/components/TuningMenu/TuningMenu";
import { TuningTab } from "@/components/TuningTab/TuningTab";
import { centsBetween, IN_TUNE_CENTS } from "@/lib/music";
import { DemoPitchSlider } from "./DemoPitchSlider";
import { FrequencyReadout } from "./FrequencyReadout";
import { MicPrompt } from "./MicPrompt";
import { NameTuningModal } from "./NameTuningModal";
import { PitchScale } from "./PitchScale/PitchScale";
import { StringNoteModal } from "./StringNoteModal";
import { stringLabel, StringRow } from "./StringRow";
import { useFrequencySource } from "./useFrequencySource";
import { useTunings } from "./useTunings";

type OpenModal = "menu" | "name" | "note" | null;

/** Tuner screen: owns state and lays out the page sections. */
export function Tuner() {
  const { tunings, tuning, selectTuning, createTuning, setStringNote } =
    useTunings();
  const [focusedIndex, setFocusedIndex] = useState(5);
  const [modal, setModal] = useState<OpenModal>(null);

  const target = tuning.strings[focusedIndex];
  const source = useFrequencySource(target.frequency);
  const { frequency, hearing } = source;
  const inTune =
    hearing &&
    Math.abs(centsBetween(frequency, target.frequency)) <= IN_TUNE_CENTS;

  // A dialog's close event arrives after the next modal may have opened,
  // so only clear the state if that dialog is still the open one.
  const closeModal = (which: OpenModal) => () =>
    setModal((current) => (current === which ? null : current));

  function tapString(index: number) {
    if (tuning.custom && index === focusedIndex) setModal("note");
    else setFocusedIndex(index);
  }

  return (
    <main className="mx-auto flex min-h-dvh max-w-[30rem] flex-col items-center pb-[max(0.5rem,env(safe-area-inset-bottom))]">
      {source.showDemo && (
        <DemoPitchSlider
          value={source.demoFrequency}
          onChange={source.setDemoFrequency}
        />
      )}
      <div className="flex w-full flex-1 flex-col items-center justify-center pt-6">
        <FrequencyReadout frequency={frequency} dimmed={!hearing} />
        <PitchScale
          frequency={frequency}
          strings={tuning.strings}
          focusedIndex={focusedIndex}
          inTune={inTune}
          scrollable={!source.live}
        />
      </div>
      <MicPrompt
        status={source.mic.status}
        onStart={source.mic.start}
        onStop={source.mic.stop}
      />
      <StringRow
        strings={tuning.strings}
        focusedIndex={focusedIndex}
        editable={Boolean(tuning.custom)}
        onTap={tapString}
      />
      <TuningTab
        name={tuning.name}
        open={modal === "menu"}
        onClick={() => setModal("menu")}
      />
      <TuningMenu
        open={modal === "menu"}
        options={tunings}
        selectedId={tuning.id}
        onSelect={(id) => {
          selectTuning(id);
          setModal(null);
        }}
        onCreate={() => setModal("name")}
        onClose={closeModal("menu")}
      />
      <NameTuningModal
        open={modal === "name"}
        onSave={(name) => {
          createTuning(name);
          setModal(null);
        }}
        onCancel={closeModal("name")}
      />
      <StringNoteModal
        open={modal === "note"}
        stringLabel={stringLabel(focusedIndex, tuning.strings.length)}
        currentMidi={target.midi}
        onSave={(midi) => {
          setStringNote(focusedIndex, midi);
          setModal(null);
        }}
        onCancel={closeModal("note")}
      />
    </main>
  );
}
