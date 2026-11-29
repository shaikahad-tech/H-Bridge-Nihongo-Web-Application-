import { describe, expect, it } from "vitest";
import type { PackPassage, ReadingLedger } from "./contract";
import { cell, item, no, para, passage, q, table, yes } from "./content/helpers";
import { passageHash } from "./hash";
import { passageUnits, unitsHash, type TokensFile, type TokenTuple } from "./units";
import { validateReading, type Issue } from "./validate";

const TEXT =
  "あしたは　ともだちと　こうえんへ　いきます。こうえんで　サッカーを　します。そのあと　えきの　ちかくの　みせで　ひるごはんを　たべます。ゆうがたには　うちへ　かえります。";

function base(over: Partial<PackPassage> = {}): PackPassage {
  return passage({
    slug: "n5-short-90-park",
    level: "N5",
    format: "short",
    title: "To the park",
    titleJa: "こうえん",
    purpose: "Read a note and find where the writer will eat lunch.",
    genre: "memo",
    segments: [para(TEXT, "Tomorrow I am going to the park with a friend…")],
    questions: [
      q(
        "q1",
        "content",
        "あしたの　ひる、この　人[ひと]は　どこで　ごはんを　たべますか。",
        [
          no("こうえん", "They play football in the park, then go somewhere else."),
          yes("えきの　ちかくの　みせ", "Right: lunch is at a shop near the station."),
          no("ともだちの　うち", "The friend's house is never mentioned."),
          no("じぶんの　うち", "They go home in the evening, not at lunch."),
        ],
        ["えきの　ちかくの　みせで　ひるごはんを　たべます"],
        "After football they eat lunch at a shop near the station.",
      ),
    ],
    glossary: [],
    ...over,
  });
}

function tokensFor(passages: PackPassage[], extra: Record<string, Partial<TokensFile["passages"][string]>> = {}): TokensFile {
  return {
    generatedBy: "test",
    analyzer: "test",
    passages: Object.fromEntries(
      passages.map((p) => [p.slug, { hash: unitsHash(passageUnits(p)), units: {}, readings: [], ruleErrors: [], ...extra[p.slug] }]),
    ),
  };
}

const LEDGER: ReadingLedger = { passages: {} };
const run = (passages: PackPassage[], opts: Partial<Parameters<typeof validateReading>[1]> = {}) =>
  validateReading(passages, { tokens: tokensFor(passages), ledger: LEDGER, ...opts });
const codes = (issues: Issue[], severity: Issue["severity"] = "error") => issues.filter((i) => i.severity === severity).map((i) => i.code);
const passageErrors = (issues: Issue[]) => issues.filter((i) => i.severity === "error" && i.slug).map((i) => `${i.code}: ${i.message}`);

