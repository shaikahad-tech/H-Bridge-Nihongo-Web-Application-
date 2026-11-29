/**
 * The text units of a passage — every separately rendered piece of Japanese
 * (paragraphs, table cells, question prompts, options). Word boundaries,
 * vocabulary checks and the reading check all work per unit, with offsets
 * into the unit's plain text.
 *
 * Unit keys:
 *   "<seg>"            text segment
 *   "<seg>.c"          table caption
 *   "<seg>.h.<col>"    table column header
 *   "<seg>.<row>.<col>" table data cell
 *   "q.<i>"            question prompt
 *   "q.<i>.<opt>"      option
 */
import { createHash } from "node:crypto";
import { plainOf } from "./annotate";
import { isTable, type PackPassage } from "./contract";

export interface TextUnit {
  key: string;
  annotated: string;
  plain: string;
  /** In the passage body (not a question or option). */
  body: boolean;
}

export function passageUnits(p: PackPassage): TextUnit[] {
  const units: TextUnit[] = [];
  const add = (key: string, annotated: string, body: boolean) => units.push({ key, annotated, plain: plainOf(annotated), body });
  p.segments.forEach((s, i) => {
    if (!isTable(s)) return add(String(i), s.jp, true);
    if (s.caption) add(`${i}.c`, s.caption.jp, true);
    s.columns.forEach((c, col) => add(`${i}.h.${col}`, c.jp, true));
    s.rows.forEach((row, r) => row.forEach((c, col) => add(`${i}.${r}.${col}`, c.jp, true)));
  });
  p.questions.forEach((q, i) => {
    add(`q.${i}`, q.prompt, false);
    q.options.forEach((o, j) => add(`q.${i}.${j}`, o.jp, false));
  });
  return units;
}

/** Fingerprint of a passage's plain text, so a stale tokens file is caught. */
export function unitsHash(units: TextUnit[]): string {
  return createHash("sha256")
    .update(JSON.stringify(units.map((u) => [u.key, u.plain])))
    .digest("hex")
    .slice(0, 16);
}

/** A content word: [start, end, dictionary form, its reading (hiragana), part of speech]. */
export type TokenTuple = [number, number, string, string, TokenPos];
export type TokenPos = "n" | "v" | "a" | "adv" | "adn" | "conj" | "int";

/** A furigana reading the analyzer reads differently: [unit, start, end, authored, analyzer]. */
export type ReadingMismatch = [string, number, number, string, string];

/** A reading that breaks a fixed rule (counters after numbers, weekdays): [unit, start, end, authored, message]. */
export type ReadingRuleError = [string, number, number, string, string];

export interface PassageTokens {
  hash: string;
  units: Record<string, TokenTuple[]>;
  /** For the editor to confirm (warnings). */
  readings: ReadingMismatch[];
  /** Definite mistakes (errors). */
  ruleErrors: ReadingRuleError[];
  /** N5/N4 kana phrases no word could be found in (no lookup is offered for them). */
  unresolved?: string[];
}

export interface TokensFile {
  generatedBy: string;
  analyzer: string;
  passages: Record<string, PassageTokens>;
}
