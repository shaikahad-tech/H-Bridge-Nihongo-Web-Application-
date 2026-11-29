import { describe, expect, it } from "vitest";
import { occurrences, resolveAnchor } from "./anchors";
import type { PackPassage } from "./contract";
import { cell, para, passage, table } from "./content/helpers";

const p: PackPassage = passage({
  slug: "n5-info-99-test",
  level: "N5",
  format: "info",
  title: "t",
  titleJa: "テスト",
  purpose: "p",
  genre: "notice",
  segments: [
    para("きょうは　本[ほん]を　かいます。あしたも　本[ほん]を　かいます。", "x"),
    table({ columns: [cell("なまえ", "name"), cell("じかん", "time")], rows: [[cell("A", "A"), cell("10:00")]] }),
    para("本[ほん]を　よみます。", "y"),
  ],
  questions: [],
  glossary: [],
});

describe("anchors", () => {
  it("matches quotes while ignoring the spaces between phrases", () => {
    expect(occurrences("きょうは　本を　かいます。", "本をかいます")).toEqual([[5, 12]]);
  });

  it("resolves a unique quote, and refuses an ambiguous one", () => {
    expect(resolveAnchor(p, { quote: "よみます" })).toEqual({ ok: true, anchor: { kind: "text", seg: 2, start: 3, end: 7 } });
    const amb = resolveAnchor(p, { quote: "本をかいます" });
    expect(amb.ok).toBe(false);
    expect(resolveAnchor(p, { quote: "本をかいます", seg: 0, nth: 2 })).toMatchObject({ ok: true, anchor: { seg: 0 } });
  });

  it("resolves table cells and rejects missing ones", () => {
    expect(resolveAnchor(p, { cell: [0, 1] })).toEqual({ ok: true, anchor: { kind: "cell", seg: 1, row: 0, col: 1 } });
    expect(resolveAnchor(p, { cell: [3, 0] }).ok).toBe(false);
  });

  it("rejects quotes with readings or that are not in the text", () => {
    expect(resolveAnchor(p, { quote: "本[ほん]" }).ok).toBe(false);
    expect(resolveAnchor(p, { quote: "ありません" }).ok).toBe(false);
  });
});
