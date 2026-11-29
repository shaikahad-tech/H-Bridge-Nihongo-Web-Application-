/**
 * The JLPT 読解 standard, per level (docs/READING_AUDIT_AND_SPEC.md §2 and §7,
 * decisions in docs/READING_CHECKLIST.md). Pure data and arithmetic — shared
 * by the validator, the importer, the timer and the dashboard.
 *
 * Sources: the JLPT's 大問のねらい documents (lengths, formats per level) and
 * the official guidebook / 2020 N4–N5 revision (approximate question counts,
 * which the JLPT says vary slightly from one sitting to the next).
 */
import type { JlptLevel } from "@/lib/types";

export const READING_LEVELS: JlptLevel[] = ["N5", "N4", "N3", "N2", "N1"];

/** Formats in the order they appear in the test. */
export const READING_FORMATS = ["short", "mid", "long", "integrated", "thematic", "info"] as const;
export type ReadingFormat = (typeof READING_FORMATS)[number];

export const QUESTION_TYPES = ["content", "reason", "reference", "underline", "author", "compare", "condition", "gist"] as const;
export type QuestionType = (typeof QUESTION_TYPES)[number];

export type DbReadingFormat = "SHORT" | "MID" | "LONG" | "INTEGRATED" | "THEMATIC" | "INFO";
export type DbQuestionType = "CONTENT" | "REASON" | "REFERENCE" | "UNDERLINE" | "AUTHOR" | "COMPARE" | "CONDITION" | "GIST";

export const FORMAT_INFO: Record<ReadingFormat, { ja: string; en: string; db: DbReadingFormat; slug: string }> = {
  short: { ja: "短文", en: "Short passages", db: "SHORT", slug: "short" },
  mid: { ja: "中文", en: "Mid-length passages", db: "MID", slug: "mid" },
  long: { ja: "長文", en: "Long passages", db: "LONG", slug: "long" },
  integrated: { ja: "統合理解", en: "Integrated comprehension", db: "INTEGRATED", slug: "integrated" },
  thematic: { ja: "主張理解", en: "Thematic comprehension", db: "THEMATIC", slug: "thematic" },
  info: { ja: "情報検索", en: "Information retrieval", db: "INFO", slug: "info" },
};

/** The controlled question-type list (spec §7). */
export const QUESTION_TYPE_INFO: Record<QuestionType, { ja: string; en: string; db: DbQuestionType }> = {
  content: { ja: "内容一致", en: "Content match", db: "CONTENT" },
  reason: { ja: "理由・因果", en: "Reason and cause", db: "REASON" },
  reference: { ja: "指示語", en: "What a word refers to", db: "REFERENCE" },
  underline: { ja: "下線部の意味", en: "Meaning of the underlined part", db: "UNDERLINE" },
  author: { ja: "筆者の考え・主張", en: "The writer's view", db: "AUTHOR" },
  compare: { ja: "比較（統合）", en: "Comparing two texts", db: "COMPARE" },
  condition: { ja: "条件検索", en: "Finding what meets the conditions", db: "CONDITION" },
  gist: { ja: "要旨", en: "Main point", db: "GIST" },
};

export const formatFromDb = (db: string): ReadingFormat | null =>
  READING_FORMATS.find((f) => FORMAT_INFO[f].db === db) ?? null;
export const questionTypeFromDb = (db: string): QuestionType | null =>
  QUESTION_TYPES.find((t) => QUESTION_TYPE_INFO[t].db === db) ?? null;

export interface FormatStandard {
  /** Official target length in characters (readings excluded): [n, n] or a range. */
  target: readonly [number, number];
  /** Accepted length: 0.8 × the low target … 1.2 × the high target. */
  band: readonly [number, number];
  /** Questions allowed per passage (spec §7). */
  questions: readonly [number, number];
  /** One mock section uses `passages` texts of this format with `questionsEach` questions. */
  mock: { passages: number; questionsEach: number };
}

const std = (
  low: number,
  high: number,
  questions: readonly [number, number],
  passages: number,
  questionsEach: number,
): FormatStandard => ({
  target: [low, high],
  band: [Math.round(low * 0.8), Math.round(high * 1.2)],
  questions,
  mock: { passages, questionsEach },
});

/**
 * Lengths: 大問のねらい. Questions per passage: spec §7. Mock mix: official
 * approximate counts (N5/N4 2020 revision; N3–N1 guidebook).
 */
export const STANDARDS: Record<JlptLevel, Partial<Record<ReadingFormat, FormatStandard>>> = {
  N5: {
    short: std(80, 80, [1, 1], 2, 1),
    mid: std(250, 250, [2, 3], 1, 2),
    info: std(250, 250, [1, 1], 1, 1),
  },
  N4: {
    short: std(100, 200, [1, 1], 3, 1),
    mid: std(450, 450, [2, 3], 1, 3),
    info: std(400, 400, [1, 2], 1, 2),
  },
  N3: {
    short: std(150, 200, [1, 1], 4, 1),
    mid: std(350, 350, [2, 3], 2, 3),
    long: std(550, 550, [3, 4], 1, 4),
    info: std(600, 600, [1, 2], 1, 2),
  },
  N2: {
    short: std(200, 200, [1, 1], 5, 1),
    mid: std(500, 500, [2, 3], 3, 3),
    integrated: std(600, 600, [2, 3], 1, 2),
    thematic: std(900, 900, [3, 4], 1, 3),
    info: std(700, 700, [1, 2], 1, 2),
  },
  N1: {
    short: std(200, 200, [1, 1], 4, 1),
    mid: std(500, 500, [2, 3], 3, 3),
    long: std(1000, 1000, [3, 4], 1, 4),
    integrated: std(600, 600, [2, 3], 1, 3),
    thematic: std(1000, 1000, [3, 4], 1, 4),
    info: std(700, 700, [1, 2], 1, 2),
  },
};

