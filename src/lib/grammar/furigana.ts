import { rubyHtml } from "@/lib/japanese/ruby-html";

/**
 * Compact furigana notation for authored grammar content.
 *
 *   "私[わたし]は学生[がくせい]です。"
 *
 * A bracketed kana reading attaches to the run of kanji immediately before
 * it. One authored string yields both the plain sentence and semantic
 * <ruby> HTML (the same markup ExampleSentence.furigana already uses), so the
 * two can never drift apart.
 */

const KANJI = "\\u3400-\\u4DBF\\u4E00-\\u9FFF\\uF900-\\uFAFF\\u3005\\u3006\\u30F6";
const KANJI_CHAR = new RegExp(`[${KANJI}]`);
const KANJI_RUN_THEN_READING = new RegExp(`([${KANJI}]+)\\[([^\\]]*)\\]`, "g");
const KANA_ONLY = /^[ぁ-ゖァ-ヺー]+$/;

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** The sentence without readings: "私[わたし]は" → "私は". */
export function toPlain(annotated: string): string {
  return annotated.replace(/\[[^\]]*\]/g, "");
}

/** Semantic ruby HTML: "私[わたし]は" → "<ruby>私<rt>わたし</rt></ruby>は". */
export function toRubyHtml(annotated: string): string {
  let out = "";
  let last = 0;
  for (const m of annotated.matchAll(KANJI_RUN_THEN_READING)) {
    const at = m.index ?? 0;
    out += escapeHtml(annotated.slice(last, at));
    out += `<ruby>${escapeHtml(m[1]!)}<rt>${escapeHtml(m[2]!)}</rt></ruby>`;
    last = at + m[0].length;
  }
  return out + escapeHtml(annotated.slice(last));
}

// A run of Japanese text: kana, kanji, Japanese punctuation, fullwidth forms
// (including the cloze blank ＿), and any bracketed readings inside it.
const JP_RUN = new RegExp(
  `(?:[${KANJI}ぁ-ゖァ-ヺ・ー\\u3000-\\u303F\\uFF01-\\uFF65]|\\[[ぁ-ゖァ-ヺー]+\\])+`,
  "g",
);

/**
 * HTML for mixed English/Japanese UI text (prompts, options, feedback):
 * Japanese runs get `lang="ja"` (so screen readers switch voice) and ruby for
 * bracketed readings; a cloze blank "＿＿" is announced as a blank. Everything
 * else is escaped, so the result is safe to inject.
 */
export function toLangHtml(text: string, blankLabel = "blank"): string {
  let out = "";
  let last = 0;
  for (const m of text.matchAll(JP_RUN)) {
    const at = m.index ?? 0;
    out += escapeHtml(text.slice(last, at));
    const ruby = toRubyHtml(m[0]).replace(
      /＿＿/g,
      `<span class="cloze-blank" aria-hidden="true">＿＿</span><span class="sr-only">${escapeHtml(blankLabel)}</span>`,
    );
    out += `<span lang="ja">${ruby}</span>`;
    last = at + m[0].length;
  }
  return out + escapeHtml(text.slice(last));
}

/**
 * Wrap the part of a sentence that shows the grammar point in <mark>, given
 * its ruby HTML and the target span of the plain sentence. A boundary that
 * falls inside a ruby word moves outward to the whole word, so markup stays
 * well-formed. Returns the HTML unchanged when the target is not found.
 */
export function highlightRubyHtml(html: string, target: string | null | undefined): string {
  html = rubyHtml(html);
  if (!target) return html;
  // Tokenise into tags, readings (<rt>…</rt>, which are not part of the plain
  // text) and single visible characters (an entity counts as one).
  const tokens = html.match(/<rt>[\s\S]*?<\/rt>|<[^>]+>|&[a-z#0-9]+;|[\s\S]/gi) ?? [];
  const visible = (t: string) => !t.startsWith("<");
  const plainChars = tokens.filter(visible).map((t) => (t.startsWith("&") ? decodeEntity(t) : t));
  const start = plainChars.join("").indexOf(target);
  if (start < 0) return html;
  const end = start + [...target].length;

  let out = "";
  let p = 0;
  let rubyStart = -1; // index in `out` where the current <ruby> began
  let openPending = false;
  let closePending = false;
  for (const t of tokens) {
    if (t === "<ruby>") {
      rubyStart = out.length;
      out += t;
      continue;
    }
    if (t === "</ruby>") {
      out += t;
      rubyStart = -1;
      if (closePending) {
        out += "</mark>";
        closePending = false;
      }
      continue;
    }
    if (t.startsWith("<")) {
      out += t;
      continue;
    }
    if (p === start && !openPending) {
      if (rubyStart >= 0) out = `${out.slice(0, rubyStart)}<mark>${out.slice(rubyStart)}`;
      else out += "<mark>";
      openPending = true;
    }
    out += t;
    p += 1;
    if (p === end && openPending) {
      if (rubyStart >= 0) closePending = true;
      else out += "</mark>";
    }
  }
  return out;
}

function decodeEntity(e: string): string {
  return ({ "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": '"', "&#39;": "'" } as Record<string, string>)[e] ?? e;
}

export interface FuriganaIssue {
  code: "bracket" | "reading" | "unannotated-kanji";
  message: string;
}

/**
 * Check authored notation. With `requireAll`, every kanji must carry a
 * reading — the N5 standard, where learners cannot be assumed to know any.
 */
export function checkFurigana(annotated: string, requireAll = false): FuriganaIssue[] {
  const issues: FuriganaIssue[] = [];
  const opens = (annotated.match(/\[/g) ?? []).length;
  const closes = (annotated.match(/\]/g) ?? []).length;
  if (opens !== closes) {
    issues.push({ code: "bracket", message: `unbalanced brackets in "${annotated}"` });
    return issues;
  }
  // Every "[" must directly follow a kanji run.
  for (const m of annotated.matchAll(/\[/g)) {
    const before = annotated[(m.index ?? 0) - 1] ?? "";
    if (!KANJI_CHAR.test(before)) {
      issues.push({
        code: "bracket",
        message: `reading not attached to kanji at "${annotated.slice(Math.max(0, (m.index ?? 0) - 3), (m.index ?? 0) + 4)}"`,
      });
    }
  }
  for (const m of annotated.matchAll(KANJI_RUN_THEN_READING)) {
    if (!KANA_ONLY.test(m[2]!)) {
      issues.push({ code: "reading", message: `reading for ${m[1]} must be kana, got "${m[2]}"` });
    }
  }
  if (requireAll) {
    const stripped = annotated.replace(KANJI_RUN_THEN_READING, "");
    const bare = stripped.match(new RegExp(`[${KANJI}]+`, "g"));
    if (bare) {
      issues.push({
        code: "unannotated-kanji",
        message: `kanji without a reading: ${[...new Set(bare)].join(", ")}`,
      });
    }
  }
  return issues;
}

export const hasKanji = (s: string) => KANJI_CHAR.test(s);
