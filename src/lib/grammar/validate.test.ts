import { describe, expect, it } from "vitest";
import { contentHash } from "./hash";
import { makePack, makePoint, makeTrack } from "./test-fixtures";
import { errorsOf, releaseGate, validatePack, validatePoint, validatePrerequisites } from "./validate";

const codes = (issues: { code: string }[]) => issues.map((i) => i.code);

describe("content linter — a valid point", () => {
  it("passes the contract", () => {
    expect(errorsOf(validatePoint(makePoint("wa")))).toEqual([]);
  });
  it("a valid pack passes", () => {
    expect(errorsOf(validatePack(makePack([makePoint("wa")])))).toEqual([]);
  });
});

describe("content linter — required fields", () => {
  it("fails on a missing explanation, summary, structure and register", () => {
    const issues = validatePoint(makePoint("x", { explanation: "", summary: "", structure: " ", register: "shouty" as never }));
    expect(codes(issues)).toEqual(expect.arrayContaining(["point.explanation", "point.summary", "point.structure", "point.register"]));
  });
  it("requires a one-sentence summary", () => {
    expect(codes(validatePoint(makePoint("x", { summary: "Marks the topic. Also contrasts." })))).toContain("point.summary");
  });
  it("requires at least one restriction and a provenance source", () => {
    expect(codes(validatePoint(makePoint("x", { restrictions: [], source: "" })))).toEqual(
      expect.arrayContaining(["point.restrictions", "provenance.source"]),
    );
  });
});

describe("content linter — examples", () => {
  it("needs two examples", () => {
    const p = makePoint("x");
    expect(codes(validatePoint({ ...p, examples: p.examples.slice(0, 1) }))).toContain("examples.count");
  });
  it("fails on an empty translation", () => {
    const p = makePoint("x");
    const examples = [{ ...p.examples[0]!, en: "  " }, p.examples[1]!];
    expect(codes(validatePoint({ ...p, examples }))).toContain("examples.translation");
  });
  it("fails when the example does not contain its target pattern", () => {
    const p = makePoint("x");
    const examples = [{ ...p.examples[0]!, target: "が" }, p.examples[1]!];
    expect(codes(validatePoint({ ...p, examples }))).toContain("examples.target");
  });
  it("requires furigana on every N5 kanji", () => {
    const p = makePoint("x");
    const examples = [{ ...p.examples[0]!, jp: "私は学生[がくせい]です。" }, p.examples[1]!];
    expect(codes(validatePoint({ ...p, examples }))).toContain("furigana.unannotated-kanji");
  });
});

describe("content linter — taxonomy", () => {
  it("rejects categories and tags outside the controlled vocabulary", () => {
    const issues = validatePoint(makePoint("x", { category: "particles-ish" as never, tags: ["fancy" as never] }));
    expect(codes(issues)).toEqual(expect.arrayContaining(["taxonomy.category", "taxonomy.tag"]));
  });
  it("rejects a secondary category that repeats the primary", () => {
    expect(codes(validatePoint(makePoint("x", { secondary: ["sentence-structure-particles"] })))).toContain("taxonomy.category");
  });
});

describe("content linter — practice and feedback", () => {
  it("every option needs useful feedback, including distractors", () => {
    const p = makePoint("x");
    const first = p.practice[0]!;
    if (first.kind !== "mcq") throw new Error("fixture");
    const broken = { ...first, options: [first.options[0]!, { text: "を", feedback: "" }, { text: "で", feedback: "Wrong." }] };
    const issues = validatePoint({ ...p, practice: [broken, ...p.practice.slice(1)] });
    expect(codes(issues)).toEqual(expect.arrayContaining(["feedback.missing", "feedback.unhelpful"]));
  });
  it("needs exactly one correct option", () => {
    const p = makePoint("x");
    const first = p.practice[0]!;
    if (first.kind !== "mcq") throw new Error("fixture");
    const two = { ...first, options: first.options.map((o) => ({ ...o, correct: true })) };
    expect(codes(validatePoint({ ...p, practice: [two, ...p.practice.slice(1)] }))).toContain("practice.answer");
  });
  it("moves from recognition to guided production", () => {
    const p = makePoint("x");
    expect(codes(validatePoint({ ...p, practice: p.practice.filter((i) => i.stage !== "guided-production") }))).toContain("practice.guided");
  });
  it("core particles need four or more items", () => {
    expect(codes(validatePoint(makePoint("x", { coreFamily: "particle" })))).toContain("practice.core");
  });
  it("cloze items need a blank", () => {
    const p = makePoint("x");
    const c = p.practice[1]!;
    if (c.kind !== "cloze") throw new Error("fixture");
    expect(codes(validatePoint({ ...p, practice: [p.practice[0]!, { ...c, question: "今日[きょう]は暑[あつ]い。" }, p.practice[2]!] }))).toContain("practice.blank");
  });
});

describe("relationships", () => {
  it("fails when a relationship target does not resolve", () => {
    const a = makePoint("a", { relations: [{ to: "ghost", kind: "CONTRAST", note: "Compare the topic with ghost." }], standalone: undefined });
    expect(codes(validatePack(makePack([a])))).toContain("relation.unresolved");
  });
  it("requires a note on every relationship", () => {
    expect(codes(validatePoint(makePoint("a", { relations: [{ to: "b", kind: "CONTRAST", note: "" }] })))).toContain("relation.note");
  });
  it("fails on isolated content with no prerequisite, contrast, or standalone reason", () => {
    expect(codes(validatePack(makePack([makePoint("a", { standalone: undefined })])))).toContain("relation.isolated");
  });
});

