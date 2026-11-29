/**
 * Resolve authored anchors (quotes / table cells) to concrete spans — shared
 * by the validator (must resolve uniquely) and the importer (stores offsets).
 */
import { plainOf } from "./annotate";
import { isTable, type PackAnchor, type PackPassage, type PackTable } from "./contract";

export type ResolvedAnchor =
  | { kind: "text"; seg: number; start: number; end: number }
  | { kind: "cell"; seg: number; row: number; col: number };

export type AnchorResult = { ok: true; anchor: ResolvedAnchor } | { ok: false; reason: string };

const SPACE = /[\s　]/;

/**
 * Where `needle` occurs in `haystack`, ignoring spaces on both sides — N5/N4
 * texts put spaces between phrases (分かち書き), and a quote should not have
 * to reproduce them. Returns [start, end) offsets into the original text.
 */
export function occurrences(haystack: string, needle: string): [number, number][] {
  const compactNeedle = [...needle].filter((c) => !SPACE.test(c)).join("");
  if (!compactNeedle) return [];
  const map: number[] = [];
  let compact = "";
  for (let i = 0; i < haystack.length; i++) {
    if (SPACE.test(haystack[i]!)) continue;
    map.push(i);
    compact += haystack[i];
  }
  const out: [number, number][] = [];
  let i = compact.indexOf(compactNeedle);
  while (i >= 0) {
    out.push([map[i]!, map[i + compactNeedle.length - 1]! + 1]);
    i = compact.indexOf(compactNeedle, i + 1);
  }
  return out;
}

/** Does `text` contain `part`, ignoring spaces? */
export const containsIgnoringSpaces = (text: string, part: string) => occurrences(text, part).length > 0;

export function resolveAnchor(p: PackPassage, a: PackAnchor): AnchorResult {
  if (a.cell) {
    const tables = p.segments.map((s, i) => [s, i] as const).filter(([s]) => isTable(s));
    const pick = a.seg !== undefined ? tables.find(([, i]) => i === a.seg) : tables.length === 1 ? tables[0] : undefined;
    if (!pick) return { ok: false, reason: a.seg !== undefined ? `segment ${a.seg} is not a table` : "several tables: give seg" };
    const t = pick[0] as PackTable;
    const [row, col] = a.cell;
    if (!t.rows[row] || !t.rows[row]![col]) return { ok: false, reason: `no cell [${row}, ${col}]` };
    return { ok: true, anchor: { kind: "cell", seg: pick[1], row, col } };
  }
  const quote = a.quote ?? "";
  if (!quote.trim()) return { ok: false, reason: "empty quote" };
  if (/\[|\]/.test(quote)) return { ok: false, reason: "quote must be plain text (no readings)" };
  if (a.nth !== undefined && a.seg === undefined) return { ok: false, reason: "nth needs seg" };
  const scope = p.segments
    .map((s, i) => [s, i] as const)
    .filter(([s, i]) => !isTable(s) && (a.seg === undefined || i === a.seg));
  if (a.seg !== undefined && !scope.length) return { ok: false, reason: `segment ${a.seg} is not a text segment` };
  const hits: { seg: number; start: number; end: number }[] = [];
  for (const [s, i] of scope)
    for (const [start, end] of occurrences(plainOf((s as { jp: string }).jp), quote)) hits.push({ seg: i, start, end });
  if (!hits.length) return { ok: false, reason: `quote not found: "${quote}"` };
  if (a.nth !== undefined) {
    const h = hits[a.nth - 1];
    if (!h) return { ok: false, reason: `only ${hits.length} occurrence(s) of "${quote}"` };
    return { ok: true, anchor: { kind: "text", seg: h.seg, start: h.start, end: h.end } };
  }
  if (hits.length > 1) return { ok: false, reason: `"${quote}" occurs ${hits.length} times — add seg/nth` };
  return { ok: true, anchor: { kind: "text", seg: hits[0]!.seg, start: hits[0]!.start, end: hits[0]!.end } };
}

/** Sort key for "question order follows the text": [segment, position]. */
export const anchorOrder = (a: ResolvedAnchor): [number, number] =>
  a.kind === "text" ? [a.seg, a.start] : [a.seg, a.row * 1000 + a.col];

export const compareOrder = (x: [number, number], y: [number, number]) => x[0] - y[0] || x[1] - y[1];
