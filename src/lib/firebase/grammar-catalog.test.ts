import { expect, it } from "vitest";
import { validateGrammarPoint } from "./grammar-catalog";

const page = { kind: "found", page: { slug: "n5-desu", title: "です", practice: [{ options: [{ id: "one", text: "です" }] }] } };

it("accepts learner-visible grammar exercises", () => {
  expect(validateGrammarPoint(page).kind).toBe("found");
});

it("rejects grammar practice keys in public documents", () => {
  expect(() => validateGrammarPoint({ ...page, page: { ...page.page, practice: [{ options: [{ id: "one", text: "です", isCorrect: true }] }] } })).toThrow();
});
