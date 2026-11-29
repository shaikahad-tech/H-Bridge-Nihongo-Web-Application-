import { describe, expect, it } from "vitest";
import { toReviewCard, type ReviewRow } from "./cards";

const base = { id: "r1", itemRef: "x:1", status: "REVIEW", dueAt: new Date("2026-10-06T00:00:00Z") };

describe("grammar review cards", () => {
  const grammarRow: ReviewRow = {
    ...base,
    itemType: "GRAMMAR",
    itemRef: "grammar:7",
    grammar: {
      slug: "n5-wa-topic",
      title: "〜は",
      summary: "Marks the topic of the sentence.",
      structure: "Noun + は + comment",
      sentenceLinks: [
        { sentence: { japanese: "今日は暑いです。私は学生です。", furigana: null, english: "It is hot. I am a student." } },
        { sentence: { japanese: "私は学生です。", furigana: "<ruby>私<rt>わたし</rt></ruby>は…", english: "I am a student." } },
      ],
    },
  };

  it("front = pattern; back = meaning + formation + a concise example", () => {
    const c = toReviewCard(grammarRow)!;
    expect(c.itemType).toBe("GRAMMAR");
    expect(c.prompt).toBe("〜は");
    expect(c.answer).toBe("Marks the topic of the sentence.");
    expect(c.grammar?.formation).toBe("Noun + は + comment");
    expect(c.grammar?.example?.japanese).toBe("私は学生です。"); // shortest translated example
    expect(c.grammar?.example?.english).toBe("I am a student.");
  });

  it("never emits a placeholder", () => {
    const c = toReviewCard(grammarRow)!;
    expect(c.prompt).not.toBe("—");
    expect(c.answer.trim()).not.toBe("");
  });

  it("ignores untranslated examples", () => {
    const c = toReviewCard({ ...grammarRow, grammar: { ...grammarRow.grammar!, sentenceLinks: [{ sentence: { japanese: "私は学生です。", furigana: null, english: "" } }] } })!;
    expect(c.grammar?.example).toBeNull();
  });

  it("drops an unmappable item instead of rendering a blank card", () => {
    expect(toReviewCard({ ...base, itemType: "GRAMMAR" })).toBeNull();
    expect(toReviewCard({ ...grammarRow, grammar: { ...grammarRow.grammar!, title: "" } })).toBeNull();
  });
});

describe("regression: existing item types keep their front and back", () => {
  it("kana", () => {
    const c = toReviewCard({ ...base, itemType: "KANA", kana: { literal: "あ", romaji: "a", audioUrl: null } })!;
    expect(c).toMatchObject({ itemType: "KANA", prompt: "あ", reading: null, answer: "a" });
    expect(c.grammar).toBeUndefined();
  });

  it("kanji: literal front; on・kun reading and meanings back", () => {
    const c = toReviewCard({
      ...base,
      itemType: "KANJI",
      kanji: {
        literal: "水",
        meanings: ["water"],
        audioUrl: null,
        readings: [
          { kind: "ON", reading: "スイ" },
          { kind: "KUN", reading: "みず" },
        ],
      },
    })!;
    expect(c).toMatchObject({ itemType: "KANJI", prompt: "水", reading: "スイ・みず", answer: "water" });
  });

  it("kanji with no readings shows no reading", () => {
    const c = toReviewCard({ ...base, itemType: "KANJI", kanji: { literal: "々", meanings: ["repeat mark"], audioUrl: null, readings: [] } })!;
    expect(c.reading).toBeNull();
  });

  it("vocabulary: word front; kana reading and meanings back", () => {
    const c = toReviewCard({
      ...base,
      itemType: "VOCABULARY",
      vocabulary: { word: "水曜日", reading: "すいようび", meanings: ["Wednesday"], audioUrl: "/a.mp3" },
    })!;
    expect(c).toMatchObject({ itemType: "VOCABULARY", prompt: "水曜日", reading: "すいようび", answer: "Wednesday", audioUrl: "/a.mp3" });
  });

  it("speaking: the line you hear front; what to say back, with English and model audio", () => {
    const speakingItem = {
      slug: "n4-qr-001-offer-help",
      kind: "QUICK_RESPONSE",
      lines: [{ role: "CUE", plain: "その　荷物、持ちましょうか。", gloss: "Shall I carry that bag for you?" }],
      models: [{ plain: "すみません。じゃあ、お願いします。", gloss: "Thank you. Then, yes please.", audioId: "abc" }],
    };
    const c = toReviewCard({ ...base, itemType: "SPEAKING", speakingItem })!;
    expect(c).toMatchObject({ itemType: "SPEAKING", prompt: "その　荷物、持ちましょうか。", answer: "すみません。じゃあ、お願いします。", reading: null });
    expect(c.speaking).toEqual({ slug: "n4-qr-001-offer-help", kind: "QUICK_RESPONSE", promptGloss: "Shall I carry that bag for you?", answerGloss: "Thank you. Then, yes please.", audioId: "abc" });
    // No model answer, or a kind without a cue → no card (never a placeholder).
    expect(toReviewCard({ ...base, itemType: "SPEAKING", speakingItem: { ...speakingItem, models: [] } })).toBeNull();
    expect(toReviewCard({ ...base, itemType: "SPEAKING", speakingItem: { ...speakingItem, kind: "ROLE_PLAY" } })).toBeNull();
  });
});
