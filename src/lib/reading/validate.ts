/**
 * Reading content validator (docs/READING_AUDIT_AND_SPEC.md §7, hard
 * requirement 8). Pure: takes the packs, the generated tokens file and the
 * review ledger; returns issues. `npm run reading:validate` prints them and
 * the content-lint test fails on any error.
 *
 * Errors are things a learner would notice or the exam would never do:
 * wrong length, wrong question count, English in a question, not four
 * options, a missing explanation or proof, unbalanced answer positions, a
 * kanji without a reading, an above-level word nobody glosses, broken
 * tables, near-duplicate texts, and (with --release) missing sign-off.
 * Warnings are for the editor to look at.
 */
import { vocabularyIssues } from "@/lib/language/vocab-check";
import type { JlptLevel } from "@/lib/types";
import { charCount, checkAnnotation, isAboveLevel, kanjiIn, LEVEL_RANK, parseAnnotated, plainOf } from "./annotate";
import { anchorOrder, compareOrder, containsIgnoringSpaces, resolveAnchor, type ResolvedAnchor } from "./anchors";
import { GENRES, isTable, type PackPassage, type PackQuestion, type ReadingLedger } from "./contract";
import { isSignedOff, passageHash } from "./hash";
import { grammarLevelOf, kanjiLevelOf, vocabLevel } from "./levels";
import {
  FORMAT_INFO,
  FORMAT_REQUIRES,
  formatsFor,
  INFO_TYPE,
  LEVEL_REQUIRES,
  MIN_MOCK_SETS,
  QUESTION_TYPE_INFO,
  QUESTION_TYPES,
  READING_FORMATS,
  READING_LEVELS,
  STANDARDS,
} from "./standards";
import { passageUnits, unitsHash, type TokensFile } from "./units";

export interface Issue {
  severity: "error" | "warning";
  code: string;
  slug?: string;
  level?: JlptLevel;
  message: string;
}

export interface ValidateOptions {
  tokens: TokensFile | null;
  ledger: ReadingLedger;
  /** Slugs of the retired Reading Room lessons — new slugs must not reuse them. */
  legacySlugs?: string[];
  /** Grammar slugs known outside the generated table (e.g. the N5 pack). */
  extraGrammar?: Record<string, JlptLevel>;
  release?: boolean;
  /** Levels the release gate covers (default: every level with passages). */
  releaseLevels?: JlptLevel[];
}

export const errorsOf = (issues: Issue[]) => issues.filter((i) => i.severity === "error");

const SLUG = /^n([1-5])-(short|mid|long|integrated|thematic|info)-(\d{2})-[a-z0-9]+(?:-[a-z0-9]+)*$/;
const KEY = /^q\d+$/;
const LATIN = /[A-Za-z]/;
const JAPANESE = /[ぁ-ゖァ-ヺー㐀-䶿一-鿿々々]/;
const UNDERLINE_LABELS = ["①", "②", "③", "④", "⑤", "⑥", "⑦", "⑧", "⑨"];
const SPOILER = /grammar|particle|conjugat|tense|te-form|て-form|polite form|plain form|〜|~/i;
const MIN_FEEDBACK = 12;
const MIN_EXPLANATION = 20;
const BALANCE_MAX = 0.35;
const BALANCE_MIN_QUESTIONS = 8;
const DENSITY_WARN = 0.25;
const NEAR_DUPLICATE = 0.5;

