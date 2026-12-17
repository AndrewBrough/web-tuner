"use client";

import { useState } from "react";
import { useHydrated } from "@/hooks/useHydrated";
import { ThemeToggle } from "@/components/ThemeToggle/ThemeToggle";
import { TuningTab } from "@/components/TuningTab/TuningTab";
import { centsBetween, frequencyForMidi, IN_TUNE_CENTS } from "@/lib/music";
import { DemoPitchSlider } from "./DemoPitchSlider";
import { FrequencyReadout } from "./FrequencyReadout";
import { MicPrompt } from "./MicPrompt";
import { OptionsControl } from "./OptionsControl";
import { PitchScale } from "./PitchScale/PitchScale";
import { StringRow } from "./StringRow";
import { type OpenDialog, TuningDialogs } from "./TuningDialogs";
import { useFrequencySource } from "./useFrequencySource";
import { useTunings } from "./useTunings";

/** Tuner screen: owns state and lays out the page sections. */
export function Tuner() {
  const tunings = useTunings();
  const { tuning } = tunings;
  const [focusedIndex, setFocusedIndex] = useState(5);
  // The tuning comes from the URL and localStorage, which the static HTML
  // can't know, so hide the tuner until the client has resolved it.
  const hydrated = useHydrated();
  const [modal, setModal] = useState<OpenDialog>(null);

  const target = tuning.strings[focusedIndex];
  const source = useFrequencySource(target.frequency);
  const { frequency, hearing } = source;
  // While the scale is scrolled by hand, the readout shows its centre.
  const [scrolledMidi, setScrolledMidi] = useState<number | null>(null);
  const inTune =
    hearing &&
    Math.abs(centsBetween(frequency, target.frequency)) <= IN_TUNE_CENTS;

  function tapString(index: number) {
    if (tuning.custom && index === focusedIndex) setModal("note");
    else setFocusedIndex(index);
  }

  return (
    <main className={`${hydrated ? "" : "until-hydrated"} ${source.showDemo ? "[--top-bar:var(--demo-bar-height)]" : "[--top-bar:0rem]"} mx-auto flex min-h-dvh max-w-[30rem] flex-col items-center pt-[calc(env(safe-area-inset-top)+var(--top-bar))] pb-[max(0.5rem,env(safe-area-inset-bottom))]`}>
      <ThemeToggle className="visible fixed top-[calc(max(0.5rem,env(safe-area-inset-top))+var(--top-bar))] left-[max(0.5rem,env(safe-area-inset-left))] z-10" />
      <OptionsControl className="visible fixed top-[calc(max(0.5rem,env(safe-area-inset-top))+var(--top-bar))] right-[max(0.5rem,env(safe-area-inset-right))] z-10" />
      {source.showDemo && (
        <DemoPitchSlider
          value={source.demoFrequency}
          onChange={source.setDemoFrequency}
        />
      )}
      <div className="flex w-full flex-1 flex-col items-center justify-center pt-6 short:pt-2">
        <FrequencyReadout
          frequency={
            scrolledMidi === null ? frequency : frequencyForMidi(scrolledMidi)
          }
          dimmed={!hearing && scrolledMidi === null}
        />
        <PitchScale
          frequency={frequency}
          strings={tuning.strings}
          focusedIndex={focusedIndex}
          inTune={inTune}
          scrollable={!source.live}
          onScrolledMidi={setScrolledMidi}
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
      <TuningDialogs
        {...tunings}
        open={modal}
        setOpen={setModal}
        focusedIndex={focusedIndex}
      />
    </main>
  );
}
