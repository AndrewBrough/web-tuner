"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { frequencyForMidi } from "@/lib/music";
import { playPluck, stopPluck } from "@/lib/notePlayer";

/** Plays a plucked note on tap and reports which one is ringing. */
export function useNotePlayer() {
  const [playingMidi, setPlayingMidi] = useState<number | null>(null);
  const latest = useRef(0);

  const play = useCallback((midi: number) => {
    const id = ++latest.current;
    setPlayingMidi(midi);
    void playPluck(frequencyForMidi(midi)).then(() => {
      // A newer tap owns the state now; leave it alone.
      if (latest.current === id) setPlayingMidi(null);
    });
  }, []);

  useEffect(() => stopPluck, []);

  return { playingMidi, play };
}
