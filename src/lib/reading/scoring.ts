/**
 * Grading and option order for reading questions (pure; unit-tested).
 * The server grades — the browser never learns which option is right until
 * the attempt is submitted.
 */

/** FNV-1a, 32-bit. */
export function fnv1a(s: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * The display order of a question's options: a Fisher–Yates shuffle seeded
 * by the question id, so every learner and every reload sees the same order
 * (and the authored position — balanced per level — is not the shown one).
 */
export function shuffled<T>(items: readonly T[], seed: string): T[] {
  const out = [...items];
  const rand = mulberry32(fnv1a(seed));
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j]!, out[i]!];
  }
  return out;
}

export interface GradableOption {
  id: string;
  isCorrect: boolean;
}
export interface GradableQuestion {
  id: string;
  options: GradableOption[];
}

export interface GradedItem {
  questionId: string;
  /** null = left unanswered (allowed in Exam mode; counts as wrong). */
  chosenId: string | null;
  correctId: string;
  correct: boolean;
}

export type GradeResult =
  | { ok: true; items: GradedItem[]; correct: number; total: number }
  | { ok: false; error: "unknown-question" | "unknown-option" | "duplicate-answer" | "no-key" };

/**
 * Grade a set of answers against the stored key. Every question of the set
 * is graded; answers naming a question outside the set, or an option of
 * another question, are refused rather than ignored.
 */
export function gradeAnswers(questions: GradableQuestion[], answers: { questionId: string; answerId: string | null }[]): GradeResult {
  const byId = new Map(questions.map((q) => [q.id, q]));
  const chosen = new Map<string, string | null>();
  for (const a of answers) {
    const q = byId.get(a.questionId);
    if (!q) return { ok: false, error: "unknown-question" };
    if (chosen.has(a.questionId)) return { ok: false, error: "duplicate-answer" };
    if (a.answerId !== null && !q.options.some((o) => o.id === a.answerId)) return { ok: false, error: "unknown-option" };
    chosen.set(a.questionId, a.answerId);
  }
  const items: GradedItem[] = [];
  for (const q of questions) {
    const key = q.options.filter((o) => o.isCorrect);
    if (key.length !== 1) return { ok: false, error: "no-key" };
    const chosenId = chosen.get(q.id) ?? null;
    items.push({ questionId: q.id, chosenId, correctId: key[0]!.id, correct: chosenId === key[0]!.id });
  }
  return { ok: true, items, correct: items.filter((i) => i.correct).length, total: items.length };
}

export const percent = (correct: number, total: number) => (total ? Math.round((100 * correct) / total) : 0);