export function validateReading(passages: PackPassage[], opts: ValidateOptions): Issue[] {
  const issues: Issue[] = [];
  const add = (severity: Issue["severity"], code: string, message: string, p?: PackPassage, level?: JlptLevel) =>
    issues.push({ severity, code, message, ...(p ? { slug: p.slug, level: p.level } : level ? { level } : {}) });

  const seen = new Set<string>();
  const legacy = new Set(opts.legacySlugs ?? []);
  for (const p of passages) {
    if (seen.has(p.slug)) add("error", "slug.duplicate", "slug used twice", p);
    seen.add(p.slug);
    if (legacy.has(p.slug)) add("error", "slug.legacy", "slug belongs to a retired Reading Room lesson (its link redirects)", p);
    checkPassage(p, opts, add);
  }

  for (const level of READING_LEVELS) {
    const list = passages.filter((p) => p.level === level);
    if (!list.length) continue;
    checkLevel(level, list, opts, add);
  }
  checkDuplicates(passages, add);
  return issues;
}

type Add = (severity: Issue["severity"], code: string, message: string, p?: PackPassage, level?: JlptLevel) => void;

// ── One passage ──────────────────────────────────────────────────────────────

function checkPassage(p: PackPassage, opts: ValidateOptions, add: Add) {
  const m = SLUG.exec(p.slug);
  if (!m) add("error", "slug.format", "slug must look like n3-mid-01-topic", p);
  else if (`N${m[1]}` !== p.level || m[2] !== p.format) add("error", "slug.format", `slug says ${m[2]}/N${m[1]}, passage is ${p.format}/${p.level}`, p);

  const std = STANDARDS[p.level]?.[p.format];
  if (!std) {
    add("error", "format.level", `${FORMAT_INFO[p.format]?.ja ?? p.format} is not part of ${p.level}`, p);
    return;
  }
  if (!p.title.trim() || !p.purpose.trim()) add("error", "meta.missing", "title and purpose are required", p);
  if (SPOILER.test(p.purpose)) add("warning", "purpose.spoiler", `purpose should be a reading goal, not a grammar inventory: "${p.purpose}"`, p);
  if (!GENRES.includes(p.genre)) add("error", "meta.genre", `unknown genre ${p.genre}`, p);
  if (p.source?.kind !== "ai-draft" || !p.source.author || !p.source.drafted) add("error", "meta.source", "provenance (source) is required", p);

  // Annotation everywhere Japanese appears.
  const annotated: [string, string][] = [["title", p.titleJa]];
  if (p.parts) annotated.push(["part A", p.parts.A], ["part B", p.parts.B]);
  p.segments.forEach((s, i) => {
    if (!isTable(s)) annotated.push([`segment ${i}`, s.jp]);
    else {
      if (s.caption) annotated.push([`segment ${i} caption`, s.caption.jp]);
      s.columns.forEach((c, j) => annotated.push([`segment ${i} column ${j}`, c.jp]));
      s.rows.forEach((r, ri) => r.forEach((c, j) => annotated.push([`segment ${i} cell ${ri},${j}`, c.jp])));
    }
  });
  p.questions.forEach((q, i) => {
    annotated.push([`question ${i + 1}`, q.prompt]);
    q.options.forEach((o, j) => annotated.push([`question ${i + 1} option ${j + 1}`, o.jp]));
  });
  p.glossary.forEach((g) => g.noteJa && annotated.push([`note for ${g.word}`, g.noteJa]));
  for (const [where, text] of annotated) {
    if (!text?.trim()) add("error", "text.empty", `${where} is empty`, p);
    for (const issue of checkAnnotation(text ?? "")) add("error", `text.${issue.code}`, `${where}: ${issue.message}`, p);
  }

  checkSegments(p, add);

  // Length.
  const body = bodyPlain(p);
  const chars = charCount(body);
  if (chars < std.band[0] || chars > std.band[1])
    add("error", "length.band", `${chars}字 — ${p.level} ${FORMAT_INFO[p.format].ja} must be ${std.band[0]}–${std.band[1]}字 (target ${targetText(std.target)})`, p);

  // Questions.
  const [qmin, qmax] = std.questions;
  if (p.questions.length < qmin || p.questions.length > qmax)
    add("error", "questions.count", `${p.questions.length} question(s) — ${FORMAT_INFO[p.format].ja} takes ${qmin === qmax ? qmin : `${qmin}–${qmax}`}`, p);
  const keys = new Set<string>();
  const labels = new Set<string>();
  const resolved = p.questions.map((q, i) => checkQuestion(p, q, i, keys, labels, add));

  // Format-specific question rules.
  for (const anyOf of FORMAT_REQUIRES[p.format] ?? [])
    if (!p.questions.some((q) => anyOf.includes(q.type)))
      add("error", "question.type", `${FORMAT_INFO[p.format].ja} needs a ${anyOf.map((t) => QUESTION_TYPE_INFO[t].ja).join(" or ")} question`, p);
  if (p.format === "info") {
    for (const q of p.questions) if (q.type !== INFO_TYPE) add("error", "question.type", `${q.key}: 情報検索 questions are 条件検索`, p);
    if (LEVEL_RANK[p.level] >= LEVEL_RANK.N4)
      p.questions.forEach((q, i) => {
        if ((resolved[i]?.proofs.length ?? 0) < 2)
          add("error", "info.conditions", `${q.key}: from N4 up an information question must combine at least two conditions (two proof anchors)`, p);
      });
  } else if (p.questions.some((q) => q.type === "condition")) add("error", "question.type", "条件検索 belongs to 情報検索", p);
  if (p.format !== "integrated" && p.questions.some((q) => q.type === "compare")) add("error", "question.type", "比較（統合） belongs to 統合理解", p);

  if (p.format === "integrated") {
    for (const [i, q] of p.questions.entries()) {
      if (q.type !== "compare") continue;
      const parts = new Set((resolved[i]?.proofs ?? []).map((a) => p.segments[a.seg]?.part));
      if (!parts.has("A") || !parts.has("B")) add("error", "integrated.compare", `${q.key}: a 比較 question needs proof in both Ａ and Ｂ`, p);
    }
  }

  if (p.format === "thematic") {
    const claim = [...p.questions.entries()].reverse().find(([, q]) => q.type === "author" || q.type === "gist");
    const first = firstSentenceEnd(p);
    if (claim && first) {
      const proofs = resolved[claim[0]]?.proofs ?? [];
      if (proofs.some((a) => compareOrder(anchorOrder(a), first) < 0))
        add("error", "thematic.claim", `${claim[1].key}: the claim must be inferred from the argument, not proved by the first sentence`, p);
    }
  }

  // Question order follows the text (overall-gist questions at the end and
  // whole-material questions excepted). A 指示語/下線部 question sits where its
  // underline is — the word it refers back to may come earlier.
  let prev: [number, number] | null = null;
  p.questions.forEach((q, i) => {
    const last = i === p.questions.length - 1;
    if (q.type === "compare" || q.type === "condition" || (last && (q.type === "gist" || q.type === "author"))) return;
    const ul = q.underline ? resolveAnchor(p, q.underline) : null;
    const first = ul?.ok ? anchorOrder(ul.anchor) : resolved[i]?.proofs.map(anchorOrder).sort(compareOrder)[0];
    if (!first) return;
    if (prev && compareOrder(first, prev) < 0) add("error", "question.order", `${q.key} asks about an earlier part of the text than the question before it`, p);
    prev = first;
  });

  checkVocabulary(p, opts, add);
  checkKanjiDensity(p, add);

  // Grammar tags.
  for (const slug of p.grammar ?? []) {
    const lvl = grammarLevelOf(slug) ?? opts.extraGrammar?.[slug] ?? null;
    if (!lvl) add("error", "grammar.unknown", `unknown grammar slug ${slug}`, p);
    else if (LEVEL_RANK[lvl] > LEVEL_RANK[p.level]) add("warning", "grammar.level", `${slug} is ${lvl} grammar in a ${p.level} passage`, p);
  }

  // Release: a named human signed off on exactly this content.
  const inRelease = opts.release && (!opts.releaseLevels || opts.releaseLevels.includes(p.level));
  if (inRelease && !isSignedOff(p, opts.ledger)) {
    const entry = opts.ledger.passages[p.slug];
    if (entry && entry.contentHash !== passageHash(p)) add("error", "review.stale", "edited since sign-off — needs review again", p);
    else add("error", "review.pending", "awaiting editorial sign-off", p);
  }
}

