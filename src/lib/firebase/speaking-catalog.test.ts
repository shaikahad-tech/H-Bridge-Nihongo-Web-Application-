import { expect, it } from "vitest";
import { validateSpeakingItem } from "./speaking-catalog";

const item = {
  slug: "n5-greeting", level: "N5", kind: "quick-response", title: "Greeting",
  choices: [{ id: "choice-1", text: "こんにちは", textExam: "こんにちは", plain: "こんにちは", gloss: "Hello", audioId: "audio-1" }],
  history: { attempts: 0, lastAt: null, lastComfortable: null }, inReview: false,
};

it("accepts learner-visible choices", () => {
  expect(validateSpeakingItem(item).slug).toBe("n5-greeting");
});

it("rejects answer keys and feedback in public choices", () => {
  expect(() => validateSpeakingItem({ ...item, choices: [{ ...item.choices[0], isCorrect: true }] })).toThrow();
  expect(() => validateSpeakingItem({ ...item, choices: [{ ...item.choices[0], feedback: "Correct" }] })).toThrow();
});