describe("reading validator — one passage", () => {
  it("accepts a well-formed passage", () => {
    expect(passageErrors(run([base()]))).toEqual([]);
  });

  it("enforces the length band", () => {
    expect(codes(run([base({ segments: [para("あしたは　こうえんへ　いきます。", "x")] })]))).toContain("length.band");
  });

  it("rejects formats the level does not have", () => {
    expect(codes(run([base({ slug: "n5-long-90-x", format: "long" })]))).toContain("format.level");
  });

  it("requires Japanese-only questions and options", () => {
    const p = base();
    p.questions[0]!.options[0] = no("the park", "They play football in the park, then go somewhere else.");
    expect(codes(run([p]))).toContain("question.japanese");
  });

  it("requires exactly four options with one correct", () => {
    const three = base();
    three.questions[0]!.options.pop();
    expect(codes(run([three]))).toContain("question.options");
    const two = base();
    two.questions[0]!.options[0] = yes("こうえん", "They play football in the park, then go somewhere else.");
    expect(codes(run([two]))).toContain("question.options");
  });

  it("requires feedback on every option and an explanation", () => {
    const p = base();
    p.questions[0]!.options[2] = no("ともだちの　うち", "");
    expect(codes(run([p]))).toContain("question.feedback");
    const e = base();
    e.questions[0]!.explanation = "";
    expect(codes(run([e]))).toContain("question.feedback");
  });

  it("requires a proof that resolves", () => {
    const missing = base();
    missing.questions[0]!.proof = [];
    expect(codes(run([missing]))).toContain("anchor.missing");
    const wrong = base();
    wrong.questions[0]!.proof = [{ quote: "どこにもない" }];
    expect(codes(run([wrong]))).toContain("anchor.resolve");
  });

  it("requires a reading on every kanji", () => {
    expect(codes(run([base({ titleJa: "公園" })]))).toContain("text.unannotated-kanji");
  });

  it("requires above-level words to be glossed", () => {
    const p = base();
    const t = (tok: TokenTuple) => tokensFor([p], { [p.slug]: { units: { "0": [tok] } } });
    const issues = validateReading([p], { tokens: t([0, 2, "看板", "かんばん", "n"]), ledger: LEDGER });
    expect(codes(issues)).toContain("vocab.above");
    const glossed = { ...p, glossary: [{ word: "看板", reading: "かんばん", meaning: "sign" }] };
    const ok = validateReading([glossed], {
      tokens: tokensFor([glossed], { [glossed.slug]: { units: { "0": [[0, 2, "看板", "かんばん", "n"]] } } }),
      ledger: LEDGER,
    });
    expect(codes(ok)).not.toContain("vocab.above");
    expect(codes(ok)).not.toContain("glossary.unused");
  });

  it("fails on stale word boundaries and definite reading mistakes", () => {
    const p = base();
    const stale = validateReading([p], { tokens: { generatedBy: "t", analyzer: "t", passages: { [p.slug]: { hash: "old", units: {}, readings: [], ruleErrors: [] } } }, ledger: LEDGER });
    expect(codes(stale)).toContain("tokens.stale");
    const rule = validateReading([p], { tokens: tokensFor([p], { [p.slug]: { ruleErrors: [["0", 0, 1, "にち", "after 5, 日 is read か"]] } }), ledger: LEDGER });
    expect(codes(rule)).toContain("reading.rule");
  });

  it("rejects a slug that belongs to a retired lesson, and duplicate texts", () => {
    expect(codes(run([base()], { legacySlugs: ["n5-short-90-park"] }))).toContain("slug.legacy");
    const twin = base({ slug: "n5-short-91-park" });
    expect(codes(run([base(), twin]))).toContain("text.duplicate");
  });
});

