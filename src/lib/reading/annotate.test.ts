import { describe, expect, it } from "vitest";
import { charCount, checkAnnotation, examAnnotated, parseAnnotated, plainOf, toHiragana, toRubyHtml } from "./annotate";
import { kanjiLevelOf } from "./levels";

describe("bracket furigana", () => {
  it("parses runs with offsets into the plain text", () => {
    const runs = parseAnnotated("図書館[としょかん]で本[ほん]を借[か]ります。");
    expect(runs.map((r) => [r.text, r.reading ?? null, r.start, r.end])).toEqual([
      ["図書館", "としょかん", 0, 3],
      ["で", null, 3, 4],
      ["本", "ほん", 4, 5],
      ["を", null, 5, 6],
      ["借", "か", 6, 7],
      ["ります。", null, 7, 11],
    ]);
    expect(plainOf("図書館[としょかん]で本[ほん]")).toBe("図書館で本");
  });

  it("counts characters the way the JLPT does (no readings, no spaces)", () => {
    expect(charCount(plainOf("わたしは　毎朝[まいあさ]　パンを　食[た]べます。"))).toBe(14);
    expect(charCount("10:00〜12:00")).toBe(11);
  });

  it("keeps only above-level readings in Exam mode", () => {
    // 学 and 校 are N5 kanji; 図 is N4; 館 is N4 → 図書館 keeps its reading at N5.
    const src = "学校[がっこう]の図書館[としょかん]";
    expect(examAnnotated(src, "N5", kanjiLevelOf)).toBe("学校の図書館[としょかん]");
    expect(examAnnotated(src, "N4", kanjiLevelOf)).toBe("学校の図書館");
    // A kanji missing from every table is always given its reading.
    expect(examAnnotated("鬱[うつ]", "N1", () => null)).toBe("鬱[うつ]");
  });

  it("flags kanji without readings and malformed brackets", () => {
    expect(checkAnnotation("本[ほん]を読[よ]む")).toEqual([]);
    expect(checkAnnotation("本を読[よ]む").map((i) => i.code)).toEqual(["unannotated-kanji"]);
    expect(checkAnnotation("ほん[ほん]").map((i) => i.code)).toContain("bracket");
    expect(checkAnnotation("本[ほん").map((i) => i.code)).toEqual(["bracket"]);
    expect(checkAnnotation("本[book]").map((i) => i.code)).toEqual(["reading"]);
  });

  it("renders escaped ruby HTML", () => {
    expect(toRubyHtml("本[ほん]<b>")).toBe("<ruby>本<rt>ほん</rt></ruby>&lt;b&gt;");
  });

  it("converts katakana to hiragana", () => {
    expect(toHiragana("トショカン")).toBe("としょかん");
    expect(toHiragana("コーヒー")).toBe("こーひー");
  });
});
