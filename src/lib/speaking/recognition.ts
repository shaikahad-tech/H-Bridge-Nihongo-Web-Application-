/**
 * Keyword coverage for opt-in speech recognition (pure; unit-tested).
 *
 * Recognition is off unless the learner turns it on, runs in the browser's
 * own speech service, and is never a grade: it only counts which of an
 * item's keywords were heard. The transcript stays in memory on the page and
 * is never stored or sent; only the count is saved with the attempt.
 */
import { parseAnnotated, plainOf } from "@/lib/reading/annotate";

const toHira = (s: string) => s.replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));
const norm = (s: string) => toHira(s).replace(/[\s　、。！？「」『』,.!?・ー〜~]/g, "");

/** The forms a keyword may be heard in: as written, in kana, and its stem (減らす → 減ら). */
export function keywordForms(annotated: string): string[] {
  const plain = norm(plainOf(annotated));
  const kana = norm(
    parseAnnotated(annotated)
      .map((r) => r.reading ?? r.text)
      .join(""),
  );
  const forms = new Set([plain, kana]);
  for (const f of [plain, kana]) if (f.length >= 3 && /[ぁ-ゖ]$/.test(f)) forms.add(f.slice(0, -1));
  return [...forms].filter(Boolean);
}

/** Which keywords (by index) a transcript contains. */
export function keywordHits(transcript: string, keywords: string[]): number[] {
  const heard = norm(transcript);
  return keywords.flatMap((k, i) => (keywordForms(k).some((f) => heard.includes(f)) ? [i] : []));
}
