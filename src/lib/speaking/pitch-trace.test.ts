import { describe, expect, it } from "vitest";
import { frameF0, pitchTrace, toSemitones, trimTrace } from "./pitch-trace";

const RATE = 16000;
function tone(hz: number, seconds: number, amp = 0.5) {
  const out = new Float32Array(Math.round(seconds * RATE));
  for (let i = 0; i < out.length; i++) out[i] = amp * Math.sin((2 * Math.PI * hz * i) / RATE) + 0.2 * amp * Math.sin((4 * Math.PI * hz * i) / RATE);
  return out;
}

describe("pitch trace", () => {
  it("finds the pitch of a voiced frame within a few hertz", () => {
    for (const hz of [110, 200, 300]) expect(frameF0(tone(hz, 0.04), RATE)!).toBeCloseTo(hz, -1);
  });

  it("calls silence unvoiced", () => {
    expect(frameF0(new Float32Array(640), RATE)).toBeNull();
  });

  it("follows a high-then-low word, and trims the silence around it", () => {
    const sig = new Float32Array([...new Float32Array(1600), ...tone(240, 0.2), ...tone(160, 0.2), ...new Float32Array(1600)]);
    const trace = trimTrace(pitchTrace(sig, { sampleRate: RATE }));
    expect(trace[0]).not.toBeNull();
    const voiced = trace.filter((v): v is number => v !== null);
    expect(voiced[2]!).toBeGreaterThan(200);
    expect(voiced[voiced.length - 3]!).toBeLessThan(190);
    const st = toSemitones(trace).filter((v): v is number => v !== null);
    expect(st[2]!).toBeGreaterThan(0);
    expect(st[st.length - 3]!).toBeLessThan(0);
  });
});
