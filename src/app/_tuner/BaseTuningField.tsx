import { useId } from "react";
import { InfoTooltip } from "@/components/InfoTooltip/InfoTooltip";
import { shownName } from "@/lib/tuningNames";

type BaseTuningFieldProps = {
  options: { id: string; name: string }[];
  value: string;
  onChange: (id: string) => void;
};

/** Picks which tuning's notes a new custom tuning starts from. */
export function BaseTuningField({ options, value, onChange }: BaseTuningFieldProps) {
  const selectId = useId();

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={selectId}>Based on</label>
      <div className="flex items-center gap-2">
        <select
          id={selectId}
          className="min-w-0"
          value={value}
          onChange={(event) => onChange(event.target.value)}
        >
          {options.map((option) => (
            <option key={option.id} value={option.id}>
              {shownName(option.name)}
            </option>
          ))}
        </select>
        <InfoTooltip label="About the base tuning">
          Your new tuning starts with the same notes as the tuning you pick
          here. Change any string afterwards by tapping its note twice.
        </InfoTooltip>
      </div>
    </div>
  );
}
