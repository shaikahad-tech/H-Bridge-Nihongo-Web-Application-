/**
 * Lightweight shared types used across UI and data layers.
 */

export type JlptLevel = "N5" | "N4" | "N3" | "N2" | "N1";
export const JLPT_LEVELS: JlptLevel[] = ["N5", "N4", "N3", "N2", "N1"];

export type SkillArea =
  "KANA" | "KANJI" | "VOCABULARY" | "GRAMMAR" | "READING" | "LISTENING" | "WRITING" | "SPEAKING";

export type ItemType = "KANA" | "KANJI" | "VOCABULARY" | "GRAMMAR" | "SENTENCE";

export type ReadingKind = "ON" | "KUN" | "NANORI";

/** Review grade — Anki-style four-button rating. */
export type ReviewGrade = 0 | 1 | 2 | 3; // again | hard | good | easy
export const GRADE_LABELS: Record<ReviewGrade, string> = {
  0: "Again",
  1: "Hard",
  2: "Good",
  3: "Easy",
};

// ── View models (what pages/components consume) ──────────────────────────────

export interface KanjiSummary {
  id: number;
  literal: string;
  jlpt: JlptLevel | null;
  grade: number | null; // KANJIDIC2 school grade; 1–6 Kyōiku, 8 secondary Jōyō, 9–10 Jinmeiyō
  strokeCount: number;
  meanings: string[];
  primaryOn: string | null;
  primaryKun: string | null;
  mastery?: number; // 0..1 for the current learner
}

/** KanjiVG stroke order: one SVG path per stroke, in stroke order. */
export interface StrokeData {
  /** One SVG path per stroke, in stroke order. */
  strokes: string[];
  /** Source box edge (KanjiVG is 109). */
  viewBox?: number;
}

export interface KanjiDetail extends KanjiSummary {
  frequency: number | null;
  grade: number | null;
  mnemonic: string | null;
  strokeData: StrokeData | null;
  readings: { kind: ReadingKind; reading: string; isPrimary: boolean }[];
  radicals: { literal: string; meaning: string; isPrimary: boolean }[];
  compounds: {
    word: string;
    reading: string;
    meanings: string[];
    jlpt: JlptLevel | null;
  }[];
  similar: { literal: string; reason: string | null; meanings: string[] }[];
  examples: { japanese: string; furigana: string | null; english: string }[];
}
