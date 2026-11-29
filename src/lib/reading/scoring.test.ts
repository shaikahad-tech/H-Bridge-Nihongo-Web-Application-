import { describe, expect, it } from "vitest";
import { gradeAnswers, percent, shuffled } from "./scoring";

const questions = [
  { id: "q1", options: [{ id: "a", isCorrect: false }, { id: "b", isCorrect: true }, { id: "c", isCorrect: false }, { id: "d", isCorrect: false }] },
  { id: "q2", options: [{ id: "e", isCorrect: true }, { id: "f", isCorrect: false }, { id: "g", isCorrect: false }, { id: "h", isCorrect: false }] },
];

describe("option order", () => {
  it("is deterministic per question and keeps every option", () => {
    const a = shuffled(["1", "2", "3", "4"], "rq:n3-mid-01:q1");
    expect(shuffled(["1", "2", "3", "4"], "rq:n3-mid-01:q1")).toEqual(a);
    expect([...a].sort()).toEqual(["1", "2", "3", "4"]);
  });

  it("moves the authored first option around across questions", () => {
    const firstStaysFirst = Array.from({ length: 200 }, (_, i) => shuffled([0, 1, 2, 3], `q${i}`)[0] === 0).filter(Boolean).length;
    // A fair shuffle keeps it first about a quarter of the time.
    expect(firstStaysFirst).toBeGreaterThan(25);
    expect(firstStaysFirst).toBeLessThan(80);
  });
});

describe("grading", () => {
  it("grades every question, counting blanks as wrong", () => {
    const r = gradeAnswers(questions, [{ questionId: "q1", answerId: "b" }]);
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.correct).toBe(1);
    expect(r.total).toBe(2);
    expect(r.items[1]).toEqual({ questionId: "q2", chosenId: null, correctId: "e", correct: false });
  });

  it("refuses answers that don't belong to the set", () => {
    expect(gradeAnswers(questions, [{ questionId: "zz", answerId: "a" }])).toEqual({ ok: false, error: "unknown-question" });
    expect(gradeAnswers(questions, [{ questionId: "q1", answerId: "e" }])).toEqual({ ok: false, error: "unknown-option" });
    expect(
      gradeAnswers(questions, [
        { questionId: "q1", answerId: "a" },
        { questionId: "q1", answerId: "b" },
      ]),
    ).toEqual({ ok: false, error: "duplicate-answer" });
  });

  it("refuses a question without exactly one key", () => {
    expect(gradeAnswers([{ id: "x", options: [{ id: "a", isCorrect: false }] }], [])).toEqual({ ok: false, error: "no-key" });
  });

  it("rounds percentages", () => {
    expect(percent(2, 3)).toBe(67);
    expect(percent(0, 0)).toBe(0);
  });
});