const targetText = (t: readonly [number, number]) => (t[0] === t[1] ? `${t[0]}字` : `${t[0]}–${t[1]}字`);

/** Plain text of the passage body (text segments and every table cell). */
export function bodyPlain(p: PackPassage): string {
  return p.segments
    .map((s) =>
      isTable(s)
        ? [s.caption?.jp ?? "", ...s.columns.map((c) => c.jp), ...s.rows.flat().map((c) => c.jp)].map(plainOf).join("")
        : plainOf(s.jp),
    )
    .join("");
}

function checkSegments(p: PackPassage, add: Add) {
  if (!p.segments.length) return add("error", "segments.empty", "no text", p);
  const tables = p.segments.filter(isTable);
  if (p.format === "info" && !tables.length)
    add("error", "info.structure", "情報検索 material must be structured — include at least one table", p);
  if (p.format !== "info" && tables.length) add("error", "info.structure", "tables are only for 情報検索 material", p);

  for (const [i, s] of p.segments.entries()) {
    if (isTable(s)) {
      if (s.columns.length < 2) add("error", "table.schema", `segment ${i}: a table needs at least two columns`, p);
      if (!s.rows.length) add("error", "table.schema", `segment ${i}: a table needs rows`, p);
      s.rows.forEach((r, ri) => {
        if (r.length !== s.columns.length) add("error", "table.schema", `segment ${i} row ${ri}: ${r.length} cells for ${s.columns.length} columns`, p);
      });
      if (s.caption && !s.caption.en.trim()) add("error", "text.translation", `segment ${i}: caption needs a translation`, p);
      const cells = [...s.columns, ...s.rows.flat()];
      for (const c of cells)
        if (/[ぁ-ゖァ-ヺ一-鿿]/.test(plainOf(c.jp)) && !c.en?.trim())
          add("error", "text.translation", `segment ${i}: cell "${plainOf(c.jp)}" needs a translation`, p);
    } else if (!s.en.trim()) add("error", "text.translation", `segment ${i} needs a translation`, p);
  }

  // Two texts for 統合理解, none elsewhere.
  const parts = p.segments.map((s) => s.part);
  if (p.format === "integrated") {
    if (parts.some((x) => x !== "A" && x !== "B")) add("error", "integrated.parts", "every 統合理解 segment belongs to Ａ or Ｂ", p);
    const firstB = parts.indexOf("B");
    if (firstB < 1 || parts.slice(firstB).some((x) => x !== "B")) add("error", "integrated.parts", "Ａ comes first, then Ｂ", p);
    const a = charCount(p.segments.filter((s) => s.part === "A").map((s) => (isTable(s) ? "" : plainOf(s.jp))).join(""));
    const b = charCount(p.segments.filter((s) => s.part === "B").map((s) => (isTable(s) ? "" : plainOf(s.jp))).join(""));
    if (Math.min(a, b) < 0.3 * (a + b)) add("error", "integrated.parts", `the two texts must be of comparable length (Ａ ${a}字, Ｂ ${b}字)`, p);
  } else if (parts.some((x) => x)) add("error", "integrated.parts", "only 統合理解 has parts Ａ/Ｂ", p);

  // Spacing between phrases: N5/N4 booklets use it, N3 and up do not.
  const beginner = p.level === "N5" || p.level === "N4";
  for (const [i, s] of p.segments.entries()) {
    if (isTable(s) || s.kind === "heading") continue;
    const plain = plainOf(s.jp);
    if (beginner && charCount(plain) >= 15 && !plain.includes("　"))
      add("warning", "text.spacing", `segment ${i}: ${p.level} text is written with spaces between phrases (分かち書き)`, p);
    // Running text only: a letterhead or signature line (経理部　山本) keeps its space.
    if (!beginner && plain.includes("。") && /\S　\S/.test(plain))
      add("warning", "text.spacing", `segment ${i}: N3 and above are written without spaces between phrases`, p);
  }
}

