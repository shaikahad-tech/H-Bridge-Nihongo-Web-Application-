/**
 * View models for the reading UI (client-safe: types only, no server code).
 */
import type { JlptLevel } from "@/lib/types";
import type { NextAction, FormatProgress, WeakType } from "./progress";
import type { QuestionType, ReadingFormat, TimerMode } from "./standards";
import type { StoredTable } from "./table";

export type ReaderMode = "study" | "exam";

export interface UnderlineMark {
  id: string;
  label: string;
  start: number;
  end: number;
}

export interface TokenMark {
  start: number;
  end: number;
  /** null for a text block; "c", "h.<col>" or "<row>.<col>" inside a table. */
  cell: string | null;
  /** Index into ReaderPassage.lookups. */
  lookup: number;
}

export interface ReaderSegment {
  id: string;
  index: number;
  kind: "heading" | "paragraph" | "item" | "table";
  part: "A" | "B" | null;
  text: string | null;
  textExam: string | null;
  translation: string | null;
  table: StoredTable | null;
  underlines: UnderlineMark[];
  tokens: TokenMark[];
}

export interface LookupEntry {
  base: string;
  reading: string;
  vocabularyId: number | null;
  meanings: string[];
  level: JlptLevel | null;
  /** The passage glossary's meaning, when the word is glossed. */
  gloss: string | null;
}

export interface ReaderOption {
  id: string;
  text: string;
  /** Exam-mode annotation (readings only above the level). */
  textExam: string;
}

export interface ReaderQuestion {
  id: string;
  index: number;
  type: QuestionType;
  prompt: string;
  promptExam: string;
  /** In display order (deterministically shuffled per question). */
  options: ReaderOption[];
}

export interface GlossaryItem {
  id: string;
  word: string;
  reading: string;
  meaning: string;
  noteJa: string | null;
  noteJaExam: string | null;
  vocabularyId: number | null;
}

export interface PassageRef {
  slug: string;
  title: string;
  titleJa: string;
  format: ReadingFormat;
}

export interface ReaderPassage {
  id: string;
  slug: string;
  level: JlptLevel;
  format: ReadingFormat;
  title: string;
  titleJa: string;
  titleJaExam: string;
  purpose: string;
  genre: string;
  /** 統合理解: labels of texts Ａ and Ｂ, in both annotations. */
  parts: { A: string; B: string; AExam: string; BExam: string } | null;
  charCount: number;
  questionCount: number;
  paceSeconds: number;
  version: number;
  draft: boolean;
  preview: boolean;
  segments: ReaderSegment[];
  questions: ReaderQuestion[];
  glossary: GlossaryItem[];
  lookups: LookupEntry[];
  grammar: { slug: string; title: string; linked: boolean }[];
  history: { attempts: number; best: { correct: number; total: number } | null; lastAttemptId: string | null };
  prev: PassageRef | null;
  next: PassageRef | null;
  furiganaDefault: boolean;
  /** Vocabulary ids the learner already reviews (for "Add to review" state). */
  inReview: number[];
}

export interface ProofMark {
  segmentIndex: number;
  start: number | null;
  end: number | null;
  row: number | null;
  col: number | null;
}

export interface GradedOption {
  id: string;
  text: string;
  feedback: string;
  isCorrect: boolean;
}

export interface GradedQuestion {
  id: string;
  index: number;
  type: QuestionType;
  prompt: string;
  chosenId: string | null;
  correctId: string;
  correct: boolean;
  explanation: string;
  options: GradedOption[];
  proofs: ProofMark[];
}

export interface AttemptResult {
  attemptId: string;
  slug: string;
  mode: ReaderMode;
  correct: number;
  total: number;
  seconds: number;
  chars: number;
  cpm: number;
  paceSeconds: number;
  paceCpm: number;
  timerMode: TimerMode | null;
  overTime: boolean;
  finishedAt: string;
  /** The passage changed since this attempt (questions may differ). */
  outdated: boolean;
  questions: GradedQuestion[];
}

// ── Dashboard ───────────────────────────────────────────────────────────────

export type LibraryStatus = "unread" | "done" | "missed";

export interface LibraryCard {
  slug: string;
  title: string;
  titleJa: string;
  purpose: string;
  format: ReadingFormat;
  genre: string;
  charCount: number;
  questionCount: number;
  paceSeconds: number;
  types: QuestionType[];
  draft: boolean;
  status: LibraryStatus;
  last: { correct: number; total: number } | null;
  mockSet: number | null;
}

export interface MockSetSummary {
  set: number;
  passages: number;
  reviewed: number;
  /** scored = every passage signed off; preview = drafts allowed by the editor flag. */
  availability: "scored" | "preview" | "awaiting-review" | "incomplete";
  inProgressId: string | null;
  best: { correct: number; total: number; mockId: string } | null;
  taken: number;
  read: number;
}

export interface ReadingDashboardData {
  level: JlptLevel;
  levels: { level: JlptLevel; passages: number }[];
  progress: FormatProgress[];
  weak: FormatProgress[];
  weakTypes: WeakType[];
  next: NextAction;
  nextTitle: string | null;
  mocks: MockSetSummary[];
  mockMinutes: number;
  paceCpm: number;
  myCpm: number | null;
  library: LibraryCard[];
  totals: { passages: number; drafts: number; read: number };
  preview: boolean;
}

// ── Mocks ───────────────────────────────────────────────────────────────────

export interface MockRunPassage {
  attemptId: string;
  passage: ReaderPassage;
}

export interface MockRun {
  id: string;
  level: JlptLevel;
  set: number;
  preview: boolean;
  timerMode: TimerMode;
  timeLimitSec: number;
  elapsedSec: number;
  passages: MockRunPassage[];
  /** questionId → chosen option id (saved progress). */
  answers: Record<string, string>;
}

export interface MockResult {
  id: string;
  level: JlptLevel;
  set: number;
  preview: boolean;
  timerMode: TimerMode;
  timeLimitSec: number;
  elapsedSec: number;
  overTime: boolean;
  correct: number;
  total: number;
  finishedAt: string;
  byFormat: { format: ReadingFormat; correct: number; total: number }[];
  passages: { attemptId: string; slug: string; title: string; titleJa: string; format: ReadingFormat; correct: number; total: number; seconds: number }[];
}
