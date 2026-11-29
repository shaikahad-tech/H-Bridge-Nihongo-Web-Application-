import { describe, expect, it } from "vitest";
import { buildPieces, groupPieces } from "./render";

describe("reader pieces", () => {
  const text = "図書館[としょかん]で本[ほん]を借[か]りました。";
  const textExam = "図書館[としょかん]で本を借りました。";

  it("keeps ruby words whole and marks Exam readings", () => {
    const pieces = buildPieces({ text, textExam });
    expect(pieces.map((p) => [p.text, p.reading ?? null, p.examReading])).toEqual([
      ["図書館", "としょかん", true],
      ["で", null, false],
      ["本", "ほん", false],
      ["を", null, false],
      ["借", "か", false],
      ["りました。", null, false],
    ]);
  });

  it("snaps a range that starts or ends inside a ruby word to the whole word", () => {
    // "書館で" starts inside 図書館 → the proof covers 図書館で.
    const pieces = buildPieces({ text, proofs: [{ id: "p", start: 1, end: 4 }] });
    expect(pieces.filter((p) => p.proofs.includes("p")).map((p) => p.text)).toEqual(["図書館", "で"]);
  });

  it("splits plain text at range boundaries and tags tokens", () => {
    const pieces = buildPieces({
      text,
      tokens: [
        { index: 0, start: 0, end: 3 },
        { index: 1, start: 6, end: 8 }, // 借り
      ],
    });
    const borrowed = pieces.filter((p) => p.token === 1).map((p) => p.text);
    expect(borrowed).toEqual(["借", "り"]);
    expect(pieces.find((p) => p.text === "図書館")?.token).toBe(0);
  });

  it("labels the first piece of an underline", () => {
    const pieces = buildPieces({ text: "それは大切[たいせつ]だ。", underlines: [{ id: "u", label: "①", start: 0, end: 2 }] });
    const ul = pieces.filter((p) => p.underline);
    expect(ul.map((p) => [p.text, p.underline!.first])).toEqual([["それ", true]]);
  });

  it("groups consecutive pieces with the same highlight", () => {
    const pieces = buildPieces({ text, proofs: [{ id: "p", start: 4, end: 11 }], tokens: [{ index: 0, start: 6, end: 8 }] });
    const groups = groupPieces(pieces);
    const marked = groups.filter((g) => g[0]!.proofs.includes("p"));
    expect(marked).toHaveLength(1);
    expect(marked[0]!.map((p) => p.text).join("")).toBe("本を借りました");
  });
});