interface ResolvedQuestion {
  proofs: ResolvedAnchor[];
}

function checkQuestion(p: PackPassage, q: PackQuestion, i: number, keys: Set<string>, labels: Set<string>, add: Add): ResolvedQuestion {
  const where = q.key || `question ${i + 1}`;
  if (!KEY.test(q.key)) add("error", "question.key", `${where}: key must look like q1`, p);
  if (keys.has(q.key)) add("error", "question.key", `${where}: duplicate key`, p);
  keys.add(q.key);
  if (!QUESTION_TYPES.includes(q.type)) add("error", "question.type", `${where}: unknown type ${q.type}`, p);

  // Japanese only (spec gate: no English in questions).
  const texts = [q.prompt, ...q.options.map((o) => o.jp)].map(plainOf);
  for (const t of texts) {
    if (LATIN.test(t)) add("error", "question.japanese", `${where}: English letters in "${t}"`, p);
  }
  if (!JAPANESE.test(plainOf(q.prompt))) add("error", "question.japanese", `${where}: the question must be Japanese`, p);

  // Exactly four options, exactly one correct, all different.
  if (q.options.length !== 4) add("error", "question.options", `${where}: ${q.options.length} options (exactly 4)`, p);
  const correct = q.options.filter((o) => o.correct).length;
  if (correct !== 1) add("error", "question.options", `${where}: ${correct} correct options (exactly 1)`, p);
  const optionTexts = q.options.map((o) => plainOf(o.jp).trim());
  if (new Set(optionTexts).size !== optionTexts.length) add("error", "question.options", `${where}: duplicate options`, p);

  // Feedback on every option, an explanation for the item.
  q.options.forEach((o, j) => {
    if ((o.feedback ?? "").trim().length < MIN_FEEDBACK) add("error", "question.feedback", `${where} option ${j + 1}: feedback missing or too short`, p);
  });
  if ((q.explanation ?? "").trim().length < MIN_EXPLANATION) add("error", "question.feedback", `${where}: explanation missing or too short`, p);

  // The correct option paraphrases the text; a long verbatim copy makes it a matching exercise.
  const right = q.options.find((o) => o.correct);
  if (right) {
    const t = plainOf(right.jp).replace(/。$/, "");
    if (charCount(t) >= 12 && containsIgnoringSpaces(bodyPlain(p), t))
      add("warning", "question.verbatim", `${where}: the correct option is copied verbatim from the text`, p);
  }

  // Proof spans.
  const proofs: ResolvedAnchor[] = [];
  if (!q.proof?.length) add("error", "anchor.missing", `${where}: name the span that proves the answer`, p);
  for (const a of q.proof ?? []) {
    const r = resolveAnchor(p, a);
    if (!r.ok) add("error", "anchor.resolve", `${where} proof: ${r.reason}`, p);
    else proofs.push(r.anchor);
  }

  // Underlines: 指示語 and 下線部 questions only.
  const needsUnderline = q.type === "reference" || q.type === "underline";
  if (needsUnderline && !q.underline) add("error", "anchor.underline", `${where}: ${QUESTION_TYPE_INFO[q.type].ja} needs the underlined span`, p);
  if (!needsUnderline && q.underline) add("error", "anchor.underline", `${where}: only 指示語/下線部 questions underline the text`, p);
  if (q.underline) {
    if (q.underline.cell) add("error", "anchor.underline", `${where}: underline a quote, not a table cell`, p);
    const r = resolveAnchor(p, q.underline);
    if (!r.ok) add("error", "anchor.resolve", `${where} underline: ${r.reason}`, p);
    if (!UNDERLINE_LABELS.includes(q.underline.label)) add("error", "anchor.label", `${where}: label must be one of ${UNDERLINE_LABELS.join("")}`, p);
    if (labels.has(q.underline.label)) add("error", "anchor.label", `${where}: label ${q.underline.label} used twice`, p);
    labels.add(q.underline.label);
    if (!containsIgnoringSpaces(plainOf(q.prompt), `${q.underline.label}${q.underline.quote ?? ""}`))
      add("error", "anchor.label", `${where}: the prompt must quote 「${q.underline.label}${q.underline.quote ?? ""}」`, p);
  }
  return { proofs };
}

