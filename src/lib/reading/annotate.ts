/**
 * Bracket-notation furigana for reading passages (pure; safe in client code).
 *
 *   "図書館[としょかん]で本[ほん]を借[か]ります。"
 *
 * A bracketed kana reading attaches to the run of kanji immediately before it
 * — the notation grammar packs already use (src/lib/grammar/furigana.ts).
 * One authored string yields the plain text (for offsets, counting and
 * search), the ruby runs (for rendering), and the Exam-mode variant that keeps
 * only the readings of runs containing a kanji above the passage's level.
 */
import type { JlptLevel } from "@/lib/types";

const KANJI = "\\u3400-\\u4DBF\\u4E00-\\u9FFF\\uF900-\\uFAFF\\u3005\\u3006\\u30F6";
const KANJI_CHAR = new RegExp(`[${KANJI}]`);
const KANJI_GLOBAL = new RegExp(`[${KANJI}]`, "g");
const RUN_WITH_READING = new RegExp(`([${KANJI}]+)\\[([^\\]]*)\\]`, "g");
const KANA_ONLY = /^[ぁ-ゖァ-ヺー]+$/;

export const LEVEL_RANK: Record<JlptLevel, number> = { N5: 0, N4: 1, N3: 2, N2: 3, N1: 4 };

/** One piece of annotated text, with offsets into the plain (reading-free) text. */
export interface Run {
  text: string;
  /** Kana reading for a kanji run. */
  reading?: string;
  start: number;
  end: number;
}

export function parseAnnotated(src: string): Run[] {
  const runs: Run[] = [];
  let last = 0;
  let pos = 0;
  const pushPlain = (t: string) => {
    if (!t) return;
    runs.push({ text: t, start: pos, end: pos + t.length });
    pos += t.length;
  };
  for (const m of src.matchAll(RUN_WITH_READING)) {
    const at = m.index ?? 0;
    pushPlain(src.slice(last, at));
    const text = m[1]!;
    runs.push({ text, reading: m[2]!, start: pos, end: pos + text.length });
    pos += text.length;
    last = at + m[0].length;
  }
  pushPlain(src.slice(last));
  return runs;
}

/** The text without readings: "本[ほん]を" → "本を". */
export const plainOf = (src: string) => src.replace(/\[[^\]]*\]/g, "");

/**
 * Characters as the JLPT counts 字数: every character of the plain text
 * except whitespace (punctuation and digits count).
 */
export function charCount(plain: string): number {
  return [...plain.replace(/[\s　]/g, "")].length;
}

export const kanjiIn = (s: string) => s.match(KANJI_GLOBAL) ?? [];
export const hasKanji = (s: string) => KANJI_CHAR.test(s);

/** A kanji is above `level` when its level is harder, or unknown. */
export type KanjiLevelOf = (kanji: string) => JlptLevel | null;
export function isAboveLevel(kanji: string, level: JlptLevel, levelOf: KanjiLevelOf): boolean {
  const k = levelOf(kanji);
  return !k || LEVEL_RANK[k] > LEVEL_RANK[level];
}

/** Exam mode keeps a run's reading only if the run has a kanji above the level. */
export function examAnnotated(src: string, level: JlptLevel, levelOf: KanjiLevelOf): string {
  return parseAnnotated(src)
    .map((r) => {
      if (r.reading === undefined) return r.text;
      return kanjiIn(r.text).some((k) => isAboveLevel(k, level, levelOf)) ? `${r.text}[${r.reading}]` : r.text;
    })
    .join("");
}

export interface AnnotationIssue {
  code: "bracket" | "reading" | "unannotated-kanji";
  message: string;
}

/** Every kanji must carry a kana reading; brackets must be well formed. */
export function checkAnnotation(src: string): AnnotationIssue[] {
  const issues: AnnotationIssue[] = [];
  const opens = (src.match(/\[/g) ?? []).length;
  const closes = (src.match(/\]/g) ?? []).length;
  if (opens !== closes) return [{ code: "bracket", message: `unbalanced brackets in "${src.slice(0, 40)}…"` }];
  for (const m of src.matchAll(/\[/g)) {
    const before = src[(m.index ?? 0) - 1] ?? "";
    if (!KANJI_CHAR.test(before))
      issues.push({
        code: "bracket",
        message: `reading not attached to kanji at "${src.slice(Math.max(0, (m.index ?? 0) - 4), (m.index ?? 0) + 5)}"`,
      });
  }
  for (const m of src.matchAll(RUN_WITH_READING))
    if (!KANA_ONLY.test(m[2]!)) issues.push({ code: "reading", message: `reading for ${m[1]} must be kana, got "${m[2]}"` });
  const bare = src.replace(RUN_WITH_READING, "").match(new RegExp(`[${KANJI}]+`, "g"));
  if (bare) issues.push({ code: "unannotated-kanji", message: `kanji without a reading: ${[...new Set(bare)].join(", ")}` });
  return issues;
}

/** Ruby HTML (all readings) — for server-rendered snippets such as titles. */
export function toRubyHtml(src: string): string {
  return parseAnnotated(src)
    .map((r) => (r.reading === undefined ? escapeHtml(r.text) : `<ruby>${escapeHtml(r.text)}<rt>${escapeHtml(r.reading)}</rt></ruby>`))
    .join("");
}

export const escapeHtml = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const KATAKANA = /[ァ-ヶ]/g;
/** カタカナ → ひらがな (ー and other characters unchanged). */
export const toHiragana = (s: string) => s.replace(KATAKANA, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));
