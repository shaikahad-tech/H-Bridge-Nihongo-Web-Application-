/**
 * The grammar content contract (docs/GRAMMAR_PRODUCT_SPEC.md §5) as authored
 * data. Editorial packs (src/lib/grammar/content/*) are written in this shape,
 * checked by validate.ts, and loaded into the relational model by import.ts.
 *
 * Japanese strings use the compact furigana notation from furigana.ts:
 * "私[わたし]は学生[がくせい]です。"
 */
import type { CategoryKey, ControlledTag, Register } from "./taxonomy";

export type JlptLevel = "N5" | "N4" | "N3" | "N2" | "N1";
export const LEVEL_ORDER: JlptLevel[] = ["N5", "N4", "N3", "N2", "N1"];
/** Lower number = earlier/easier level. */
export const levelRank = (l: JlptLevel) => LEVEL_ORDER.indexOf(l);

export type RelationKind = "PREREQUISITE" | "CONTRAST" | "SIMILAR";
export type Stage = "recognition" | "guided-production" | "contrast";
export const STAGE_TO_DB = {
  recognition: "RECOGNITION",
  "guided-production": "GUIDED_PRODUCTION",
  contrast: "CONTRAST",
} as const;
export const STAGE_FROM_DB: Record<string, Stage> = {
  RECOGNITION: "recognition",
  GUIDED_PRODUCTION: "guided-production",
  CONTRAST: "contrast",
};

export interface PackExample {
  /** Japanese with furigana notation; the plain sentence is derived from it. */
  jp: string;
  /** Controlled, natural English translation. */
  en: string;
  /** The span of the plain sentence that demonstrates the pattern. */
  target: string;
  /** Optional literal gloss — only when it teaches a real distinction. */
  literal?: string;
}

/**
 * Direction: for PREREQUISITE, THIS point requires `to` first
 * (source requires target — spec §6).
 */
export interface PackRelation {
  to: string;
  kind: RelationKind;
  note: string;
}

export interface PackOption {
  text: string;
  correct?: boolean;
  feedback: string;
}

interface PracticeBase {
  stage: Stage;
  /** Instruction or context sentence shown above the item. */
  prompt: string;
  /** Why the answer is right — the answer explanation. */
  explanation: string;
  /** CONTRAST items name the point they are distinguished from. */
  contrastWith?: string;
}

export interface ChoicePractice extends PracticeBase {
  kind: "mcq" | "cloze";
  /** The question line; for cloze it contains the blank "＿＿". */
  question: string;
  options: PackOption[];
}

export interface MatchPractice extends PracticeBase {
  kind: "match";
  pairs: { left: string; right: string; feedback: string }[];
}

export interface OrderPractice extends PracticeBase {
  kind: "order";
  /** Tokens in the single correct order. */
  tokens: { text: string; feedback: string }[];
  /** Plausible tokens that do not belong in the sentence. */
  distractors?: { text: string; feedback: string }[];
  /** English the learner is building toward. */
  meaning: string;
}

export type PackPractice = ChoicePractice | MatchPractice | OrderPractice;

/** Families the spec requires four or more practice items for (§4, §5). */
export type CoreFamily =
  | "particle"
  | "te-form"
  | "condition"
  | "modality"
  | "giving-receiving"
  | "advanced-contrast";

export interface PackPoint {
  slug: string;
  title: string;
  jlpt: JlptLevel;
  category: CategoryKey;
  secondary?: CategoryKey[];
  tags: ControlledTag[];
  /** One clear English sentence. */
  summary: string;
  /** Formation / connection rules. */
  structure: string;
  /** Meaning, nuance, and use. */
  explanation: string;
  register: Register;
  /** Attachment, semantic and use limits — at least one. */
  restrictions: string[];
  usageNotes?: string;
  commonMistakes?: string;
  examples: PackExample[];
  relations: PackRelation[];
  /** Reason, when the point deliberately has no prerequisite or contrast. */
  standalone?: string;
  practice: PackPractice[];
  coreFamily?: CoreFamily;
  frequencyBand?: "core" | "common" | "uncommon" | "rare";
  /** Provenance: where this content revision came from. */
  source: string;
  sourceUrl?: string;
}

/** A practice item that belongs to a lesson rather than one point's check. */
export type TargetedPractice = PackPractice & { target: string };

export interface PackLesson {
  slug: string;
  title: string;
  objective: string;
  estMinutes: number;
  /** Ordered grammar points taught in this lesson. */
  points: string[];
}

export interface PackTrack {
  slug: string;
  level: JlptLevel;
  order: number;
  title: string;
  titleJa?: string;
  /** Short outcome statement. */
  outcome: string;
  /** What the learner should know first. */
  prerequisites: string;
  lessons: PackLesson[];
  /** Extra mixed items (e.g. N5 mixed application). */
  mixed?: { title: string; objective: string; estMinutes: number; items: TargetedPractice[] };
  /** Exit diagnostic (N5: 20+ items, 80%, critical contrasts resolved). */
  diagnostic?: {
    title: string;
    objective: string;
    estMinutes: number;
    passPercent: number;
    items: TargetedPractice[];
  };
}

/** Pairs a learner must not leave unresolved (spec §4 N5 exit). */
export interface CriticalContrast {
  key: string;
  label: string;
  a: string;
  b: string;
}

export type ReconciliationDecision =
  | { slug: string; action: "keep"; reason: string }
  | { slug: string; action: "merge"; into: string; reason: string }
  | {
      slug: string;
      action: "propose-reclassify";
      to: JlptLevel;
      reason: string;
      /** Set by the editor: approve moves it, reject keeps it at its level. */
      decision?: "approved" | "rejected";
    }
  | { slug: string; action: "new"; reason: string };

export interface GrammarPack {
  level: JlptLevel;
  points: PackPoint[];
  tracks: PackTrack[];
  criticalContrasts: CriticalContrast[];
  reconciliation: ReconciliationDecision[];
  /** Slugs present in the live database when the pack was reconciled. */
  liveSnapshot: string[];
  /** Points outside this pack that relations may point at, with their level. */
  externalSlugs?: Record<string, JlptLevel>;
  /** Mixed-application item count the spec requires for this level (§4). */
  mixedRange?: [number, number];
  /** Minimum exit-diagnostic size for this level (§4). */
  diagnosticMin?: number;
}

/** Sign-off record written by a human editor (review-ledger.json). */
export interface ReviewLedgerEntry {
  reviewedBy: string;
  reviewedAt: string; // ISO date
  contentHash: string;
}
/** An editor's decision on a proposed level move (reconciliation). */
export interface ReclassificationDecisionEntry {
  decision: "approved" | "rejected";
  decidedBy: string;
  decidedAt: string; // ISO date
}
export interface ReviewLedger {
  points: Record<string, ReviewLedgerEntry>;
  /** Decisions on `propose-reclassify` entries, keyed by slug. */
  decisions?: Record<string, ReclassificationDecisionEntry>;
}

/** The editorial decision on a reconciliation entry, from the pack or the ledger. */
export function decisionFor(d: ReconciliationDecision, ledger: ReviewLedger): "approved" | "rejected" | undefined {
  if (d.action !== "propose-reclassify") return undefined;
  return d.decision ?? ledger.decisions?.[d.slug]?.decision;
}