describe("prerequisite direction (source requires target)", () => {
  const level = (m: Record<string, "N5" | "N4">) => (s: string) => m[s];
  const order = (m: Record<string, number>) => (s: string) => m[s];

  it("accepts a prerequisite taught earlier at the same level", () => {
    const issues = validatePrerequisites([{ from: "te-kudasai", to: "te-form" }], level({ "te-kudasai": "N5", "te-form": "N5" }), order({ "te-form": 0, "te-kudasai": 1 }));
    expect(issues).toEqual([]);
  });
  it("flags an inverted prerequisite (target taught after source)", () => {
    const issues = validatePrerequisites([{ from: "te-form", to: "te-kudasai" }], level({ "te-kudasai": "N5", "te-form": "N5" }), order({ "te-form": 0, "te-kudasai": 1 }));
    expect(codes(issues)).toContain("prereq.direction");
  });
  it("flags a prerequisite at a later level", () => {
    const issues = validatePrerequisites([{ from: "n5-x", to: "n4-y" }], level({ "n5-x": "N5", "n4-y": "N4" }), () => undefined);
    expect(codes(issues)).toContain("prereq.direction");
  });
  it("detects cycles", () => {
    const issues = validatePrerequisites([{ from: "a", to: "b" }, { from: "b", to: "a" }], () => "N5", () => undefined);
    expect(codes(issues)).toContain("prereq.cycle");
  });
  it("is enforced across a whole pack", () => {
    const a = makePoint("a");
    const b = makePoint("b", { relations: [{ to: "a", kind: "PREREQUISITE", note: "Needs a before b." }] });
    const ok = makePack([a, b], { tracks: [makeTrack(["a", "b"])] });
    expect(codes(validatePack(ok))).not.toContain("prereq.direction");
    const inverted = makePack([a, b], { tracks: [makeTrack(["b", "a"])] });
    expect(codes(validatePack(inverted))).toContain("prereq.direction");
  });
});

describe("tracks, critical contrasts and reconciliation", () => {
  it("every point must be placed in a track lesson exactly once", () => {
    const p = makePack([makePoint("a"), makePoint("b")], { tracks: [makeTrack(["a"])] });
    expect(codes(validatePack(p))).toContain("lesson.orphan");
  });
  it("a critical contrast needs a relation and a contrast item on each side", () => {
    const p = makePack([makePoint("wa"), makePoint("ga")], {
      criticalContrasts: [{ key: "wa-ga", label: "は/が", a: "wa", b: "ga" }],
      tracks: [makeTrack(["wa", "ga"])],
    });
    expect(codes(validatePack(p))).toEqual(expect.arrayContaining(["critical.relation", "critical.practice"]));
  });
  it("every live record needs a reconciliation decision", () => {
    const p = makePack([makePoint("a")], { liveSnapshot: ["a", "legacy-dup"], reconciliation: [{ slug: "a", action: "keep", reason: "canonical" }] });
    expect(codes(validatePack(p))).toContain("reconcile.missing");
  });
  it("a merge must point into the pack", () => {
    const p = makePack([makePoint("a")], {
      liveSnapshot: ["a", "dup"],
      reconciliation: [
        { slug: "a", action: "keep", reason: "canonical" },
        { slug: "dup", action: "merge", into: "nowhere", reason: "duplicate" },
      ],
    });
    expect(codes(validatePack(p))).toContain("reconcile.merge");
  });
});

describe("release gate (human sign-off)", () => {
  const point = makePoint("a");
  const pack = makePack([point]);
  it("blocks publication until a named editor signs off", () => {
    expect(codes(releaseGate(pack, { points: {} }))).toContain("review.pending");
  });
  it("passes with a sign-off on the current content", () => {
    const ledger = { points: { a: { reviewedBy: "Editor Name", reviewedAt: "2026-10-07", contentHash: contentHash(point) } } };
    expect(releaseGate(pack, ledger)).toEqual([]);
  });
  it("a sign-off goes stale when the content changes", () => {
    const ledger = { points: { a: { reviewedBy: "Editor Name", reviewedAt: "2026-10-07", contentHash: contentHash(point) } } };
    const edited = makePack([{ ...point, summary: "Marks the topic, edited." }]);
    expect(codes(releaseGate(edited, ledger))).toContain("review.stale");
  });
  it("blocks while a reclassification proposal is undecided", () => {
    const p = makePack([point], {
      liveSnapshot: ["a", "n5-tsumori"],
      reconciliation: [
        { slug: "a", action: "keep", reason: "canonical" },
        { slug: "n5-tsumori", action: "propose-reclassify", to: "N4", reason: "Spec places intention in N4." },
      ],
    });
    const ledger = { points: { a: { reviewedBy: "E", reviewedAt: "2026-10-07", contentHash: contentHash(point) } } };
    expect(codes(releaseGate(p, ledger))).toContain("reconcile.pending");
  });
});