/** [segment, offset] just past the passage's first sentence (first text paragraph). */
function firstSentenceEnd(p: PackPassage): [number, number] | null {
  const i = p.segments.findIndex((s) => !isTable(s) && s.kind === "paragraph");
  if (i < 0) return null;
  const s = p.segments[i]!;
  const plain = isTable(s) ? "" : plainOf(s.jp);
  const end = plain.indexOf("。");
  return [i, end < 0 ? plain.length : end + 1];
}

function checkVocabulary(p: PackPassage, opts: ValidateOptions, add: Add) {
  const units = passageUnits(p);
  const tokens = opts.tokens?.passages[p.slug];
  for (const i of vocabularyIssues({ level: p.level, units, glossary: p.glossary, tokens, regenerate: "npm run reading:tokens" })) {
    // Reading's own wording for the one message that names the passage.
    const message = i.code === "glossary.unused" ? i.message.replace("does not appear in the text", "does not appear in the passage or its questions") : i.message;
    add(i.severity, i.code, message, p);
  }
}

function checkKanjiDensity(p: PackPassage, add: Add) {
  let runs = 0;
  let above = 0;
  for (const s of p.segments) {
    const texts = isTable(s) ? [s.caption?.jp ?? "", ...s.columns.map((c) => c.jp), ...s.rows.flat().map((c) => c.jp)] : [s.jp];
    for (const text of texts)
      for (const r of parseAnnotated(text)) {
        if (r.reading === undefined) continue;
        runs++;
        if (kanjiIn(r.text).some((k) => isAboveLevel(k, p.level, kanjiLevelOf))) above++;
      }
  }
  if (runs >= 10 && above / runs > DENSITY_WARN)
    add("warning", "kanji.density", `${above} of ${runs} kanji words are above ${p.level} (they get furigana in Exam mode; consider kana or easier words)`, p);
}