export const formatsFor = (level: JlptLevel): ReadingFormat[] => READING_FORMATS.filter((f) => STANDARDS[level][f]);

/** Question types each format must use at least once in every passage. */
export const FORMAT_REQUIRES: Partial<Record<ReadingFormat, QuestionType[][]>> = {
  // Each inner list is "at least one of".
  integrated: [["compare"]],
  thematic: [["author", "gist"]],
  long: [["author", "gist"]],
};

/** Every question of an information-retrieval passage is a conditions question. */
export const INFO_TYPE: QuestionType = "condition";

/** Question types a level must cover somewhere across its passages (spec §7). */
export const LEVEL_REQUIRES: Record<JlptLevel, QuestionType[]> = {
  N5: ["content", "reason", "reference", "condition"],
  N4: ["content", "reason", "reference", "underline", "condition"],
  N3: ["content", "reason", "reference", "underline", "author", "gist", "condition"],
  N2: ["content", "reason", "reference", "underline", "author", "gist", "compare", "condition"],
  N1: ["content", "reason", "reference", "underline", "author", "gist", "compare", "condition"],
};

/** Minimum complete mock sections per level (release gates R1/R2). */
export const MIN_MOCK_SETS: Record<JlptLevel, number> = { N5: 4, N4: 4, N3: 4, N2: 3, N1: 3 };

// ── Time ─────────────────────────────────────────────────────────────────────

/**
 * The JLPT times the whole section, not reading alone (decision 3). The mock
 * gives reading the section time minus 45 seconds per vocabulary/grammar item
 * in that section, rounded to the nearest minute.
 */
export const SECTION_MINUTES: Record<JlptLevel, number> = { N5: 40, N4: 55, N3: 70, N2: 105, N1: 110 };
/** Official vocabulary + grammar item counts sharing that section. */
export const LANGUAGE_ITEMS: Record<JlptLevel, number> = { N5: 17, N4: 21, N3: 23, N2: 54, N1: 45 };
export const SECONDS_PER_LANGUAGE_ITEM = 45;

export const mockMinutes = (level: JlptLevel) =>
  Math.round(SECTION_MINUTES[level] - (LANGUAGE_ITEMS[level] * SECONDS_PER_LANGUAGE_ITEM) / 60);
export const mockSeconds = (level: JlptLevel) => mockMinutes(level) * 60;

/** A question costs about as much time as reading 100 characters. */
export const CHARS_PER_QUESTION = 100;

const midTarget = (s: FormatStandard) => (s.target[0] + s.target[1]) / 2;

/** Σ (target characters + 100 × questions) over one mock section's mix. */
export function mockWeight(level: JlptLevel): number {
  let w = 0;
  for (const f of formatsFor(level)) {
    const s = STANDARDS[level][f]!;
    w += s.mock.passages * (midTarget(s) + CHARS_PER_QUESTION * s.mock.questionsEach);
  }
  return w;
}

/** Characters in one mock section at target length (for the level's pace). */
export function mockChars(level: JlptLevel): number {
  let c = 0;
  for (const f of formatsFor(level)) {
    const s = STANDARDS[level][f]!;
    c += s.mock.passages * midTarget(s);
  }
  return c;
}

/**
 * Exam pace for one passage: its share of the mock section's time, weighted by
 * length and question count, rounded to 10 seconds (never under a minute).
 */
export function paceSeconds(level: JlptLevel, chars: number, questions: number): number {
  const raw = (mockSeconds(level) * (chars + CHARS_PER_QUESTION * questions)) / mockWeight(level);
  return Math.max(60, Math.round(raw / 10) * 10);
}

/** Reading speed in characters per minute (opening to submitting, answering included). */
export function charsPerMinute(chars: number, seconds: number): number {
  if (!(seconds > 0) || !(chars > 0)) return 0;
  return Math.round((chars * 60) / seconds);
}

/** The level's exam pace in 字/分, computed the same way as a learner's speed. */
export const levelPaceCpm = (level: JlptLevel) => charsPerMinute(mockChars(level), mockSeconds(level));

// ── Timer ────────────────────────────────────────────────────────────────────

/** WCAG 2.2.1: the learner can keep exam pace, extend it, or turn the limit off. */
export const TIMER_MODES = ["paced", "extended", "untimed"] as const;
export type TimerMode = (typeof TIMER_MODES)[number];
export const TIMER_DB: Record<TimerMode, "PACED" | "EXTENDED" | "UNTIMED"> = {
  paced: "PACED",
  extended: "EXTENDED",
  untimed: "UNTIMED",
};
export const EXTEND_FACTOR = 1.5;

export function timeLimit(baseSeconds: number, mode: TimerMode): number | null {
  if (mode === "untimed") return null;
  return mode === "extended" ? Math.round(baseSeconds * EXTEND_FACTOR) : baseSeconds;
}

// ── Evidence thresholds (dashboard) ─────────────────────────────────────────

/** A format needs this many answered questions before it can be called weak. */
export const WEAK_MIN_ANSWERS = 6;
/** …and accuracy below this. */
export const WEAK_BELOW = 0.7;
export const WEAK_MAX = 3;
