/**
 * Objective practice grading (docs/GRAMMAR_PRODUCT_SPEC.md §2, hard reqs 6–7).
 *
 * Grading always happens on the server against stored answers; the client
 * only ever sends which option(s) it chose. Every result carries feedback for
 * every option — a learner always sees why the right answer is right and why
 * each distractor is wrong.
 */

export interface GradableOption {
  id: string;
  text: string;
  isCorrect: boolean;
  feedback: string;
  /** For order items: the token's correct position. */
  position?: number;
}

export type GradableExercise =
  | { kind: "mcq" | "cloze"; questionId: string; options: GradableOption[]; explanation: string }
  | {
      kind: "order";
      questionId: string;
      /** isCorrect=true tokens belong in the sentence; position is their place. */
      tokens: GradableOption[];
      explanation: string;
    }
  | {
      kind: "match";
      /** One question per pair; `answer` is its correct partner. */
      pairs: { questionId: string; left: string; answer: GradableOption }[];
      explanation: string;
    };

export type PracticeResponse =
  | { kind: "choice"; answerId: string }
  | { kind: "order"; answerIds: string[] }
  | { kind: "match"; pairs: { questionId: string; answerId: string }[] };

export interface OptionFeedback {
  id: string;
  text: string;
  isCorrect: boolean;
  chosen: boolean;
  feedback: string;
}

export type GradeResult =
  | {
      ok: true;
      kind: "choice";
      correct: boolean;
      correctId: string;
      options: OptionFeedback[];
      explanation: string;
    }
  | {
      ok: true;
      kind: "order";
      correct: boolean;
      expected: { id: string; text: string }[];
      /** First position where the learner's order diverges, if any. */
      firstWrong: number | null;
      tokens: OptionFeedback[];
      explanation: string;
    }
  | {
      ok: true;
      kind: "match";
      correct: boolean;
      pairs: { questionId: string; left: string; correctId: string; chosenId: string | null; correct: boolean; feedback: string }[];
      explanation: string;
    }
  | { ok: false; error: "invalid-response" };

export function grade(ex: GradableExercise, res: PracticeResponse): GradeResult {
  if ((ex.kind === "mcq" || ex.kind === "cloze") && res.kind === "choice") {
    const chosen = ex.options.find((o) => o.id === res.answerId);
    const right = ex.options.find((o) => o.isCorrect);
    if (!chosen || !right) return { ok: false, error: "invalid-response" };
    return {
      ok: true,
      kind: "choice",
      correct: chosen.isCorrect,
      correctId: right.id,
      options: ex.options.map((o) => ({
        id: o.id,
        text: o.text,
        isCorrect: o.isCorrect,
        chosen: o.id === chosen.id,
        feedback: o.feedback,
      })),
      explanation: ex.explanation,
    };
  }

  if (ex.kind === "order" && res.kind === "order") {
    const ids = new Set(ex.tokens.map((t) => t.id));
    if (res.answerIds.some((id) => !ids.has(id)) || new Set(res.answerIds).size !== res.answerIds.length)
      return { ok: false, error: "invalid-response" };
    const expected = ex.tokens
      .filter((t) => t.isCorrect)
      .sort((a, b) => (a.position ?? 0) - (b.position ?? 0));
    let firstWrong: number | null = null;
    const len = Math.max(expected.length, res.answerIds.length);
    for (let i = 0; i < len; i++) {
      if (expected[i]?.id !== res.answerIds[i]) {
        firstWrong = i;
        break;
      }
    }
    const used = new Set(res.answerIds);
    return {
      ok: true,
      kind: "order",
      correct: firstWrong === null,
      expected: expected.map((t) => ({ id: t.id, text: t.text })),
      firstWrong,
      tokens: ex.tokens.map((t) => ({
        id: t.id,
        text: t.text,
        isCorrect: t.isCorrect,
        chosen: used.has(t.id),
        feedback: t.feedback,
      })),
      explanation: ex.explanation,
    };
  }

  if (ex.kind === "match" && res.kind === "match") {
    const byQ = new Map(res.pairs.map((p) => [p.questionId, p.answerId]));
    const validAnswers = new Set(ex.pairs.map((p) => p.answer.id));
    if (res.pairs.some((p) => !validAnswers.has(p.answerId))) return { ok: false, error: "invalid-response" };
    const pairs = ex.pairs.map((p) => {
      const chosenId = byQ.get(p.questionId) ?? null;
      const correct = chosenId === p.answer.id;
      // A wrong match explains both sides: why this left item pairs with its
      // real partner, and where the chosen item actually belongs.
      const chosenPair = ex.pairs.find((x) => x.answer.id === chosenId);
      const feedback = correct
        ? p.answer.feedback
        : [
            p.answer.feedback,
            chosenPair ? `"${chosenPair.answer.text}" belongs with "${chosenPair.left}": ${chosenPair.answer.feedback}` : null,
          ]
            .filter(Boolean)
            .join(" ");
      return { questionId: p.questionId, left: p.left, correctId: p.answer.id, chosenId, correct, feedback };
    });
    return { ok: true, kind: "match", correct: pairs.every((p) => p.correct), pairs, explanation: ex.explanation };
  }

  return { ok: false, error: "invalid-response" };
}

/**
 * Deterministic shuffle (by a string seed) so the same item shows the same
 * order on the server render and in the client — no hydration mismatch, and
 * the correct answer is never simply "always first".
 */
export function seededShuffle<T>(items: T[], seed: string): T[] {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
  const rand = () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j]!, out[i]!];
  }
  return out;
}
