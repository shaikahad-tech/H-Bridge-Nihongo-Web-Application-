/**
 * The reading content contract — what an authored passage must contain
 * (docs/READING_AUDIT_AND_SPEC.md §7). Packs live in
 * src/lib/reading/content/<level>/*.ts; `npm run reading:validate` enforces
 * everything here, and the importer turns a validated pack into
 * ReadingPassage / ReadingSegment / Exercise / Question / Answer rows.
 *
 * Japanese text uses the bracket notation of grammar packs: every kanji run
 * carries its reading — 図書館[としょかん]で本[ほん]を借[か]ります。 Study
 * mode shows all readings (furigana toggle); Exam mode shows only the
 * readings of runs that contain a kanji above the passage's level.
 */
import type { JlptLevel } from "@/lib/types";
import type { QuestionType, ReadingFormat } from "./standards";

/** Bracket-annotated Japanese. */
export type Annotated = string;

/** 統合理解 has two texts, Ａ and Ｂ. */
export type Part = "A" | "B";

export const GENRES = [
  "notice", // お知らせ・掲示
  "email", // メール
  "memo", // メモ・伝言
  "letter", // 手紙
  "diary", // 日記・作文
  "essay", // エッセイ・随筆
  "explanation", // 解説
  "article", // 記事
  "editorial", // 社説・評論
  "opinion", // 意見文
  "story", // 小説・物語
  "advert", // 広告・チラシ
  "guide", // 案内・パンフレット
  "schedule", // 時刻表・予定表
  "form", // 申込書・書式
] as const;
export type Genre = (typeof GENRES)[number];

export interface PackTextSegment {
  kind: "heading" | "paragraph" | "item";
  part?: Part;
  jp: Annotated;
  /** English translation (Study mode only). */
  en: string;
}

export interface PackTableCell {
  jp: Annotated;
  /** Required whenever the cell has Japanese words (not just numbers/times). */
  en?: string;
}

/** Structured material for 情報検索 — rendered as a semantic <table>. */
export interface PackTable {
  kind: "table";
  part?: Part;
  caption?: { jp: Annotated; en: string };
  /** Column headers (<th scope="col">). */
  columns: PackTableCell[];
  /** Data rows; each has exactly one cell per column. */
  rows: PackTableCell[][];
  /** The first cell of each row is its header (<th scope="row">). */
  rowHeaders?: boolean;
}

export type PackSegment = PackTextSegment | PackTable;
export const isTable = (s: PackSegment): s is PackTable => s.kind === "table";

/**
 * A span of the passage. Either an exact quote (readings excluded) inside a
 * text segment, or one table cell. The quote must be unique in the passage
 * unless `seg` (0-based segment index) and/or `nth` (1-based occurrence in
 * that segment) narrow it down.
 */
export interface PackAnchor {
  quote?: string;
  /** [row, column], 0-based over data rows and columns. */
  cell?: [number, number];
  seg?: number;
  nth?: number;
}

export interface PackOption {
  jp: Annotated;
  correct?: true;
  /** Why this option is right or wrong (English). Every option has one. */
  feedback: string;
}

export interface PackQuestion {
  /** Stable within the passage ("q1", "q2", …). Never reuse a key for a different question. */
  key: string;
  type: QuestionType;
  /** Japanese only. A 下線部/指示語 prompt quotes the underlined text with its label: 「①それ」. */
  prompt: Annotated;
  /** Exactly four, exactly one correct; the authored position is balanced per level. */
  options: PackOption[];
  /** The span(s) that prove the answer — highlighted after checking. */
  proof: PackAnchor[];
  /** 指示語 and 下線部の意味: the underlined span, labelled ①, ②… in the text. */
  underline?: PackAnchor & { label: string };
  /** Why the correct option is right, pointing at the proof (English). */
  explanation: string;
}

export interface PackGlossaryEntry {
  /** Dictionary form as written in the text (kanji or kana). */
  word: string;
  reading: string;
  /** English meaning (Study mode). */
  meaning: string;
  /**
   * Optional Japanese note shown in Exam mode as （注）, the way the test
   * itself explains an unusual word.
   */
  noteJa?: Annotated;
}

export interface PackSource {
  /** Every passage so far is an original AI draft awaiting human sign-off. */
  kind: "ai-draft";
  author: string;
  drafted: string;
  note?: string;
}

export interface PackPassage {
  /** `<level>-<format>-<nn>-<topic>`, e.g. "n3-mid-01-night-library". Never renamed once published. */
  slug: string;
  level: JlptLevel;
  format: ReadingFormat;
  /** Numbered mock section this passage belongs to (1…n). */
  mock?: number;
  /** English title for the library. */
  title: string;
  titleJa: Annotated;
  /** Reading purpose shown on the library card — never a grammar inventory. */
  purpose: string;
  genre: Genre;
  /** 統合理解: what the two texts are (e.g. 「Ａ　ある会社員の意見」). Defaults to Ａ / Ｂ. */
  parts?: { A: Annotated; B: Annotated };
  segments: PackSegment[];
  questions: PackQuestion[];
  /** Every word above the passage's level, plus anything else worth glossing. */
  glossary: PackGlossaryEntry[];
  /** Grammar points the passage uses (slugs), linked from Study mode. */
  grammar?: string[];
  source: PackSource;
}

/** Shared provenance for the AI drafts written with this release. */
export const AI_DRAFT: PackSource = {
  kind: "ai-draft",
  author: "Claude (AI draft)",
  drafted: "2026-10-07",
  note: "Original text written for this app; not adapted from any published test or textbook. Awaiting human editorial sign-off.",
};

// ── Review ledger ───────────────────────────────────────────────────────────

export interface ReadingSignOff {
  reviewedBy: string;
  /** YYYY-MM-DD */
  reviewedAt: string;
  /** The content hash the editor approved; any later edit invalidates it. */
  contentHash: string;
}

export interface ReadingLedger {
  passages: Record<string, ReadingSignOff>;
}

// ── Legacy reconciliation (spec §7 hard requirement 3) ──────────────────────

export type LegacyAction =
  /** A grammar drill: moved, unchanged, to the Study course "Grammar in context". */
  | "rehome"
  /** A short format passage replaced by the new full-length content: archived, never deleted. */
  | "archive";

export interface LegacyReadingEntry {
  slug: string;
  level: JlptLevel;
  /** The format label it carried in the old Reading Room. */
  legacyType: string;
  title: string;
  action: LegacyAction;
  /** Where its old /reading/<slug> link now goes. */
  redirect: string;
  reason: string;
}
