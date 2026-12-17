import { getAudioContext, setAudioSession } from "./audioContext";
import { renderPluck } from "./pluck";

/** Keep ignoring the mic this long after a note stops, for room echo (ms). */
const ECHO_TAIL_MS = 150;
/** Fade for cutting off a note when another is tapped (s). */
const CUT_SECONDS = 0.03;

let current: { source: AudioBufferSourceNode; gain: GainNode } | null = null;
let soundingUntil = 0;
let micOpen = false;

/** True while a tapped note (or its echo) could reach the mic. */
export function isNoteSounding(now = performance.now()) {
  return now < soundingUntil;
}

/** The mic changes how iOS routes audio, so the player needs to know. */
export function setMicOpen(open: boolean) {
  micOpen = open;
}

/**
 * Plucks a string at the given frequency, cutting off any note already
 * playing. Call from a tap handler. Resolves when the note has finished.
 */
export function playPluck(frequency: number): Promise<void> {
  if (!micOpen) setAudioSession("playback");
  const context = getAudioContext();
  stopPluck();

  const samples = renderPluck(frequency, context.sampleRate);
  const buffer = context.createBuffer(1, samples.length, context.sampleRate);
  buffer.copyToChannel(samples, 0);

  const source = new AudioBufferSourceNode(context, { buffer });
  const gain = new GainNode(context, { gain: 0.8 });
  source.connect(gain).connect(context.destination);
  source.start();
  current = { source, gain };
  soundingUntil = performance.now() + buffer.duration * 1000 + ECHO_TAIL_MS;

  return new Promise((resolve) => {
    source.onended = () => {
      if (current?.source === source) current = null;
      gain.disconnect();
      resolve();
    };
  });
}

/** Quickly fades out the note that's playing, if any. */
export function stopPluck() {
  if (!current) return;
  const { source, gain } = current;
  const now = gain.context.currentTime;
  gain.gain.setTargetAtTime(0, now, CUT_SECONDS / 3);
  source.stop(now + CUT_SECONDS);
  current = null;
  soundingUntil = performance.now() + ECHO_TAIL_MS;
}
