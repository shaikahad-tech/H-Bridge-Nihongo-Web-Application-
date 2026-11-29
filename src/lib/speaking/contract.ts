/**
 * The authored Speaking pack format (docs/SPEAKING_CHECKLIST.md).
 *
 * Every Japanese string is annotated text: bracket readings after each kanji
 * run (本[ほん]を読[よ]む), exactly like the Reading packs, so Study mode can
 * show or hide furigana and the validator can check every reading. N5/N4
 * Japanese is written with spaces between phrases.
 *
 * Feedback, glosses and explanations are English (like Reading and Grammar);
 * prompts, model answers and options are Japanese only.
 */
import type { JlptLevel } from "@/lib/types";
import type { Register, SpeakingKind } from "./standards";

export type Annotated = string;

/** One spoken or displayed line. */
export interface Line {
  jp: Annotated;
  /** English gloss, shown in Study mode and after answering. */
  en: string;
  /** Who says it (shown in role-plays and shadowing); omitted for narration. */
  speaker?: string;
  /**
   * Reused lines keep the audio id of their source (reading, listening), so
   * existing MP3s play. New lines use the speaker label "speaking".
   */
  audioSpeaker?: string;
}

/** A model answer the learner compares their own with. */
export interface ModelAnswer {
  jp: Annotated;
  en: string;
  register: Register;
  /** Optional usage note (English). */
  note?: string;
}

/** One exam-shaped option (three per item; exactly one correct). */
export interface Choice {
  jp: Annotated;
  en: string;
  correct?: true;
  /** Why this option is right or wrong (English). */
  feedback: string;
}

export interface Gloss {
  word: string;
  reading: string;
  meaning: string;
}

export interface SpeakingSource {
  kind: "ai-draft";
  author: string;
  drafted: string;
  note?: string;
}

export const SPEAKING_AI_DRAFT: SpeakingSource = {
  kind: "ai-draft",
  author: "Claude (AI draft)",
  drafted: "2026-10-13",
  note: "Original text written for this app; not adapted from any published test or textbook. Awaiting human editorial sign-off.",
};

interface Base {
  /** `n<level>-<code>-<nnn>-<topic>`, e.g. "n5-qr-001-greeting". Never renamed once published. */
  slug: string;
  level: JlptLevel;
  kind: SpeakingKind;
  /** English title for the library. */
  title: string;
  titleJa: Annotated;
  /** What the learner practises — a goal, never a grammar inventory. */
  purpose: string;
  /** Can-do "Speaking" statement numbers this item practises (standards.CAN_DO). */
  canDo?: number[];
  /** Grammar points used (slugs), linked from the item. */
  grammar?: string[];
  glossary: Gloss[];
  source: SpeakingSource;
}

/** 即時応答: hear a line, reply at once. */
export interface QuickResponseItem extends Base {
  kind: "quick-response";
  cue: Line;
  models: ModelAnswer[];
  choices: Choice[];
}

/** 発話表現: a situation, then the right thing to say. */
export interface VerbalExpressionItem extends Base {
  kind: "verbal-expression";
  /** Narration describing the situation, ending with the question (何と言いますか). */
  situation: Line;
  models: ModelAnswer[];
  choices: Choice[];
}

/** Speak along with a model, line by line. */
export interface ShadowingItem extends Base {
  kind: "shadowing";
  /** Where the lines come from — "speaking" for lines written here. */
  from: { kind: "speaking" | "reading" | "listening"; ref?: string };
  lines: Line[];
}

export type Transform =
  | "masu"
  | "masu-negative"
  | "masu-past"
  | "masu-past-negative"
  | "te"
  | "nai"
  | "ta"
  | "potential"
  | "volitional"
  | "passive"
  | "causative"
  | "ba"
  | "honorific"
  | "humble";

export interface PatternStep {
  cue: Line;
  answer: { jp: Annotated; en: string };
  /** Dictionary form of the verb being changed — lets the engine check `answer`. */
  base?: string;
}

/** 口頭練習: change a sentence aloud, step by step. */
export interface PatternItem extends Base {
  kind: "pattern";
  instruction: Line;
  /** The change every step makes, when the conjugation engine can check it. */
  transform?: Transform;
  steps: PatternStep[];
}

export interface RolePlayIntent {
  /** What the learner wants to do at this turn (English), e.g. "Accept the offer". */
  label: string;
  models: ModelAnswer[];
  /** The turn this choice leads to; omitted on the last turn. */
  next?: string;
}

export interface RolePlayTurn {
  key: string;
  who: "partner" | "learner";
  /** Partner turns: what the partner says. */
  line?: Line;
  /** Partner turns: the turn that follows. */
  next?: string;
  /** Learner turns: an English hint of what to do. */
  hint?: string;
  /** Learner turns: one or more intents (branches). */
  intents?: RolePlayIntent[];
}

/** A scripted, branching dialogue mapped to one Can-do statement. */
export interface RolePlayItem extends Base {
  kind: "role-play";
  /** The learner's role and goal, in Japanese. */
  scenario: Line;
  /** Who the learner talks to (Japanese), e.g. 店員[てんいん]. */
  partner: Annotated;
  /** The first turn is the start. */
  turns: RolePlayTurn[];
}

/** 音読: read a Reading passage aloud. The text stays in the Reading pack. */
export interface ReadAloudItem extends Base {
  kind: "read-aloud";
  /** Slug of a Reading passage at the same level. */
  passage: string;
}

/** Read or listen, then retell. */
export interface RetellItem extends Base {
  kind: "retell";
  /** What is retold: a Reading passage (by slug) or a text written here. */
  from: { reading: string } | { text: Line[] };
  task: Line;
  /** Words a good retelling uses. */
  keywords: Line[];
  /** The points to cover (self-check list). */
  points: Line[];
  model: ModelAnswer;
}

/** A short prepared opinion. */
export interface SpeechItem extends Base {
  kind: "speech";
  prompt: Line;
  /** The structure: 主張 → 理由 → 例 → まとめ (each a Japanese hint). */
  frame: Line[];
  /** Useful connectors (だから・例えば・一方で…). */
  connectors: Line[];
  keywords: Line[];
  model: ModelAnswer;
}

export type PronunciationFocus = "length" | "sokuon" | "moraic-n" | "devoicing" | "pitch";

export interface PronunciationWord {
  jp: Annotated;
  /** Kana reading (for mora display). */
  reading: string;
  en: string;
  /** Pitch accent: the mora after which pitch falls (0 = no fall). Required for "pitch". */
  accent?: number;
}

/** Hear the difference, then make it. */
export interface PronunciationItem extends Base {
  kind: "pronunciation";
  focus: PronunciationFocus;
  /** What to listen for (English). */
  tip: string;
  pairs: { a: PronunciationWord; b: PronunciationWord }[];
}

export type SpeakingItem =
  | QuickResponseItem
  | VerbalExpressionItem
  | ShadowingItem
  | PatternItem
  | RolePlayItem
  | ReadAloudItem
  | RetellItem
  | SpeechItem
  | PronunciationItem;

// ── Review ledger ───────────────────────────────────────────────────────────

export interface SpeakingSignOff {
  reviewedBy: string;
  reviewedAt: string;
  contentHash: string;
}

export interface SpeakingLedger {
  items: Record<string, SpeakingSignOff>;
}