// ── One level ────────────────────────────────────────────────────────────────

function checkLevel(level: JlptLevel, list: PackPassage[], opts: ValidateOptions, add: Add) {
  // Every required question type appears somewhere at this level.
  const used = new Set(list.flatMap((p) => p.questions.map((q) => q.type)));
  const missing = LEVEL_REQUIRES[level].filter((t) => !used.has(t));
  if (missing.length) add("error", "level.types", `${level} has no ${missing.map((t) => QUESTION_TYPE_INFO[t].ja).join("・")} questions yet`, undefined, level);

  // Correct-answer positions.
  const positions = [0, 0, 0, 0];
  let n = 0;
  for (const p of list)
    for (const q of p.questions) {
      const at = q.options.findIndex((o) => o.correct);
      if (at >= 0 && at < 4) {
        positions[at]!++;
        n++;
      }
    }
  if (n >= BALANCE_MIN_QUESTIONS) {
    positions.forEach((c, i) => {
      if (c / n > BALANCE_MAX)
        add("error", "level.balance", `${level}: option ${i + 1} is correct in ${c} of ${n} questions (${Math.round((100 * c) / n)}% > 35%)`, undefined, level);
    });
  }

  // Mock sections: each numbered set has exactly the official mix.
  const sets = new Map<number, PackPassage[]>();
  for (const p of list) if (p.mock !== undefined) sets.set(p.mock, [...(sets.get(p.mock) ?? []), p]);
  let complete = 0;
  for (const [n, set] of [...sets].sort(([a], [b]) => a - b)) {
    let ok = true;
    for (const f of READING_FORMATS) {
      const s = STANDARDS[level][f];
      const have = set.filter((p) => p.format === f);
      const want = s?.mock.passages ?? 0;
      if (have.length !== want) {
        ok = false;
        add("error", "mock.composition", `${level} mock ${n}: ${have.length} ${FORMAT_INFO[f].ja} (needs ${want})`, undefined, level);
      }
      for (const p of have)
        if (s && p.questions.length !== s.mock.questionsEach) {
          ok = false;
          // A level-wide gate (like the counts above): reported for the level, so it never blocks importing a correct passage.
          add("error", "mock.composition", `${level} mock ${n}: ${p.slug} has ${p.questions.length} questions (a mock ${FORMAT_INFO[f].ja} has ${s.mock.questionsEach})`, undefined, level);
        }
    }
    if (ok) complete++;
  }
  const inRelease = opts.release && (!opts.releaseLevels || opts.releaseLevels.includes(level));
  if (complete < MIN_MOCK_SETS[level])
    add(inRelease ? "error" : "warning", "mock.sets", `${level}: ${complete} complete mock section(s); the release needs ${MIN_MOCK_SETS[level]}`, undefined, level);
  // Practice must cover each format without revealing held-out mock answers.
  for (const format of formatsFor(level)) {
    if (!list.some(p => p.format === format && p.mock === undefined))
      add(inRelease ? "error" : "warning", "practice.format",
        `${level} needs independent ${FORMAT_INFO[format].en} practice outside mock sets`, undefined, level);
  }
  // Formats that exist at the level but have no passages.
  for (const f of formatsFor(level))
    if (!list.some((p) => p.format === f)) add(inRelease ? "error" : "warning", "level.formats", `${level} has no ${FORMAT_INFO[f].ja} passages`, undefined, level);
}

