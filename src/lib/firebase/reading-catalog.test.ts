import { expect, it } from "vitest";
import { validateReadingPassage } from "./reading-catalog";

const page = {
  id: "passage-1", slug: "n5-story", level: "N5", title: "Story", titleJa: "話",
  segments: [{ id: "segment-1", text: "話です。" }],
  questions: [{ id: "question-1", prompt: "何ですか", options: [{ id: "option-1", text: "話" }] }],
  history: { attempts: 0, best: null, lastAttemptId: null },
};

it("accepts learner-safe reading questions", () => {
  expect(validateReadingPassage(page).slug).toBe("n5-story");
});

it("rejects answer fields on public reading questions and options", () => {
  expect(() => validateReadingPassage({ ...page, questions: [{ ...page.questions[0], correctId: "option-1" }] })).toThrow("answer leaked");
  expect(() => validateReadingPassage({ ...page, questions: [{ ...page.questions[0], options: [{ ...page.questions[0]!.options[0], isCorrect: true }] }] })).toThrow("answer leaked");
});
