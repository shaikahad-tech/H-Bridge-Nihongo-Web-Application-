/**
 * Small constructors that keep the authored packs readable. They only build
 * plain objects of the contract types — the validator checks everything.
 */
import type { QuestionType } from "../standards";
import {
  AI_DRAFT,
  type Annotated,
  type Part,
  type PackAnchor,
  type PackGlossaryEntry,
  type PackOption,
  type PackPassage,
  type PackQuestion,
  type PackTable,
  type PackTableCell,
  type PackTextSegment,
} from "../contract";

export const para = (jp: Annotated, en: string, part?: Part): PackTextSegment => ({ kind: "paragraph", jp, en, ...(part ? { part } : {}) });
export const heading = (jp: Annotated, en: string, part?: Part): PackTextSegment => ({ kind: "heading", jp, en, ...(part ? { part } : {}) });
export const item = (jp: Annotated, en: string, part?: Part): PackTextSegment => ({ kind: "item", jp, en, ...(part ? { part } : {}) });

export const cell = (jp: Annotated, en?: string): PackTableCell => (en === undefined ? { jp } : { jp, en });
export const table = (t: Omit<PackTable, "kind">): PackTable => ({ kind: "table", ...t });

/** A wrong option with its feedback. */
export const no = (jp: Annotated, feedback: string): PackOption => ({ jp, feedback });
/** The correct option with its feedback. */
export const yes = (jp: Annotated, feedback: string): PackOption => ({ jp, correct: true, feedback });

type AnchorLike = string | PackAnchor;
const anchor = (a: AnchorLike): PackAnchor => (typeof a === "string" ? { quote: a } : a);

export function q(
  key: string,
  type: QuestionType,
  prompt: Annotated,
  options: PackOption[],
  proof: AnchorLike[],
  explanation: string,
  underline?: PackAnchor & { label: string },
): PackQuestion {
  return { key, type, prompt, options, proof: proof.map(anchor), explanation, ...(underline ? { underline } : {}) };
}

export const gloss = (word: string, reading: string, meaning: string, noteJa?: Annotated): PackGlossaryEntry =>
  noteJa ? { word, reading, meaning, noteJa } : { word, reading, meaning };

export const passage = (p: Omit<PackPassage, "source"> & Partial<Pick<PackPassage, "source">>): PackPassage => ({
  ...p,
  source: p.source ?? AI_DRAFT,
});