// ── Across passages ──────────────────────────────────────────────────────────

function shingles(text: string): Set<string> {
  const t = text.replace(/[\s　、。「」『』（）()・！？!?]/g, "");
  const out = new Set<string>();
  for (let i = 0; i + 5 <= t.length; i++) out.add(t.slice(i, i + 5));
  return out;
}

function checkDuplicates(passages: PackPassage[], add: Add) {
  const sh = passages.map((p) => [p, shingles(bodyPlain(p))] as const);
  for (let i = 0; i < sh.length; i++)
    for (let j = i + 1; j < sh.length; j++) {
      const [a, sa] = sh[i]!;
      const [b, sb] = sh[j]!;
      if (!sa.size || !sb.size) continue;
      let inter = 0;
      for (const x of sa) if (sb.has(x)) inter++;
      const jaccard = inter / (sa.size + sb.size - inter);
      if (jaccard >= NEAR_DUPLICATE) add("error", "text.duplicate", `${Math.round(jaccard * 100)}% the same as ${b.slug}`, a);
    }
}

/** Complete mock sections per level (for status output and the release doc). */
export function completeMockSets(passages: PackPassage[], level: JlptLevel): number[] {
  const sets = new Map<number, PackPassage[]>();
  for (const p of passages) if (p.level === level && p.mock !== undefined) sets.set(p.mock, [...(sets.get(p.mock) ?? []), p]);
  return [...sets]
    .filter(([, set]) =>
      READING_FORMATS.every((f) => {
        const s = STANDARDS[level][f];
        const have = set.filter((p) => p.format === f);
        return have.length === (s?.mock.passages ?? 0) && have.every((p) => !s || p.questions.length === s.mock.questionsEach);
      }),
    )
    .map(([n]) => n)
    .sort((a, b) => a - b);
}
