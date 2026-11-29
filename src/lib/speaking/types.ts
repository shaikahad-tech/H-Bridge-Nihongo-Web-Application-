/**
 * What the speaking pages send to the browser. Option correctness and
 * feedback never leave the server before the learner answers: options carry
 * an opaque id only, and `submitSpeakingAttempt` returns the verdict.
 */
import type { JlptLevel } from "@/lib/types";
import type { Register, SpeakingKind } from "./standards";

export interface SpeakingLineView {
  role: string;
  key: string | null;
  next: string | null;
  speaker: string | null;
  text: string;
  textExam: string;
  plain: string;
  gloss: string;
  audioId: string;
  reading: string | null;
  accent: number | null;
}

export interface SpeakingModelView {
  lineKey: string | null;
  intentIndex: number | null;
  intentLabel: string | null;
  hint: string | null;
  next: string | null;
  text: string;
  textExam: string;
  plain: string;
  gloss: string;
  register: Register;
  note: string | null;
  audioId: string;
}

export interface SpeakingChoiceView {
  id: string;
  text: string;
  textExam: string;
  plain: string;
  gloss: string;
  audioId: string;
}

export interface SpeakingGlossView {
  word: string;
  reading: string;
  meaning: string;
  vocabularyId: number | null;
}

export interface SpeakingItemView {
  slug: string;
  level: JlptLevel;
  kind: SpeakingKind;
  title: string;
  titleJa: string;
  purpose: string;
  canDo: { id: number; summary: string }[];
  partner: string | null;
  transform: string | null;
  focus: string | null;
  tip: string | null;
  promptCount: number;
  lines: SpeakingLineView[];
  models: SpeakingModelView[];
  /** Exam-shaped options in server-shuffled order (no correctness). */
  choices: SpeakingChoiceView[];
  glossary: SpeakingGlossView[];
  /** Read-aloud and retell: the Reading passage text (non-table blocks). */
  passage: { slug: string; title: string; titleJa: string; charCount: number; blocks: { text: string; textExam: string; plain: string; translation: string | null }[] } | null;
  draft: boolean;
  /** Spoken phrases (quick response, what-do-you-say) can go to Review. */
  reviewable: boolean;
  inReview: boolean;
  history: { attempts: number; lastAt: string | null; lastComfortable: boolean | null };
  next: { slug: string; title: string } | null;
}

export interface SpeakingAttemptResult {
  attemptId: string;
  /** Exam-shaped items: the verdict and every option's explanation. */
  isCorrect: boolean | null;
  correctChoiceId: string | null;
  feedback: { choiceId: string; isCorrect: boolean; feedback: string }[];
  allChecks: boolean;
  comfortable: boolean;
}

export interface SpeakingCardView {
  slug: string;
  kind: SpeakingKind;
  title: string;
  titleJa: string;
  purpose: string;
  promptCount: number;
  canDo: number[];
  draft: boolean;
  attempts: number;
  comfortable: boolean;
}

export interface KindProgress {
  kind: SpeakingKind;
  items: number;
  practised: number;
  comfortable: number;
}

export interface CanDoStatus {
  id: number;
  level: JlptLevel;
  summary: string;
  /** Role-plays (any level) that practise it. */
  items: { slug: string; level: JlptLevel; title: string }[];
  status: "none" | "not-started" | "practised" | "comfortable";
}

export interface WeakArea {
  kind: SpeakingKind;
  rated: number;
  share: number;
}

export interface SpeakingDashboardData {
  level: JlptLevel;
  kind: SpeakingKind | null;
  progress: KindProgress[];
  library: SpeakingCardView[];
  weak: WeakArea[];
  canDo: CanDoStatus[];
  resume: { slug: string; title: string; kind: SpeakingKind } | null;
  minutesThisWeek: number;
  attemptsThisWeek: number;
  preview: boolean;
}
