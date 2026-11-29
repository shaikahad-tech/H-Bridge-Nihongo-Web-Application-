import type { JlptLevel, Stage } from "./contract";
import type { PointState, NextAction, WeakArea } from "./progress";
import type { Register } from "./taxonomy";
import type { GrammarVisibility } from "./visibility";
import { trackCounts } from "./progress";

export interface PointProgress {
  state: PointState;
  complete: boolean;
  checkPassed: boolean;
  remaining: Record<Stage, number>;
  available: Record<Stage, number>;
  inReview: boolean;
  skipped: boolean;
  mastery: number | null;
}

export interface TrackPointView {
  id: number;
  slug: string;
  title: string;
  summary: string;
  visibility: GrammarVisibility;
  progress: PointProgress;
}

export interface TrackLessonView {
  slug: string;
  title: string;
  objective: string | null;
  estMinutes: number;
  points: TrackPointView[];
  complete: boolean;
}

export interface TrackView {
  slug: string;
  order: number;
  title: string;
  titleJa: string | null;
  outcome: string | null;
  prerequisites: string | null;
  estMinutes: number;
  lessons: TrackLessonView[];
  review: { slug: string; title: string; objective: string | null; estMinutes: number; points: string[] } | null;
  mixed: { slug: string; title: string; objective: string | null; estMinutes: number; items: number } | null;
  diagnostic: { slug: string; title: string; objective: string | null; estMinutes: number; passPercent: number; minItems: number } | null;
  counts: ReturnType<typeof trackCounts>;
  /** Every point is published (or previewed) — the track can be studied. */
  available: boolean;
  complete: boolean;
}

export interface LevelSummary {
  level: JlptLevel;
  /** Points a learner can look up at this level. */
  listed: number;
  /** This level is taught through tracks (otherwise reference only). */
  hasTracks: boolean;
  /** Track points complete / total, for track levels. */
  complete: number;
  total: number;
}

export interface DiagnosticSummary {
  attempted: number;
  total: number;
  correct: number;
  percent: number;
  passed: boolean;
  complete: boolean;
  unresolved: string[];
  passPercent: number;
}

export interface GrammarDashboard {
  level: JlptLevel;
  defaultLevel: JlptLevel;
  preview: boolean;
  levels: LevelSummary[];
  tracks: TrackView[];
  next: NextAction;
  dueGrammar: number;
  weak: (WeakArea & { contrastLabel: string | null })[];
  diagnostic: DiagnosticSummary | null;
}

export interface GrammarTrackPage {
  level: JlptLevel;
  preview: boolean;
  track: TrackView;
  prev: { slug: string; title: string } | null;
  next: { slug: string; title: string } | null;
  /** The first point to work on next in this track, if any. */
  resume: { lesson: string; point: string; title: string } | null;
  diagnostic: DiagnosticSummary | null;
}

export interface PracticeItemView {
  id: string;
  kind: "mcq" | "cloze" | "match" | "order";
  stage: Stage;
  prompt: string;
  /** mcq/cloze: the question line; order: the meaning to build. */
  question: string;
  options: { id: string; text: string }[];
  /** match only: the left-hand items. */
  pairs: { questionId: string; left: string }[];
  target: { slug: string; title: string } | null;
  contrast: { slug: string; title: string } | null;
}

export interface RelatedPointView {
  slug: string;
  title: string;
  summary: string;
  jlpt: JlptLevel | null;
  kind: "PREREQUISITE" | "CONTRAST" | "SIMILAR";
  /** "requires" = this point needs it first; "required-by" = it builds on this point. */
  direction: "requires" | "required-by" | "both";
  note: string | null;
  learnable: boolean;
}

export interface GrammarPointPage {
  id: number;
  slug: string;
  title: string;
  summary: string;
  structure: string;
  explanation: string | null;
  usageNotes: string | null;
  commonMistakes: string | null;
  register: Register | null;
  registerLabel: string | null;
  restrictions: string[];
  jlpt: JlptLevel | null;
  category: { key: string; label: string } | null;
  secondary: { key: string; label: string }[];
  tags: string[];
  examples: { japanese: string; furigana: string | null; english: string; highlight: string | null }[];
  contrasts: RelatedPointView[];
  prerequisites: RelatedPointView[];
  leadsTo: RelatedPointView[];
  similar: RelatedPointView[];
  visibility: GrammarVisibility;
  preview: boolean;
  practice: PracticeItemView[];
  progress: PointProgress;
  place: { track: string; trackTitle: string; lesson: string; lessonTitle: string; next: { slug: string; title: string } | null } | null;
  provenance: { source: string | null; revisedAt: string | null; reviewedBy: string | null; reviewedAt: string | null; version: number };
}

export type PointLookup = { kind: "found"; page: GrammarPointPage } | { kind: "redirect"; slug: string } | { kind: "missing" };

export interface ReferenceFilters {
  level?: JlptLevel;
  category?: string;
  form?: string;
  register?: string;
  state?: PointState;
  q?: string;
  page?: number;
}

export interface ReferenceItem {
  slug: string;
  title: string;
  structure: string;
  summary: string;
  jlpt: JlptLevel | null;
  banner: GrammarVisibility["banner"];
  category: string | null;
  register: string | null;
  state: PointState;
}

export interface TrackPracticePage {
  level: JlptLevel;
  preview: boolean;
  track: { slug: string; title: string; available: boolean };
  lesson: { slug: string; title: string; objective: string | null; kind: "REVIEW" | "PRACTICE" | "DIAGNOSTIC"; estMinutes: number };
  context: "track-review" | "mixed" | "diagnostic";
  items: PracticeItemView[];
  diagnostic: DiagnosticSummary | null;
  passPercent: number | null;
}
