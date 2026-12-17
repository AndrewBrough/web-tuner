/** How long a plucked note rings, in seconds. */
export const PLUCK_SECONDS = 2.5;

/** Seconds for the fundamental to fade by 60 dB. */
const DECAY_SECONDS = 3;

/**
 * Synthesises a plucked string at an exact frequency (Karplus-Strong).
 * A burst of noise circulates round a delay line one period long and
 * loses a little brightness each pass, like a real string. A first-order
 * allpass adds the fractional part of the period so the pitch is exact,
 * not rounded to whole samples (which would be ~5 cents off at E5).
 */
export function renderPluck(frequency: number, sampleRate: number) {
  const period = sampleRate / frequency;
  // The averaging filter below delays by half a sample; the allpass
  // makes up the rest. Keep its share in 0.1 to 1.1 for a flat response.
  let length = Math.floor(period - 0.5);
  let fraction = period - 0.5 - length;
  if (fraction < 0.1) {
    length -= 1;
    fraction += 1;
  }
  const allpass = (1 - fraction) / (1 + fraction);
  const loss = 10 ** ((-3 * period) / sampleRate / DECAY_SECONDS);

  const line = excite(length, frequency);
  const out = new Float32Array(Math.round(PLUCK_SECONDS * sampleRate));
  let index = 0;
  let previous = 0;
  let allpassIn = 0;
  let allpassOut = 0;

  for (let n = 0; n < out.length; n++) {
    const sample = line[index];
    out[n] = sample;
    const averaged = 0.5 * (sample + previous);
    previous = sample;
    allpassOut = allpass * averaged + allpassIn - allpass * allpassOut;
    allpassIn = averaged;
    line[index] = allpassOut * loss;
    index = index + 1 === length ? 0 : index + 1;
  }

  fadeOut(out, Math.round(0.3 * sampleRate));
  return out;
}

/** Noise softened for low notes so they thump rather than hiss. */
function excite(length: number, frequency: number) {
  const line = new Float32Array(length);
  const brightness = Math.min(1, 0.15 + frequency / 600);
  let smoothed = 0;
  let sum = 0;
  for (let i = 0; i < length; i++) {
    smoothed += brightness * (Math.random() * 2 - 1 - smoothed);
    line[i] = smoothed;
    sum += smoothed;
  }
  // Remove any DC offset so the note doesn't start with a click.
  const mean = sum / length;
  let peak = 0;
  for (let i = 0; i < length; i++) {
    line[i] -= mean;
    peak = Math.max(peak, Math.abs(line[i]));
  }
  for (let i = 0; i < length; i++) line[i] *= 0.9 / (peak || 1);
  return line;
}

function fadeOut(samples: Float32Array, fadeLength: number) {
  const start = samples.length - fadeLength;
  for (let i = start; i < samples.length; i++) {
    samples[i] *= (samples.length - i) / fadeLength;
  }
}
