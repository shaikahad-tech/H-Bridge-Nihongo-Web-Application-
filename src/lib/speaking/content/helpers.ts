/**
 * Small constructors that keep the authored speaking packs readable. They
 * only build plain objects of the contract types — the validator checks
 * everything. Japanese goes in the first argument of l / m / ok / ng and in
 * `titleJa`, `partner` and `jp` fields (npm run reading:furigana adds the
 * readings to exactly those).
 */
import {
  SPEAKING_AI_DRAFT,
  type Choice,
  type Gloss,
  type Line,
  type ModelAnswer,
  type PatternItem,
  type PatternStep,
  type PronunciationItem,
  type QuickResponseItem,
  type ReadAloudItem,
  type RetellItem,
  type RolePlayItem,
  type RolePlayTurn,
  type ShadowingItem,
  type SpeechItem,
  type VerbalExpressionItem,
} from "../contract";
import type { Register } from "../standards";

/** A line of Japanese with its English gloss. */
export const l = (jp: string, en: string, speaker?: string): Line => (speaker ? { jp, en, speaker } : { jp, en });
/** A model answer. */
export const m = (jp: string, en: string, register: Register = "polite", note?: string): ModelAnswer =>
  note ? { jp, en, register, note } : { jp, en, register };
/** The correct option. */
export const ok = (jp: string, en: string, feedback: string): Choice => ({ jp, en, correct: true, feedback });
/** A wrong option. */
export const ng = (jp: string, en: string, feedback: string): Choice => ({ jp, en, feedback });
export const g = (word: string, reading: string, meaning: string): Gloss => ({ word, reading, meaning });

type Omit2<T> = Omit<T, "kind" | "source" | "glossary"> & { glossary?: Gloss[] };
const base = { source: SPEAKING_AI_DRAFT };

export const qr = (i: Omit2<QuickResponseItem>): QuickResponseItem => ({ ...base, glossary: [], ...i, kind: "quick-response" });
export const ve = (i: Omit2<VerbalExpressionItem>): VerbalExpressionItem => ({ ...base, glossary: [], ...i, kind: "verbal-expression" });
export const sh = (i: Omit2<ShadowingItem>): ShadowingItem => ({ ...base, glossary: [], ...i, kind: "shadowing" });
export const pd = (i: Omit2<PatternItem>): PatternItem => ({ ...base, glossary: [], ...i, kind: "pattern" });
export const rp = (i: Omit2<RolePlayItem>): RolePlayItem => ({ ...base, glossary: [], ...i, kind: "role-play" });
export const ra = (i: Omit2<ReadAloudItem>): ReadAloudItem => ({ ...base, glossary: [], ...i, kind: "read-aloud" });
export const rt = (i: Omit2<RetellItem>): RetellItem => ({ ...base, glossary: [], ...i, kind: "retell" });
export const sp = (i: Omit2<SpeechItem>): SpeechItem => ({ ...base, glossary: [], ...i, kind: "speech" });
export const pr = (i: Omit2<PronunciationItem>): PronunciationItem => ({ ...base, glossary: [], ...i, kind: "pronunciation" });

/** A pattern-drill step: the cue, the expected answer, and the verb (kana, dictionary form) the engine checks. */
export const s = (cue: Line, answer: Line, base?: string): PatternStep => (base ? { cue, answer: { jp: answer.jp, en: answer.en }, base } : { cue, answer: { jp: answer.jp, en: answer.en } });

/** Role-play turns. */
export const partner = (key: string, line: Line, next?: string): RolePlayTurn => (next ? { key, who: "partner", line, next } : { key, who: "partner", line });
export const you = (key: string, hint: string, intents: RolePlayTurn["intents"]): RolePlayTurn => ({ key, who: "learner", hint, intents });
