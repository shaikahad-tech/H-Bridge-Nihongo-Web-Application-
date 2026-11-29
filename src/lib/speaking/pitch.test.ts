import { describe, expect, it } from "vitest";
import { accentPattern, morae } from "./pitch";

describe("pitch accent", () => {
  it("splits morae with small kana and っ", () => {
    expect(morae("きょう")).toEqual(["きょ", "う"]);
    expect(morae("がっこう")).toEqual(["が", "っ", "こ", "う"]);
    expect(morae("しんぶん")).toEqual(["し", "ん", "ぶ", "ん"]);
  });

  it("draws the four Tokyo patterns", () => {
    // 雨 1 (頭高) vs 飴 0 (平板)
    expect(accentPattern("あめ", 1)).toMatchObject({ pitch: ["H", "L"], particle: "L", name: "atamadaka" });
    expect(accentPattern("あめ", 0)).toMatchObject({ pitch: ["L", "H"], particle: "H", name: "heiban" });
    // 箸 1, 橋 2 (尾高), 端 0
    expect(accentPattern("はし", 2)).toMatchObject({ pitch: ["L", "H"], particle: "L", name: "odaka" });
    // 中高: たまご 2
    expect(accentPattern("たまご", 2)).toMatchObject({ pitch: ["L", "H", "L"], particle: "L", name: "nakadaka" });
  });

  it("rejects an accent outside the word", () => {
    expect(() => accentPattern("あめ", 3)).toThrow();
  });
});
