import { describe, expect, it } from "vitest";
import { accentIndex, parseKanjiumAccents } from "./pitch-data";

describe("parseKanjiumAccents", () => {
  it("reads word, reading and accents, with kana words that have no reading", () => {
    const { entries, skipped } = parseKanjiumAccents("雨\tあめ\t1\n飴\tあめ\t0\nあいかわらず\t\t0\n");
    expect(skipped).toBe(0);
    expect(entries).toEqual([
      { word: "雨", reading: "あめ", accents: [1] },
      { word: "飴", reading: "あめ", accents: [0] },
      { word: "あいかわらず", reading: "あいかわらず", accents: [0] },
    ]);
  });

  it("keeps every accent, most common first, and drops part-of-speech tags", () => {
    const { entries } = parseKanjiumAccents("一\tいち\t2,1\n大分\tだいぶ\t(副)0,(名)0\n");
    expect(entries[0]!.accents).toEqual([2, 1]);
    expect(entries[1]!.accents).toEqual([0]);
  });

  it("counts malformed lines instead of failing", () => {
    const { entries, skipped } = parseKanjiumAccents("# comment\n\nbroken line\n橋\tはし\t2\n");
    expect(entries).toHaveLength(1);
    expect(skipped).toBe(1);
  });
});

describe("accentIndex", () => {
  it("keys on word and reading, keeping the first entry's first accent", () => {
    const { entries } = parseKanjiumAccents("箸\tはし\t1\n橋\tはし\t2\n端\tはし\t0\n橋\tはし\t1\n");
    const idx = accentIndex(entries);
    expect(idx.get("箸|はし")).toBe(1);
    expect(idx.get("橋|はし")).toBe(2);
    expect(idx.get("端|はし")).toBe(0);
  });
});
