export interface MicInput {
  analyser: AnalyserNode;
  sampleRate: number;
  close: () => void;
}

/**
 * Opens the microphone and routes it through filters into an analyser.
 * Call from a tap handler: iOS only allows audio to start after a gesture.
 */
export async function openMicInput(windowSize: number): Promise<MicInput> {
  // Create the context before any await so it counts as part of the tap.
  const context = new AudioContext();
  const resumed = context.resume();

  let stream: MediaStream;
  try {
    stream = await navigator.mediaDevices.getUserMedia({
      // Voice-call processing distorts pitch, so turn it all off.
      audio: {
        echoCancellation: false,
        noiseSuppression: false,
        autoGainControl: false,
      },
    });
    await resumed;
  } catch (error) {
    void context.close();
    throw error;
  }

  // iOS may suspend or interrupt the context (permission prompt, calls,
  // Siri). Keep nudging it back to running while the mic is open.
  const keepRunning = () => {
    if (context.state !== "running" && context.state !== "closed") {
      void context.resume();
    }
  };
  context.addEventListener("statechange", keepRunning);
  keepRunning();

  const source = context.createMediaStreamSource(stream);
  // Cut rumble below a baritone's low G1 (49 Hz) and hiss well above the
  // highest string's harmonics.
  const highPass = new BiquadFilterNode(context, {
    type: "highpass",
    frequency: 40,
  });
  const lowPass = new BiquadFilterNode(context, {
    type: "lowpass",
    frequency: 1200,
  });
  const analyser = new AnalyserNode(context, { fftSize: windowSize });

  source.connect(highPass).connect(lowPass).connect(analyser);

  return {
    analyser,
    sampleRate: context.sampleRate,
    close() {
      context.removeEventListener("statechange", keepRunning);
      stream.getTracks().forEach((track) => track.stop());
      void context.close();
    },
  };
}
