import { formatHz } from "@/lib/music";

/**
 * Large live frequency. Deliberately not an aria-live region: it will
 * update many times a second once the mic drives it.
 */
export function FrequencyReadout({ frequency }: { frequency: number }) {
  return (
    <p className="mt-10 mb-10 text-[4rem] leading-none font-bold tabular-nums">
      {formatHz(frequency)}
    </p>
  );
}
