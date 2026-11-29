/**
 * Listening: Japanese questions served without the key, options shuffled per
 * learner, answers graded and saved on the server.
 */
import { describe, expect, it } from "vitest";

import { questionView } from "./listening";
const exercise = (slug: string, answerIndex: number) => ({
  slug,
  title: "At the Supermarket",
  titleJa: "スーパーで",
  jlpt: "N5",
  listeningType: "課題理解",
  minutes: 2,
  summary: "What will the man buy?",
  script: [{ speaker: "女", furigana: "パンを 買って。", english: "Buy bread." }],
  questions: [
    {
      prompt: "男の 人は 何を 買いますか。",
      promptFurigana: "<ruby>男<rt>おとこ</rt></ruby>の <ruby>人<rt>ひと</rt></ruby>は <ruby>何<rt>なに</rt></ruby>を <ruby>買<rt>か</rt></ruby>いますか。",
      promptEn: "What will the man buy?",
      choices: ["ぎゅうにゅう", "パン", "たまご", "やさい"],
      choiceFurigana: ["ぎゅうにゅう", "パン", "たまご", "やさい"],
      choiceGloss: ["Milk", "Bread", "Eggs", "Vegetables"],
      answerIndex,
      explain: "パンだけ。",
    },
  ],
});

describe("listening questions (pure)", () => {
  it("shuffles options per seed, keeping each option's stored key", () => {
    const q = exercise("x", 1).questions[0]!;
    const v = questionView({ ...q, choiceFurigana: q.choiceFurigana ?? null, choiceGloss: q.choiceGloss ?? null, explain: q.explain ?? null }, "u1:x:0");
    expect(v.options.map((o) => o.key).sort()).toEqual([0, 1, 2, 3]);
    expect(v.options.find((o) => o.key === 1)!.text).toBe("パン");
    expect(JSON.stringify(v)).not.toMatch(/answerIndex|explain/);
    // Over many learners the right answer lands in every position.
    const positions = new Set(Array.from({ length: 40 }, (_, i) => questionView({ ...q, choiceFurigana: null, choiceGloss: null, explain: null }, `u${i}:x:0`).options.findIndex((o) => o.key === 1)));
    expect(positions.size).toBe(4);
  });
});

