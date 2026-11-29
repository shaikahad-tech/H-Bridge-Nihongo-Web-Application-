import { describe, expect, it } from "vitest";
import { audioId } from "@/lib/audioId";
import { READING_SPEAKER } from "@/components/reading/ListenAlong";
import { plainOf } from "./annotate";
import { readingAudioLines } from "./audio-lines";
import { isTable } from "./contract";
import { READING_PASSAGES } from "./content";
import { cell, para, passage, table } from "./content/helpers";

describe("listen-along lines", () => {
  it("are the plain text of every non-table segment, once each", () => {
    const p = passage({
      slug: "n5-info-99-sample",
      level: "N5",
      format: "info",
      title: "t",
      titleJa: "テスト",
      purpose: "p",
      genre: "notice",
      segments: [
        para("本[ほん]を　読[よ]みます。", "x"),
        table({ columns: [cell("ひ", "Day"), cell("じかん", "Time")], rows: [[cell("月[げつ]よう日[び]", "Mon"), cell("9:00")]] }),
        para("本[ほん]を　読[よ]みます。", "x"),
      ],
      questions: [],
      glossary: [],
    });
    expect(readingAudioLines([p])).toEqual(["本を　読みます。"]);
  });

  it("use the ids the Python generator computes (scripts/generate-reading-audio.py)", () => {
    // Values computed with the script's audio_id(); both sides must agree byte for byte.
    expect(audioId(READING_SPEAKER, "きょうは　しごとで　おそく　かえります。")).toBe("6ef1472bca70e189");
    expect(audioId(READING_SPEAKER, "ゆうこへ")).toBe("9a8c5060cf060ca9");
  });

  it("cover every passage in the packs", () => {
    const lines = new Set(readingAudioLines(READING_PASSAGES));
    for (const p of READING_PASSAGES) expect(p.segments.some((s) => !isTable(s) && lines.has(plainOf(s.jp).trim()))).toBe(true);
  });
});
