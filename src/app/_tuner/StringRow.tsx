import { NoteButton } from "@/components/NoteButton/NoteButton";
import { noteLetter, noteName, noteOctave } from "@/lib/music";
import type { GuitarString } from "@/lib/tunings";

type StringRowProps = {
  strings: GuitarString[];
  focusedIndex: number;
  /** When true, tapping the focused string again asks to change its note. */
  editable: boolean;
  onTap: (index: number) => void;
};

const ORDINALS = ["1st", "2nd", "3rd", "4th", "5th", "6th"];

/** e.g. "6th string" for index 0 of six strings. */
export function stringLabel(index: number, count: number) {
  return `${ORDINALS[count - 1 - index]} string`;
}

/** The six string buttons, lowest string on the left. */
export function StringRow({ strings, focusedIndex, editable, onTap }: StringRowProps) {
  return (
    <div className="mb-2 flex justify-center" role="group" aria-label="Strings">
      {strings.map((guitarString, index) => {
        const focused = index === focusedIndex;
        const hint = editable && focused ? ", tap to change note" : "";

        return (
          <NoteButton
            key={index}
            letter={noteLetter(guitarString.midi)}
            octave={noteOctave(guitarString.midi)}
            label={`${stringLabel(index, strings.length)}, ${noteName(guitarString.midi)}${hint}`}
            focused={focused}
            onClick={() => onTap(index)}
          />
        );
      })}
    </div>
  );
}
