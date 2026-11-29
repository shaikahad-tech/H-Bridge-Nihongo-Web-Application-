import { describe, expect, it } from "vitest";
import type { QuickResponseItem, SpeakingItem } from "./contract";
import { l, m, ng, ok, pd, pr, qr } from "./content/helpers";
import { itemHash } from "./hash";
import { errorsOf, moraCount, validateSpeaking, volumeOf } from "./validate";

const item = (over: Partial<QuickResponseItem> = {}, n = 1): QuickResponseItem =>
  qr({
    slug: `n5-qr-${String(n).padStart(3, "0")}-test`,
    level: "N5",
    title: "Test",
    titleJa: "テスト",
    purpose: "Answer a greeting.",
    canDo: [20],
    cue: l(`おはようございます。${"　".repeat(0)}${n}`, "Good morning."),
    models: [m("おはようございます。", "Good morning.")],
    choices: [
      ok("おはようございます。", "Good morning.", "Right: answer a greeting with the same greeting."),
      ng("おやすみなさい。", "Good night.", "Said before going to bed, not in the morning."),
      ng("いただきます。", "Thanks for the food.", "Said before eating, not as a greeting."),
    ],
    ...over,
  });
const codes = (items: SpeakingItem[], opts = {}) => errorsOf(validateSpeaking(items, opts)).map((i) => i.code);

describe("speaking validator — the content contract", () => {
  it("accepts a well-formed exam-shaped item", () => {
    expect(codes([item()])).toEqual([]);
  });

  it("requires three options, exactly one correct, each with real feedback and no repeats", () => {
    const [a, b, c] = item().choices;
    expect(codes([item({ choices: [a!, b!] })])).toContain("choices.count");
    expect(codes([item({ choices: [a!, { ...b!, correct: true }, c!] })])).toContain("choices.correct");
    expect(codes([item({ choices: [a!, { ...b!, feedback: "No." }, c!] })])).toContain("choices.feedback");
    expect(codes([item({ choices: [a!, b!, { ...b! }] })])).toContain("choices.duplicate");
  });

  it("needs a reading on every kanji, Japanese only, and an English gloss", () => {
    expect(codes([item({ cue: l("今日[きょう]は　寒い。", "It's cold today.") })]).some((c) => c.startsWith("text."))).toBe(true);
    expect(codes([item({ cue: l("OK です。", "OK.") })])).toContain("text.english");
    expect(codes([item({ cue: l("こんにちは。", "") })])).toContain("text.gloss");
  });

  it("checks the slug against the level and kind", () => {
    expect(codes([item({ slug: "n4-qr-001-test" })])).toContain("slug.level");
    expect(codes([item({ slug: "n5-ve-001-test" })])).toContain("slug.kind");
    expect(codes([item({ slug: "N5 greeting" })])).toContain("slug.format");
  });

  it("rejects the same prompt twice and unknown Can-do numbers", () => {
    expect(codes([item({}, 1), item({ cue: item({}, 1).cue }, 2)])).toContain("text.duplicate");
    expect(codes([item({ canDo: [21] })])).toContain("cando.unknown");
  });

  it("keeps the correct option off any one position more than 40% of the time", () => {
    const right = item().choices[0]!;
    const wrong = item().choices.slice(1);
    // Six items, all correct in position 1.
    const skewed = Array.from({ length: 6 }, (_, i) => item({ cue: l(`しつもん　${i}`, `Question ${i}`), choices: [right, ...wrong] }, i + 1));
    expect(codes(skewed)).toContain("level.balance");
    // Rotate: positions 1, 2, 3, 1, 2, 3.
    const rotated = skewed.map((it, i) => {
      const order = [right, ...wrong];
      const k = i % 3;
      return { ...it, choices: [...order.slice(3 - k), ...order.slice(0, 3 - k)] };
    });
    expect(codes(rotated)).not.toContain("level.balance");
  });

  it("checks pattern-drill answers with the conjugation engine", () => {
    const drill = (answer: string) =>
      pd({
        slug: "n5-pd-001-masu",
        level: "N5",
        title: "Polite verbs",
        titleJa: "ていねいに",
        purpose: "Say what you do, politely.",
        instruction: l("ていねいに　いいましょう。", "Say it politely."),
        transform: "masu",
        steps: ["のむ", "たべる", "いく", "くる", "する"].map((base, i) => ({
          cue: l(base, base),
          answer: { jp: i === 0 ? answer : `${{ たべる: "たべます", いく: "いきます", くる: "きます", する: "します" }[base]}。`, en: "polite" },
          base,
        })),
      });
    expect(codes([drill("のみます。")])).toEqual([]);
    expect(codes([drill("のむます。")])).toContain("steps.form");
  });

  it("checks pitch-accent numbers against the mora count", () => {
    const task = (accent: number) =>
      pr({
        slug: "n5-pr-001-pitch",
        level: "N5",
        title: "Pitch",
        titleJa: "アクセント",
        purpose: "Hear and make the pitch difference.",
        focus: "pitch",
        tip: "Listen for where the pitch falls.",
        pairs: [0, 1, 2, 3].map(() => ({ a: { jp: "あめ", reading: "あめ", en: "rain", accent: 1 }, b: { jp: "あめ", reading: "あめ", en: "candy", accent } })),
      });
    expect(codes([task(0)])).toEqual([]);
    expect(codes([task(3)])).toContain("pairs.accent");
    expect(moraCount("きょう")).toBe(2);
    expect(moraCount("がっこう")).toBe(4);
  });
});

describe("speaking validator — release gates", () => {
  it("reports missing volume per slice and items awaiting sign-off", () => {
    const one = item();
    const issues = validateSpeaking([one], { release: true, slices: [1], ledger: { items: {} } });
    expect(issues.some((i) => i.code === "volume" && i.message.includes("N5 Quick response: 1 of 120"))).toBe(true);
    expect(issues.some((i) => i.code === "review.pending" && i.slug === one.slug)).toBe(true);
    // Slice 2 gates (role-plays, Can-do coverage) are not checked for slice 1.
    expect(issues.some((i) => i.code === "cando.coverage")).toBe(false);
    const signed = validateSpeaking([one], { release: true, slices: [1], ledger: { items: { [one.slug]: { reviewedBy: "A. Editor", reviewedAt: "2026-10-14", contentHash: itemHash(one) } } } });
    expect(signed.some((i) => i.code === "review.pending")).toBe(false);
  });

  it("requires every Can-do statement to have a role-play at its level for slice 2", () => {
    const issues = validateSpeaking([], { release: true, slices: [2] });
    expect(issues.filter((i) => i.code === "cando.coverage")).toHaveLength(20);
  });

  it("counts shadowing in unique lines and drills in steps", () => {
    expect(volumeOf([item()], "N5", "quick-response")).toBe(1);
    expect(volumeOf([item()], "N5", "shadowing")).toBe(0);
  });
});
