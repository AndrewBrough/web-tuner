import { NoteButton } from "@/components/NoteButton/NoteButton";
import { noteLetter, noteName } from "@/lib/music";
import type { GuitarString } from "@/lib/tunings";

type StringRowProps = {
  strings: GuitarString[];
  focusedIndex: number;
  onFocus: (index: number) => void;
};

const ORDINALS = ["1st", "2nd", "3rd", "4th", "5th", "6th"];

/** The six string buttons, lowest string on the left. */
export function StringRow({ strings, focusedIndex, onFocus }: StringRowProps) {
  return (
    <div className="mb-2 flex justify-center" role="group" aria-label="Strings">
      {strings.map((guitarString, index) => (
        <NoteButton
          key={index}
          letter={noteLetter(guitarString.midi)}
          label={`${ORDINALS[strings.length - 1 - index]} string, ${noteName(guitarString.midi)}`}
          focused={index === focusedIndex}
          onClick={() => onFocus(index)}
        />
      ))}
    </div>
  );
}
