import { describe, it, expect } from "vitest";
import {
  nfc,
  normalizeWord,
  normalizeReading,
  normalizeMeaning,
  dedupeMeanings,
  isAllKana,
  hasJapanese,
  parseJlpt,
  easierLevel,
  mergeClassification,
  toHalfWidthAscii,
} from "./normalize";

describe("normalize — Japanese text", () => {
  it("applies NFC (decomposed → composed)", () => {
    // が as か + combining dakuten → single が
    expect(nfc("が")).toBe("が");
    expect(nfc("が").length).toBe(1);
  });

  it("trims and squishes word whitespace", () => {
    expect(normalizeWord("  水曜日 ")).toBe("水曜日");
    expect(normalizeWord("食べ　物")).toBe("食べ 物");
  });

  it("strips all whitespace from readings", () => {
    expect(normalizeReading(" すい ようび ")).toBe("すいようび");
  });

  it("folds full-width ASCII in meanings but keeps Japanese", () => {
    expect(toHalfWidthAscii("ＡＢＣ１２３")).toBe("ABC123");
    expect(normalizeMeaning("  to ｐｕｓｈ ;")).toBe("to push");
  });

  it("de-dupes meanings case-insensitively, preserving order", () => {
    expect(dedupeMeanings(["To Eat", "to eat", "consume"])).toEqual(["To Eat", "consume"]);
  });
});

describe("normalize — validation", () => {
  it("recognises all-kana readings", () => {
    expect(isAllKana("すいようび")).toBe(true);
    expect(isAllKana("ミズ")).toBe(true);
    expect(isAllKana("水")).toBe(false); // kanji
    expect(isAllKana("mizu")).toBe(false); // romaji
    expect(isAllKana("")).toBe(false);
  });

  it("detects Japanese characters", () => {
    expect(hasJapanese("水")).toBe(true);
    expect(hasJapanese("みず")).toBe(true);
    expect(hasJapanese("water")).toBe(false);
  });
});

describe("normalize — JLPT levels", () => {
  it("parses N-form, numeric, and numeric strings", () => {
    expect(parseJlpt("N5")).toBe("N5");
    expect(parseJlpt("n3")).toBe("N3");
    expect(parseJlpt(1)).toBe("N1");
    expect(parseJlpt("2")).toBe("N2");
    expect(parseJlpt("garbage")).toBeNull();
    expect(parseJlpt(null)).toBeNull();
  });

  it("picks the easier (higher-numbered) level", () => {
    expect(easierLevel("N5", "N1")).toBe("N5");
    expect(easierLevel("N3", "N2")).toBe("N3");
    expect(easierLevel("N1", "N1")).toBe("N1");
  });
});

describe("mergeClassification — provenance & conflict (steps 9, 30)", () => {
  it("classifies a brand-new record", () => {
    const m = mergeClassification(null, null, "tanos", "N5");
    expect(m).toEqual({ jlpt: "N5", jlptSources: { tanos: "N5" }, jlptConflict: false });
  });

  it("agreeing sources do not conflict", () => {
    const m = mergeClassification("N5", { tanos: "N5" }, "jlpt-api", "N5");
    expect(m.jlptConflict).toBe(false);
    expect(m.jlpt).toBe("N5");
    expect(m.jlptSources).toEqual({ tanos: "N5", "jlpt-api": "N5" });
  });

  it("disagreeing sources flag a conflict and keep the easier level, preserving both", () => {
    const m = mergeClassification("N4", { tanos: "N4" }, "second", "N3");
    expect(m.jlptConflict).toBe(true);
    expect(m.jlpt).toBe("N4"); // N4 is easier than N3
    expect(m.jlptSources).toEqual({ tanos: "N4", second: "N3" });
  });

  it("never discards a prior source classification", () => {
    const m = mergeClassification("N2", { a: "N2", b: "N1" }, "c", "N2");
    expect(m.jlptSources).toEqual({ a: "N2", b: "N1", c: "N2" });
    expect(m.jlptConflict).toBe(true); // N1 still present
  });
});
