import { describe, expect, it } from "vitest";
import { grade, seededShuffle, type GradableExercise } from "./practice";

const mcq: GradableExercise = {
  kind: "mcq",
  questionId: "q1",
  explanation: "The sentence is about 私, so it takes は.",
  options: [
    { id: "a1", text: "は", isCorrect: true, feedback: "は marks the topic." },
    { id: "a2", text: "を", isCorrect: false, feedback: "を marks an object; です takes none." },
    { id: "a3", text: "で", isCorrect: false, feedback: "で marks where an action happens." },
  ],
};

describe("choice grading", () => {
  it("grades a correct choice", () => {
    const r = grade(mcq, { kind: "choice", answerId: "a1" });
    expect(r).toMatchObject({ ok: true, correct: true, correctId: "a1" });
  });
  it("explains every option, including each distractor, after any answer", () => {
    const r = grade(mcq, { kind: "choice", answerId: "a2" });
    if (!r.ok || r.kind !== "choice") throw new Error("expected choice result");
    expect(r.correct).toBe(false);
    expect(r.options).toHaveLength(3);
    expect(r.options.every((o) => o.feedback.length > 0)).toBe(true);
    expect(r.options.find((o) => o.id === "a2")!.chosen).toBe(true);
    expect(r.explanation).toContain("は");
  });
  it("rejects an option that is not part of the item", () => {
    expect(grade(mcq, { kind: "choice", answerId: "forged" })).toEqual({ ok: false, error: "invalid-response" });
  });
  it("rejects a response of the wrong shape", () => {
    expect(grade(mcq, { kind: "order", answerIds: ["a1"] })).toEqual({ ok: false, error: "invalid-response" });
  });
});

const order: GradableExercise = {
  kind: "order",
  questionId: "q2",
  explanation: "Object + を + verb.",
  tokens: [
    { id: "t1", text: "パン", isCorrect: true, position: 0, feedback: "The object comes first." },
    { id: "t2", text: "を", isCorrect: true, position: 1, feedback: "を marks the object." },
    { id: "t3", text: "食べます", isCorrect: true, position: 2, feedback: "The verb ends the sentence." },
    { id: "x1", text: "で", isCorrect: false, feedback: "で marks a place of action, not the food eaten." },
  ],
};

describe("sentence-order grading", () => {
  it("accepts the single correct order", () => {
    expect(grade(order, { kind: "order", answerIds: ["t1", "t2", "t3"] })).toMatchObject({ correct: true, firstWrong: null });
  });
  it("finds the first wrong position", () => {
    expect(grade(order, { kind: "order", answerIds: ["t2", "t1", "t3"] })).toMatchObject({ correct: false, firstWrong: 0 });
  });
  it("a used distractor is wrong and explained", () => {
    const r = grade(order, { kind: "order", answerIds: ["t1", "x1", "t3"] });
    if (!r.ok || r.kind !== "order") throw new Error("expected order result");
    expect(r.correct).toBe(false);
    expect(r.tokens.find((t) => t.id === "x1")).toMatchObject({ chosen: true, isCorrect: false });
  });
  it("an incomplete sentence is wrong", () => {
    expect(grade(order, { kind: "order", answerIds: ["t1", "t2"] })).toMatchObject({ correct: false, firstWrong: 2 });
  });
  it("rejects duplicated or unknown tokens", () => {
    expect(grade(order, { kind: "order", answerIds: ["t1", "t1", "t3"] })).toMatchObject({ ok: false });
    expect(grade(order, { kind: "order", answerIds: ["t1", "zz"] })).toMatchObject({ ok: false });
  });
});

const match: GradableExercise = {
  kind: "match",
  explanation: "Each particle has one job.",
  pairs: [
    { questionId: "m1", left: "を", answer: { id: "r1", text: "object", isCorrect: true, feedback: "を marks the direct object." } },
    { questionId: "m2", left: "で", answer: { id: "r2", text: "place of action", isCorrect: true, feedback: "で marks where an action happens." } },
    { questionId: "m3", left: "へ", answer: { id: "r3", text: "direction", isCorrect: true, feedback: "へ marks direction of movement." } },
  ],
};

describe("match grading", () => {
  it("all pairs right", () => {
    expect(grade(match, { kind: "match", pairs: [{ questionId: "m1", answerId: "r1" }, { questionId: "m2", answerId: "r2" }, { questionId: "m3", answerId: "r3" }] })).toMatchObject({ correct: true });
  });
  it("a wrong pairing explains both sides", () => {
    const r = grade(match, { kind: "match", pairs: [{ questionId: "m1", answerId: "r2" }, { questionId: "m2", answerId: "r1" }, { questionId: "m3", answerId: "r3" }] });
    if (!r.ok || r.kind !== "match") throw new Error("expected match result");
    expect(r.correct).toBe(false);
    const first = r.pairs[0]!;
    expect(first.correct).toBe(false);
    expect(first.feedback).toContain("direct object");
    expect(first.feedback).toContain("place of action");
  });
});

describe("seeded shuffle", () => {
  it("is deterministic per seed and keeps every item", () => {
    const xs = ["a", "b", "c", "d", "e"];
    expect(seededShuffle(xs, "q1")).toEqual(seededShuffle(xs, "q1"));
    expect([...seededShuffle(xs, "q1")].sort()).toEqual(xs);
  });
});
