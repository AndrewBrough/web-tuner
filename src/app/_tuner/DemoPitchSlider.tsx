import { formatHz } from "@/lib/music";

type DemoPitchSliderProps = {
  value: number;
  onChange: (frequency: number) => void;
};

/** Temporary stand-in for the microphone until pitch detection lands. */
export function DemoPitchSlider({ value, onChange }: DemoPitchSliderProps) {
  return (
    <label className="mt-4 flex w-full items-center gap-3 px-6 opacity-60">
      <span>Demo</span>
      <input
        className="flex-1 accent-note"
        type="range"
        min={70}
        max={400}
        step={0.1}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        aria-valuetext={formatHz(value)}
      />
    </label>
  );
}
