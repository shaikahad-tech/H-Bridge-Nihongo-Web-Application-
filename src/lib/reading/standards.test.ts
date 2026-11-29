import { describe, expect, it } from "vitest";
import {
  charsPerMinute,
  formatsFor,
  levelPaceCpm,
  mockChars,
  mockMinutes,
  mockSeconds,
  mockWeight,
  paceSeconds,
  STANDARDS,
  timeLimit,
} from "./standards";

describe("reading standards", () => {
  it("offers the official formats per level", () => {
    expect(formatsFor("N5")).toEqual(["short", "mid", "info"]);
    expect(formatsFor("N4")).toEqual(["short", "mid", "info"]);
    expect(formatsFor("N3")).toEqual(["short", "mid", "long", "info"]);
    expect(formatsFor("N2")).toEqual(["short", "mid", "integrated", "thematic", "info"]);
    expect(formatsFor("N1")).toEqual(["short", "mid", "long", "integrated", "thematic", "info"]);
  });

  it("derives ±20% length bands from the official targets", () => {
    expect(STANDARDS.N5.short!.band).toEqual([64, 96]);
    expect(STANDARDS.N4.short!.band).toEqual([80, 240]);
    expect(STANDARDS.N3.long!.band).toEqual([440, 660]);
    expect(STANDARDS.N2.thematic!.band).toEqual([720, 1080]);
    expect(STANDARDS.N1.long!.band).toEqual([800, 1200]);
    expect(STANDARDS.N1.info!.band).toEqual([560, 840]);
  });

  it("matches the official question counts per mock section", () => {
    const total = (l: keyof typeof STANDARDS) =>
      formatsFor(l).reduce((n, f) => n + STANDARDS[l][f]!.mock.passages * STANDARDS[l][f]!.mock.questionsEach, 0);
    expect(total("N5")).toBe(5);
    expect(total("N4")).toBe(8);
    expect(total("N3")).toBe(16);
    expect(total("N2")).toBe(21);
    expect(total("N1")).toBe(26);
  });

  it("gives reading the section time minus 45 s per language item", () => {
    expect(["N5", "N4", "N3", "N2", "N1"].map((l) => mockMinutes(l as "N5"))).toEqual([27, 39, 53, 65, 76]);
    expect(mockSeconds("N3")).toBe(3180);
  });

  it("splits a section's time by length and question count", () => {
    // N3: 4×(175+100) + 2×(350+300) + (550+400) + (600+200) = 4150
    expect(mockWeight("N3")).toBe(4150);
    expect(mockChars("N3")).toBe(2550);
    // A target-length N3 長文 with 4 questions: 3180 × 950 / 4150 ≈ 728 s → 730.
    expect(paceSeconds("N3", 550, 4)).toBe(730);
    // The mock mix at target length adds up to (about) the section time.
    const sum = formatsFor("N3").reduce((n, f) => {
      const s = STANDARDS.N3[f]!;
      const mid = (s.target[0] + s.target[1]) / 2;
      return n + s.mock.passages * paceSeconds("N3", mid, s.mock.questionsEach);
    }, 0);
    expect(Math.abs(sum - mockSeconds("N3"))).toBeLessThanOrEqual(30);
    expect(paceSeconds("N1", 10, 0)).toBe(60); // never under a minute
  });

  it("measures speed in characters per minute", () => {
    expect(charsPerMinute(550, 600)).toBe(55);
    expect(charsPerMinute(550, 0)).toBe(0);
    expect(levelPaceCpm("N3")).toBe(48);
  });

  it("lets the learner extend or turn off the limit", () => {
    expect(timeLimit(600, "paced")).toBe(600);
    expect(timeLimit(600, "extended")).toBe(900);
    expect(timeLimit(600, "untimed")).toBeNull();
  });
});
