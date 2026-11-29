import { describe, expect, it } from "vitest";
import { counterReadings, WEEKDAY } from "./counters";

describe("counter readings", () => {
  it("reads months and days by rule", () => {
    expect(counterReadings(9, "月")).toEqual(["がつ"]);
    expect(counterReadings(3, "か月")).toEqual(["げつ"]);
    expect(counterReadings(24, "日")).toEqual(["か"]);
    expect(counterReadings(15, "日")).toEqual(["にち"]);
  });

  it("refuses readings ruby on one kanji cannot show", () => {
    expect(counterReadings(1, "日")).toHaveProperty("error");
    expect(counterReadings(20, "日")).toHaveProperty("error");
    expect(counterReadings(2, "人")).toHaveProperty("error");
  });

  it("applies the sound changes of 分, 本 and 階", () => {
    expect(counterReadings(10, "分")).toEqual(["ぷん"]);
    expect(counterReadings(5, "分")).toEqual(["ふん"]);
    expect(counterReadings(3, "本")).toEqual(["ぼん"]);
    expect(counterReadings(3, "階")).toEqual(["がい", "かい"]);
  });

  it("returns null for words that are not counters", () => {
    expect(counterReadings(1, "章")).toBeNull();
  });

  it("knows the weekday marks", () => {
    expect(WEEKDAY["火"]).toBe("か");
    expect(WEEKDAY["木"]).toBe("もく");
  });
});
