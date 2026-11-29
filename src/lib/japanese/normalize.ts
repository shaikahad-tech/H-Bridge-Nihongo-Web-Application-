/**
 * Japanese text normalization for the vocabulary pipeline (Phase 5).
 *
 * Sources format Japanese inconsistently — mixed Unicode normalization forms,
 * stray whitespace, full-width Latin/digits, katakana middle dots. These helpers
 * bring everything to one representation so word+reading keys match reliably and
 * search behaves predictably. Pure functions, unit-tested in normalize.test.ts.
 */

export type Jlpt = "N5" | "N4" | "N3" | "N2" | "N1";

const KANA = /[぀-ゟ゠-ヿー・ｦ-ﾝ]/; // hira, kata, ー, ・, half-width kana
const KANJI = /[一-鿿㐀-䶿豈-﫿]/;
const JAPANESE = new RegExp(`${KANA.source}|${KANJI.source}`);

/** Unicode NFC — the canonical composed form. Everything else builds on this. */
export function nfc(s: string): string {
  return s.normalize("NFC");
}

/** Collapse internal whitespace and trim. */
function squish(s: string): string {
  return s.replace(/\s+/g, " ").trim();
}

/**
 * Convert full-width ASCII (letters, digits, punctuation) to half-width, but
 * leave Japanese full-width characters (kana, kanji, 　) untouched.
 */
export function toHalfWidthAscii(s: string): string {
  return s
    .replace(/[！-～]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0))
    .replace(/　/g, " ");
}

/** Normalize a Japanese surface form (word). NFC, trim; no width folding of kana. */
export function normalizeWord(s: string): string {
  return squish(nfc(s));
}

/** Normalize a kana reading. NFC, trim, drop spaces entirely (readings have none). */
export function normalizeReading(s: string): string {
  return nfc(s).replace(/\s+/g, "").trim();
}

/** Clean an English meaning without destroying sense distinctions. */
export function normalizeMeaning(s: string): string {
  return squish(toHalfWidthAscii(nfc(s)))
    .replace(/^[;,\s]+|[;,\s]+$/g, "")
    .trim();
}

/** De-duplicate a list of meanings case-insensitively, preserving order. */
export function dedupeMeanings(meanings: string[]): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const m of meanings.map(normalizeMeaning)) {
    if (!m) continue;
    const key = m.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(m);
  }
  return out;
}

/** True when the string is entirely kana (a valid reading). */
export function isAllKana(s: string): boolean {
  const t = normalizeReading(s);
  return t.length > 0 && [...t].every((ch) => KANA.test(ch));
}

/** True when the string contains any Japanese character. */
export function hasJapanese(s: string): boolean {
  return JAPANESE.test(nfc(s));
}

/** Parse a level from "N5".."N1", "5".."1", or numeric 5..1 → the enum, else null. */
export function parseJlpt(v: unknown): Jlpt | null {
  if (v == null) return null;
  const s = String(v).trim().toUpperCase();
  if (["N5", "N4", "N3", "N2", "N1"].includes(s)) return s as Jlpt;
  const n = Number(s.replace(/^N/, ""));
  const map: Record<number, Jlpt> = { 5: "N5", 4: "N4", 3: "N3", 2: "N2", 1: "N1" };
  return map[n] ?? null;
}

/** N5 is "easier/higher" than N1. Returns the easier of two levels. */
export function easierLevel(a: Jlpt, b: Jlpt): Jlpt {
  const rank: Record<Jlpt, number> = { N5: 5, N4: 4, N3: 3, N2: 2, N1: 1 };
  return rank[a] >= rank[b] ? a : b;
}

/**
 * Merge a new source's JLPT classification into a record's existing one — the
 * core provenance/conflict rule (steps 9, 30). Never guesses or discards: the
 * per-source map is preserved, the primary level is the *easiest* seen, and a
 * conflict is flagged whenever more than one distinct level exists. Pure and
 * DB-free so it can be unit-tested directly.
 */
export function mergeClassification(
  existingLevel: Jlpt | null,
  existingSources: Record<string, string> | null,
  incomingSource: string,
  incomingLevel: Jlpt,
): { jlpt: Jlpt; jlptSources: Record<string, string>; jlptConflict: boolean } {
  const jlptSources = { ...(existingSources ?? {}), [incomingSource]: incomingLevel };
  const levels = new Set<string>(Object.values(jlptSources));
  if (existingLevel) levels.add(existingLevel);
  return {
    jlpt: existingLevel ? easierLevel(existingLevel, incomingLevel) : incomingLevel,
    jlptSources,
    jlptConflict: levels.size > 1,
  };
}
