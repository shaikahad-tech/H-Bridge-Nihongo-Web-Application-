/**
 * Pitch (F0) tracing for the pronunciation page (pure; unit-tested).
 *
 * A plain autocorrelation estimate per frame, good enough to show the rise
 * and fall of a word next to the model — a picture to compare by eye, never
 * a score. Frames that are too quiet or not periodic are unvoiced (null).
 */
export interface TraceOptions {
  sampleRate: number;
  /** Frame length and hop in seconds. */
  frame?: number;
  hop?: number;
  minHz?: number;
  maxHz?: number;
  /** RMS below this is silence. */
  silence?: number;
  /** Normalised autocorrelation below this is unvoiced. */
  clarity?: number;
}

/** F0 of one frame in Hz, or null. */
export function frameF0(frame: Float32Array, sampleRate: number, minHz = 70, maxHz = 450, silence = 0.01, clarity = 0.5): number | null {
  const n = frame.length;
  let energy = 0;
  for (let i = 0; i < n; i++) energy += frame[i]! * frame[i]!;
  if (Math.sqrt(energy / n) < silence) return null;
  const minLag = Math.floor(sampleRate / maxHz);
  const maxLag = Math.min(Math.ceil(sampleRate / minHz), n - 1);
  const r = new Float64Array(maxLag + 2);
  let best = -1;
  for (let lag = minLag; lag <= maxLag; lag++) {
    let sum = 0;
    let e1 = 0;
    let e2 = 0;
    for (let i = 0; i + lag < n; i++) {
      sum += frame[i]! * frame[i + lag]!;
      e1 += frame[i]! * frame[i]!;
      e2 += frame[i + lag]! * frame[i + lag]!;
    }
    r[lag] = sum / (Math.sqrt(e1 * e2) || 1);
    if (r[lag]! > best) best = r[lag]!;
  }
  if (best < clarity) return null;
  // The first peak close to the best one: multiples of the period correlate
  // almost as well, and picking them would halve the pitch (octave errors).
  let bestLag = 0;
  for (let lag = minLag; lag <= maxLag; lag++) {
    const peak = r[lag]! >= r[lag - 1]! && r[lag]! >= r[lag + 1]!;
    if (peak && r[lag]! >= 0.9 * best) {
      bestLag = lag;
      break;
    }
  }
  if (!bestLag) return null;
  return sampleRate / bestLag;
}

/** The F0 contour of a recording: one value (Hz or null) per hop. */
export function pitchTrace(samples: Float32Array, opts: TraceOptions): (number | null)[] {
  const frame = Math.round((opts.frame ?? 0.04) * opts.sampleRate);
  const hop = Math.round((opts.hop ?? 0.01) * opts.sampleRate);
  const out: (number | null)[] = [];
  for (let start = 0; start + frame <= samples.length; start += hop)
    out.push(frameF0(samples.subarray(start, start + frame), opts.sampleRate, opts.minHz, opts.maxHz, opts.silence, opts.clarity));
  return out;
}

/** Semitones relative to the speaker's median voiced F0 — so a man's and a woman's voice compare. */
export function toSemitones(trace: (number | null)[]): (number | null)[] {
  const voiced = trace.filter((v): v is number => v !== null).sort((a, b) => a - b);
  if (!voiced.length) return trace.map(() => null);
  const median = voiced[Math.floor(voiced.length / 2)]!;
  return trace.map((v) => (v === null ? null : 12 * Math.log2(v / median)));
}

/** Leading and trailing silence removed. */
export function trimTrace<T>(trace: (T | null)[]): (T | null)[] {
  const first = trace.findIndex((v) => v !== null);
  if (first < 0) return [];
  let last = trace.length - 1;
  while (trace[last] === null) last--;
  return trace.slice(first, last + 1);
}
