import { formatHz } from "@/lib/music";

type FrequencyReadoutProps = {
  frequency: number;
  /** Fades the number when no sound is coming in. */
  dimmed: boolean;
};

/**
 * Large live frequency. Deliberately not an aria-live region: it
 * updates many times a second while the mic is listening.
 */
export function FrequencyReadout({ frequency, dimmed }: FrequencyReadoutProps) {
  return (
    <p
      className={`mb-10 text-[4rem] short:mb-4 short:text-[3rem] leading-none font-bold tabular-nums transition-opacity duration-300 ${dimmed ? "opacity-30" : ""}`}
    >
      {formatHz(frequency)}
    </p>
  );
}
