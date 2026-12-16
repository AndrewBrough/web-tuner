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

  const source = context.createMediaStreamSource(stream);
  // Cut rumble below the low E and hiss well above the high E's harmonics.
  const highPass = new BiquadFilterNode(context, {
    type: "highpass",
    frequency: 60,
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
      stream.getTracks().forEach((track) => track.stop());
      void context.close();
    },
  };
}