describe("reading validator — question shapes", () => {
  it("needs the underlined span and its label in the prompt for 指示語", () => {
    const p = base();
    p.questions[0] = { ...p.questions[0]!, type: "reference" };
    expect(codes(run([p]))).toContain("anchor.underline");
    p.questions[0] = { ...p.questions[0]!, underline: { quote: "そのあと", label: "①" } };
    expect(codes(run([p]))).toContain("anchor.label");
    p.questions[0] = { ...p.questions[0]!, prompt: "「①そのあと」は　いつですか。" };
    expect(codes(run([p]))).not.toContain("anchor.label");
  });

  it("keeps question order with the text", () => {
    const p = base({ slug: "n5-mid-90-park", format: "mid" });
    const later = p.questions[0]!;
    const earlier = { ...later, key: "q2", proof: [{ quote: "ともだちと　こうえんへ　いきます" }] };
    p.questions = [later, earlier];
    expect(codes(run([p]))).toContain("question.order");
  });

  it("makes information questions combine two conditions from N4 up, using a table", () => {
    const info = (level: "N5" | "N4", proofs: number) =>
      passage({
        ...base(),
        slug: `${level.toLowerCase()}-info-90-times`,
        level,
        format: "info",
        segments: [
          table({ columns: [cell("クラス", "Class"), cell("じかん", "Time")], rows: [[cell("ヨガ", "Yoga"), cell("10:00")], [cell("ダンス", "Dance"), cell("14:00")]] }),
          item(TEXT, "…"),
        ],
        questions: [
          q(
            "q1",
            "condition",
            "ごぜんの　クラスは　どれですか。",
            [no("ダンス", "Dance is at 14:00, in the afternoon."), yes("ヨガ", "Right: yoga is at 10:00."), no("サッカー", "Football is not in the table."), no("りょうり", "Cooking is not in the table.")],
            proofs === 1 ? [{ cell: [0, 1] }] : [{ cell: [0, 1] }, { cell: [1, 1] }],
            "Only yoga starts in the morning.",
          ),
        ],
      });
    expect(codes(run([info("N4", 1)]))).toContain("info.conditions");
    expect(codes(run([info("N4", 2)]))).not.toContain("info.conditions");
    expect(codes(run([info("N5", 1)]))).not.toContain("info.conditions");
    const noTable = info("N5", 1);
    noTable.segments = [para(TEXT, "…")];
    expect(codes(run([noTable]))).toContain("info.structure");
    const broken = info("N5", 1);
    (broken.segments[0] as { rows: unknown[][] }).rows[1] = [cell("ダンス", "Dance")];
    expect(codes(run([broken]))).toContain("table.schema");
  });

  it("requires 統合理解 comparisons to cite both texts", () => {
    const p = passage({
      ...base(),
      slug: "n2-integrated-90-x",
      level: "N2",
      format: "integrated",
      segments: [para(TEXT, "A", "A"), para(TEXT.replace("あした", "きのう"), "B", "B")],
      questions: [
        q("q1", "compare", "ＡとＢの　どちらも　いって　いる　ことは　なにか。", base().questions[0]!.options, [{ quote: "そのあと", seg: 0 }], "Both mention it."),
      ],
    });
    expect(codes(run([p]))).toContain("integrated.compare");
  });

  it("refuses a 主張理解 claim proved by the first sentence", () => {
    const p = passage({
      ...base(),
      slug: "n2-thematic-90-x",
      level: "N2",
      format: "thematic",
      questions: [{ ...base().questions[0]!, type: "author", proof: [{ quote: "ともだちと　こうえんへ　いきます" }] }],
    });
    expect(codes(run([p]))).toContain("thematic.claim");
  });
});

describe("reading validator — level gates", () => {
  const many = (positions: number[]) =>
    positions.map((pos, i) => {
      const p = base({ slug: `n5-short-${String(10 + i)}-x${i}`, segments: [para(`${TEXT}${"あ".repeat(i)}`, "x")] });
      const opts = [...p.questions[0]!.options];
      const right = opts.splice(1, 1)[0]!;
      opts.splice(pos, 0, right);
      p.questions[0] = { ...p.questions[0]!, options: opts };
      return p;
    });

  it("keeps every answer position at or under 35% per level", () => {
    expect(codes(run(many([1, 1, 1, 1, 0, 2, 3, 0])))).toContain("level.balance");
    expect(codes(run(many([1, 1, 0, 0, 2, 2, 3, 3])))).not.toContain("level.balance");
  });

  it("checks mock sections against the official mix", () => {
    const p = base({ mock: 1 });
    const issues = run([p]);
    expect(codes(issues)).toContain("mock.composition");
    expect(codes(issues, "warning")).toContain("mock.sets");
    expect(codes(run([p], { release: true }))).toContain("mock.sets");
  });

  it("gates a release on human sign-off of the exact content", () => {
    const p = base();
    expect(codes(run([p], { release: true }))).toContain("review.pending");
    const ledger: ReadingLedger = { passages: { [p.slug]: { reviewedBy: "Editor", reviewedAt: "2026-10-07", contentHash: passageHash(p) } } };
    expect(codes(run([p], { release: true, ledger }))).not.toContain("review.pending");
    const edited = base({ purpose: "Read a note and find out where lunch is." });
    expect(codes(run([edited], { release: true, ledger }))).toContain("review.stale");
    // Mock membership is not content: moving a passage keeps its sign-off.
    expect(passageHash(base({ mock: 3 }))).toBe(passageHash(p));
  });
});
