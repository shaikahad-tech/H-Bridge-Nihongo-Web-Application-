/**
 * Reading progress from evidence (pure; unit-tested). Only finished attempts
 * count; accuracy uses each passage's latest attempt, so re-reading a
 * passage replaces its score instead of averaging it away.
 */
import { charsPerMinute, READING_FORMATS, WEAK_BELOW, WEAK_MAX, WEAK_MIN_ANSWERS, type QuestionType, type ReadingFormat } from "./standards";

export interface AttemptFact {
  id: string;
  passageId: string;
  format: ReadingFormat;
  finishedAt: Date;
  seconds: number;
  chars: number;
  correct: number;
  total: number;
}

export interface AnswerFact {
  attemptId: string;
  passageId: string;
  questionId: string;
  format: ReadingFormat;
  type: QuestionType;
  correct: boolean;
  at: Date;
}

export interface FormatProgress {
  format: ReadingFormat;
  available: number;
  done: number;
  /** 0…1 over each passage's latest attempt; null before any attempt. */
  accuracy: number | null;
  answered: number;
  /** Median 字/分 over recent attempts; null before any attempt. */
  medianCpm: number | null;
}

export function median(values: number[]): number | null {
  if (!values.length) return null;
  const v = [...values].sort((a, b) => a - b);
  const mid = Math.floor(v.length / 2);
  return v.length % 2 ? v[mid]! : Math.round((v[mid - 1]! + v[mid]!) / 2);
}

/** The latest finished attempt per passage. */
export function latestPerPassage(attempts: AttemptFact[]): Map<string, AttemptFact> {
  const out = new Map<string, AttemptFact>();
  for (const a of attempts) {
    const cur = out.get(a.passageId);
    if (!cur || a.finishedAt > cur.finishedAt) out.set(a.passageId, a);
  }
  return out;
}

export const RECENT_SPEED_ATTEMPTS = 20;

export function formatProgress(available: Record<ReadingFormat, number>, attempts: AttemptFact[]): FormatProgress[] {
  const latest = latestPerPassage(attempts);
  return READING_FORMATS.filter((f) => (available[f] ?? 0) > 0 || attempts.some((a) => a.format === f)).map((format) => {
    const mine = [...latest.values()].filter((a) => a.format === format);
    const total = mine.reduce((n, a) => n + a.total, 0);
    const correct = mine.reduce((n, a) => n + a.correct, 0);
    const recent = attempts
      .filter((a) => a.format === format)
      .sort((x, y) => y.finishedAt.getTime() - x.finishedAt.getTime())
      .slice(0, RECENT_SPEED_ATTEMPTS)
      .map((a) => charsPerMinute(a.chars, a.seconds))
      .filter((c) => c > 0);
    return {
      format,
      available: available[format] ?? 0,
      done: mine.length,
      accuracy: total ? correct / total : null,
      answered: total,
      medianCpm: median(recent),
    };
  });
}

/** Formats with enough evidence and accuracy below the line, weakest first (max three). */
export function weakFormats(progress: FormatProgress[]): FormatProgress[] {
  return progress
    .filter((p) => p.accuracy !== null && p.answered >= WEAK_MIN_ANSWERS && p.accuracy < WEAK_BELOW)
    .sort((a, b) => a.accuracy! - b.accuracy! || a.format.localeCompare(b.format))
    .slice(0, WEAK_MAX);
}

export interface WeakType {
  format: ReadingFormat;
  type: QuestionType;
  answered: number;
  accuracy: number;
}

export const WEAK_TYPE_MIN_ANSWERS = 3;

/** Question types a learner misses within a format (latest answer per question). */
export function weakTypes(answers: AnswerFact[]): WeakType[] {
  const latest = new Map<string, AnswerFact>();
  for (const a of answers) {
    const cur = latest.get(a.questionId);
    if (!cur || a.at > cur.at) latest.set(a.questionId, a);
  }
  const groups = new Map<string, AnswerFact[]>();
  for (const a of latest.values()) groups.set(`${a.format}|${a.type}`, [...(groups.get(`${a.format}|${a.type}`) ?? []), a]);
  const out: WeakType[] = [];
  for (const [k, list] of groups) {
    const [format, type] = k.split("|") as [ReadingFormat, QuestionType];
    const accuracy = list.filter((a) => a.correct).length / list.length;
    if (list.length >= WEAK_TYPE_MIN_ANSWERS && accuracy < WEAK_BELOW) out.push({ format, type, answered: list.length, accuracy });
  }
  return out.sort((a, b) => a.accuracy - b.accuracy || b.answered - a.answered).slice(0, WEAK_MAX);
}

// ── The single next action on the dashboard ─────────────────────────────────

export interface LadderPassage {
  id: string;
  slug: string;
  format: ReadingFormat;
  mockSet?: number | null;
}

export type NextAction =
  | { kind: "resume-mock"; mockId: string; set: number }
  | { kind: "read"; slug: string; format: ReadingFormat; position: number; ofFormat: number }
  | { kind: "practise-weak"; format: ReadingFormat }
  | { kind: "mock"; set: number }
  | { kind: "review"; slug: string }
  | { kind: "done" };

export function nextAction(input: {
  ladder: LadderPassage[];
  attempted: Set<string>;
  openMock: { id: string; set: number } | null;
  weak: FormatProgress[];
  mocksAvailable: number[];
  mocksTaken: Set<number>;
  /** Latest attempt per passage was below full marks. */
  missed: string[];
}): NextAction {
  if (input.openMock) return { kind: "resume-mock", mockId: input.openMock.id, set: input.openMock.set };
  const practice = input.ladder.filter((p) => p.mockSet == null || !input.mocksAvailable.includes(p.mockSet) || input.mocksTaken.has(p.mockSet));
  const unread = practice.find((p) => !input.attempted.has(p.id));
  if (unread) {
    const same = practice.filter((p) => p.format === unread.format);
    return { kind: "read", slug: unread.slug, format: unread.format, position: same.indexOf(unread) + 1, ofFormat: same.length };
  }
  if (input.weak[0]) return { kind: "practise-weak", format: input.weak[0].format };
  const mock = input.mocksAvailable.find((n) => !input.mocksTaken.has(n));
  if (mock !== undefined) return { kind: "mock", set: mock };
  if (input.missed[0]) return { kind: "review", slug: input.missed[0] };
  return { kind: "done" };
}
