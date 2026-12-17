/** Safari 16.4+ lets a page say how its audio should behave on iOS. */
type AudioSessionType = "auto" | "playback" | "play-and-record";
type NavigatorWithAudioSession = Navigator & {
  audioSession?: { type: AudioSessionType };
};

let shared: AudioContext | null = null;

/**
 * The app's one audio engine, shared by the mic and the note player.
 * Call from a tap handler the first time: iOS only allows audio to start
 * after a gesture.
 */
export function getAudioContext() {
  if (!shared || shared.state === "closed") shared = new AudioContext();
  if (shared.state !== "running") void shared.resume();
  return shared;
}

/**
 * Tells iOS what we're doing with audio. "playback" stops the silent switch
 * muting tapped notes; "play-and-record" is needed while the mic is open.
 * Other browsers ignore it.
 */
export function setAudioSession(type: AudioSessionType) {
  const session = (navigator as NavigatorWithAudioSession).audioSession;
  if (session && session.type !== type) session.type = type;
}
