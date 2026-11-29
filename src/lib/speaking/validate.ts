/**
 * The Speaking content validator (pure). `npm run speaking:validate` prints
 * its report; the content-lint test fails on any error.
 *
 * Release mode (`--release`) adds the gates: volume per level and kind,
 * Can-do coverage by role-plays, and a named editor's sign-off on every item.
 */
import { vocabularyIssues } from "@/lib/language/vocab-check";
import { checkAnnotation, LEVEL_RANK, parseAnnotated, plainOf } from "@/lib/reading/annotate";
import { grammarLevelOf } from "@/lib/reading/levels";
import type { TokensFile } from "@/lib/reading/units";
import type { JlptLevel } from "@/lib/types";
import { conjugate, kanaOf } from "./conjugate";
import type { SpeakingItem, SpeakingLedger } from "./contract";
import { isSignedOff } from "./hash";
import { rolePlayIssues } from "./roleplay";
import {
  CAN_DO,
  EXAM_OPTIONS,
  KIND_INFO,
  LEVEL_KINDS,
  MAX_POSITION_SHARE,
  REGISTERS,
  releaseOf,
  SPEAKING_KINDS,
  SPEAKING_LEVELS,
  VOLUME,
  type SpeakingKind,
} from "./standards";
import { itemUnits } from "./units";

export interface Issue {
  severity: "error" | "warning";
  code: string;
  message: string;
  slug?: string;
  level?: JlptLevel;
}

export interface ValidateOptions {
  tokens?: TokensFile;
  ledger?: SpeakingLedger;
  /** Reading passages available to read-aloud and retell: slug → level. */
  readingLevels?: Record<string, JlptLevel>;
  /** Grammar slugs known outside the level table (the grammar packs). */
  extraGrammar?: Record<string, JlptLevel>;
  release?: boolean;
  /** Release slices whose kinds the volume gate covers (default: all). */
  slices?: (1 | 2 | 3)[];
}

export const KIND_CODE: Record<SpeakingKind, string> = {
  "quick-response": "qr",
  "verbal-expression": "ve",
  shadowing: "sh",
  pattern: "pd",
  "role-play": "rp",
  "read-aloud": "ra",
  retell: "rt",
  speech: "sp",
  pronunciation: "pr",
};

const SLUG = /^n([1-5])-(qr|ve|sh|pd|rp|ra|rt|sp|pr)-(\d{3})-[a-z0-9]+(?:-[a-z0-9]+)*$/;
const SPOILER = /grammar|particle|conjugat|te-form|て-form|polite form|plain form|〜|~/i;
const MIN_FEEDBACK = 12;
export const SHADOW_MAX: Record<JlptLevel, number> = { N5: 40, N4: 45, N3: 60, N2: 80, N1: 90 };

export function errorsOf(issues: Issue[]) {
  return issues.filter((i) => i.severity === "error");
}

/** The correct option's index, or -1. */
export const correctIndex = (choices: { correct?: true }[]) => choices.findIndex((c) => c.correct);

export function validateSpeaking(items: SpeakingItem[], opts: ValidateOptions = {}): Issue[] {
  const issues: Issue[] = [];
  const add = (severity: Issue["severity"], code: string, message: string, item?: SpeakingItem, level?: JlptLevel) =>
    issues.push({ severity, code, message, slug: item?.slug, level: item?.level ?? level });

  const slugs = new Set<string>();
  for (const item of items) {
    if (slugs.has(item.slug)) add("error", "slug.duplicate", "slug used twice", item);
    slugs.add(item.slug);
    checkItem(item, opts, add);
  }
  checkDuplicates(items, add);
  for (const level of SPEAKING_LEVELS) checkBalance(items, level, add);
  if (opts.release) checkRelease(items, opts, add);
  return issues;
}

type Add = (severity: Issue["severity"], code: string, message: string, item?: SpeakingItem, level?: JlptLevel) => void;

function checkItem(item: SpeakingItem, opts: ValidateOptions, add: Add) {
  const m = SLUG.exec(item.slug);
  if (!m) add("error", "slug.format", "slug must look like n5-qr-001-topic", item);
  else {
    if (`N${m[1]}` !== item.level) add("error", "slug.level", `slug level n${m[1]} ≠ ${item.level}`, item);
    if (m[2] !== KIND_CODE[item.kind]) add("error", "slug.kind", `slug code ${m[2]} ≠ ${KIND_CODE[item.kind]} (${item.kind})`, item);
  }
  if (!SPEAKING_KINDS.includes(item.kind)) return add("error", "kind.unknown", `unknown kind ${item.kind}`, item);
  if (!LEVEL_KINDS[item.level].includes(item.kind)) add("error", "kind.level", `${KIND_INFO[item.kind].en} is not practised at ${item.level}`, item);
  if (!item.title.trim() || !item.purpose.trim()) add("error", "item.fields", "title and purpose are required", item);
  if (SPOILER.test(item.purpose)) add("warning", "purpose.spoiler", `purpose should be a speaking goal, not a grammar inventory: "${item.purpose}"`, item);
  if (item.source?.kind !== "ai-draft" || !item.source.note) add("error", "item.source", "provenance (source) is required", item);
  for (const id of item.canDo ?? []) if (!CAN_DO.some((c) => c.id === id)) add("error", "cando.unknown", `Can-do statement ${id} does not exist`, item);

  // Every Japanese unit: readings on every kanji, no English, spacing by level.
  const units = itemUnits(item);
  const beginner = item.level === "N5" || item.level === "N4";
  for (const u of units) {
    for (const issue of checkAnnotation(u.annotated)) add("error", `text.${issue.code}`, `${u.key}: ${issue.message}`, item);
    if (/[A-Za-z]/.test(u.plain)) add("error", "text.english", `${u.key}: English letters in "${u.plain}"`, item);
    if (!u.plain.trim()) add("error", "text.empty", `${u.key}: empty`, item);
    // A beginner phrase run between spaces or punctuation stays short (分かち書き).
    if (beginner && u.body && u.plain.split(/[\s　、。！？「」]/).some((run) => run.length >= 12))
      add("warning", "text.spacing", `${u.key}: ${item.level} text is written with spaces between phrases`, item);
    if (!beginner && u.plain.includes("。") && /\S　\S/.test(u.plain)) add("warning", "text.spacing", `${u.key}: N3 and above are written without spaces`, item);
  }
  const needEn = (where: string, l: { en: string }) => {
    if (!l.en?.trim()) add("error", "text.gloss", `${where}: English gloss missing`, item);
  };

  switch (item.kind) {
    case "quick-response":
    case "verbal-expression": {
      const prompt = item.kind === "quick-response" ? item.cue : item.situation;
      needEn(item.kind === "quick-response" ? "cue" : "situation", prompt);
      if (item.kind === "verbal-expression" && !/(?:言[いう]|いいますか|いえますか|[聞き]きますか)/.test(plainOf(prompt.jp)))
        add("warning", "situation.question", "a 発話表現 situation usually ends by asking what to say (何と言いますか)", item);
      checkModels(item, item.models, add, needEn);
      if (item.choices.length !== EXAM_OPTIONS) add("error", "choices.count", `${item.choices.length} options — the test gives ${EXAM_OPTIONS}`, item);
      if (item.choices.filter((c) => c.correct).length !== 1) add("error", "choices.correct", "exactly one option must be correct", item);
      const texts = new Set<string>();
      item.choices.forEach((c, i) => {
        needEn(`choice ${i + 1}`, c);
        if ((c.feedback ?? "").trim().length < MIN_FEEDBACK) add("error", "choices.feedback", `option ${i + 1}: feedback missing or too short`, item);
        const p = plainOf(c.jp).replace(/[\s　]/g, "");
        if (texts.has(p)) add("error", "choices.duplicate", `option ${i + 1} repeats another option`, item);
        texts.add(p);
      });
      break;
    }
    case "shadowing":
      if (item.lines.length < 4) add("error", "lines.count", `${item.lines.length} lines — a shadowing set has at least 4`, item);
      item.lines.forEach((l, i) => {
        needEn(`line ${i + 1}`, l);
        const n = plainOf(l.jp).replace(/[\s　]/g, "").length;
        if (n > SHADOW_MAX[item.level]) add("warning", "lines.length", `line ${i + 1}: ${n}字 — long for shadowing at ${item.level} (≤ ${SHADOW_MAX[item.level]})`, item);
      });
      if (item.from.kind !== "speaking" && !item.from.ref) add("error", "lines.source", "reused lines must name their source", item);
      break;
    case "pattern":
      needEn("instruction", item.instruction);
      if (item.steps.length < 5 || item.steps.length > 8) add("error", "steps.count", `${item.steps.length} steps — a drill has 5–8`, item);
      item.steps.forEach((s, i) => {
        needEn(`step ${i + 1} cue`, s.cue);
        needEn(`step ${i + 1} answer`, s.answer);
        if (item.transform) {
          if (!s.base) return add("error", "steps.base", `step ${i + 1}: name the verb (base) so the change can be checked`, item);
          let forms: string[];
          try {
            forms = conjugate(s.base, item.transform);
          } catch (e) {
            return add("error", "steps.base", `step ${i + 1}: ${(e as Error).message}`, item);
          }
          const said = kanaOf(parseAnnotated(s.answer.jp));
          if (!forms.some((f) => said.includes(f)))
            add("error", "steps.form", `step ${i + 1}: the answer should contain ${forms.slice(0, 3).join(" / ")} (${item.transform} of ${s.base})`, item);
        }
      });
      break;
    case "role-play":
      needEn("scenario", item.scenario);
      if (!plainOf(item.partner).trim()) add("error", "roleplay.partner", "name who the learner talks to", item);
      if ((item.canDo ?? []).length < 1) add("error", "cando.missing", "a role-play practises at least one Can-do statement", item);
      for (const g of rolePlayIssues(item)) add("error", g.code, g.message, item);
      for (const t of item.turns) {
        if (t.line) needEn(`turn ${t.key}`, t.line);
        for (const it of t.intents ?? []) checkModels(item, it.models, add, needEn, `turn ${t.key}`);
      }
      break;
    case "read-aloud": {
      const lvl = opts.readingLevels?.[item.passage];
      if (!opts.readingLevels) break;
      if (!lvl) add("error", "source.missing", `no Reading passage "${item.passage}"`, item);
      else if (lvl !== item.level) add("error", "source.level", `Reading passage is ${lvl}, item is ${item.level}`, item);
      break;
    }
    case "retell":
      if ("reading" in item.from) {
        const lvl = opts.readingLevels?.[item.from.reading];
        if (opts.readingLevels && !lvl) add("error", "source.missing", `no Reading passage "${item.from.reading}"`, item);
        else if (lvl && lvl !== item.level) add("error", "source.level", `Reading passage is ${lvl}, item is ${item.level}`, item);
      } else if (item.from.text.length < 2) add("error", "source.text", "a retell source text has at least two lines", item);
      else item.from.text.forEach((l, i) => needEn(`source line ${i + 1}`, l));
      needEn("task", item.task);
      if (item.keywords.length < 3) add("error", "retell.keywords", "give at least three keywords", item);
      if (item.points.length < 3) add("error", "retell.points", "give at least three points to cover", item);
      [...item.keywords, ...item.points].forEach((l, i) => needEn(`keyword/point ${i + 1}`, l));
      checkModels(item, [item.model], add, needEn);
      break;
    case "speech":
      needEn("prompt", item.prompt);
      if (item.frame.length < 3) add("error", "speech.frame", "give the speech structure in at least three steps", item);
      if (item.connectors.length < 3) add("error", "speech.connectors", "give at least three connectors", item);
      if (item.keywords.length < 3) add("error", "speech.keywords", "give at least three keywords", item);
      [...item.frame, ...item.connectors, ...item.keywords].forEach((l, i) => needEn(`frame/connector/keyword ${i + 1}`, l));
      checkModels(item, [item.model], add, needEn);
      if (plainOf(item.model.jp).replace(/[\s　]/g, "").length < 180) add("warning", "speech.model", "the model speech is short for one minute", item);
      break;
    case "pronunciation":
      if (item.pairs.length < 4) add("error", "pairs.count", `${item.pairs.length} pairs — a task has at least 4`, item);
      if (!item.tip.trim()) add("error", "pairs.tip", "say what to listen for", item);
      item.pairs.forEach((p, i) => {
        for (const w of [p.a, p.b]) {
          needEn(`pair ${i + 1}`, w);
          if (!/^[ぁ-ゖァ-ヺー]+$/.test(w.reading)) add("error", "pairs.reading", `pair ${i + 1}: reading must be kana ("${w.reading}")`, item);
          if (item.focus === "pitch") {
            const morae = moraCount(w.reading);
            if (w.accent === undefined || w.accent < 0 || w.accent > morae)
              add("error", "pairs.accent", `pair ${i + 1}: ${w.reading} needs an accent between 0 and ${morae}`, item);
          }
        }
        if (plainOf(p.a.jp) === plainOf(p.b.jp) && p.a.accent === p.b.accent) add("error", "pairs.same", `pair ${i + 1}: the two words are the same`, item);
      });
      break;
  }

  // Grammar tags and level fit.
  for (const slug of item.grammar ?? []) {
    const lvl = grammarLevelOf(slug) ?? opts.extraGrammar?.[slug] ?? null;
    if (!lvl) add("error", "grammar.unknown", `unknown grammar slug ${slug}`, item);
    else if (LEVEL_RANK[lvl] > LEVEL_RANK[item.level]) add("warning", "grammar.level", `${slug} is ${lvl} grammar in a ${item.level} item`, item);
  }
  if (opts.tokens)
    for (const i of vocabularyIssues({
      level: item.level,
      units,
      glossary: item.glossary,
      tokens: opts.tokens.passages[item.slug],
      regenerate: "npm run speaking:tokens",
    }))
      add(i.severity, i.code, i.message, item);
}

function checkModels(item: SpeakingItem, models: { jp: string; en: string; register: string }[], add: Add, needEn: (w: string, l: { en: string }) => void, where = "") {
  if (!models.length) add("error", "models.missing", `${where ? `${where}: ` : ""}give at least one model answer`, item);
  models.forEach((m, i) => {
    needEn(`${where ? `${where} ` : ""}model ${i + 1}`, m);
    if (!REGISTERS.includes(m.register as never)) add("error", "models.register", `model ${i + 1}: unknown register ${m.register}`, item);
  });
}

/** Mora count of a kana reading (small ゃゅょぁぃぅぇぉ join the previous mora). */
export function moraCount(kana: string): number {
  return [...kana].filter((c) => !"ゃゅょぁぃぅぇぉャュョァィゥェォ".includes(c)).length;
}

function promptText(item: SpeakingItem): string | null {
  if (item.kind === "quick-response") return plainOf(item.cue.jp);
  if (item.kind === "verbal-expression") return plainOf(item.situation.jp);
  return null;
}

function checkDuplicates(items: SpeakingItem[], add: Add) {
  const seen = new Map<string, string>();
  for (const item of items) {
    const p = promptText(item);
    if (!p) continue;
    const key = `${item.level}|${item.kind}|${p.replace(/[\s　、。！？]/g, "")}`;
    const other = seen.get(key);
    if (other) add("error", "text.duplicate", `same prompt as ${other}`, item);
    else seen.set(key, item.slug);
  }
}

function checkBalance(items: SpeakingItem[], level: JlptLevel, add: Add) {
  for (const kind of ["quick-response", "verbal-expression"] as const) {
    const set = items.filter((i) => i.level === level && i.kind === kind) as Extract<SpeakingItem, { choices: unknown }>[];
    if (set.length < 6) continue;
    const counts = [0, 0, 0];
    for (const i of set) {
      const c = correctIndex(i.choices);
      if (c >= 0 && c < 3) counts[c]!++;
    }
    const worst = Math.max(...counts);
    if (worst / set.length > MAX_POSITION_SHARE)
      add("error", "level.balance", `${level} ${KIND_INFO[kind].en}: option ${counts.indexOf(worst) + 1} is correct in ${worst} of ${set.length} items (max ${Math.round(MAX_POSITION_SHARE * 100)}%)`, undefined, level);
  }
}

/** Learner-facing volume of one kind at one level, in the kind's own unit. */
export function volumeOf(items: SpeakingItem[], level: JlptLevel, kind: SpeakingKind): number {
  const set = items.filter((i) => i.level === level && i.kind === kind);
  if (kind === "pattern") return set.reduce((n, i) => n + (i.kind === "pattern" ? i.steps.length : 0), 0);
  if (kind === "shadowing") {
    const lines = new Set<string>();
    for (const i of set) if (i.kind === "shadowing") for (const l of i.lines) lines.add(plainOf(l.jp).replace(/[\s　]/g, ""));
    return lines.size;
  }
  return set.length;
}

function checkRelease(items: SpeakingItem[], opts: ValidateOptions, add: Add) {
  const slices = opts.slices ?? [1, 2, 3];
  for (const level of SPEAKING_LEVELS)
    for (const kind of LEVEL_KINDS[level]) {
      if (!slices.includes(releaseOf(level, kind))) continue;
      const want = VOLUME[level][kind] ?? 0;
      const have = volumeOf(items, level, kind);
      if (have < want) add("error", "volume", `${level} ${KIND_INFO[kind].en}: ${have} of ${want}`, undefined, level);
    }
  if (slices.includes(2))
    for (const c of CAN_DO) {
      const has = items.some((i) => i.kind === "role-play" && i.level === c.level && (i.canDo ?? []).includes(c.id));
      if (!has) add("error", "cando.coverage", `Can-do ${c.id} (${c.summary}) has no ${c.level} role-play`, undefined, c.level);
    }
  for (const item of items) {
    if (!slices.includes(releaseOf(item.level, item.kind))) continue;
    if (!opts.ledger || !isSignedOff(item, opts.ledger)) add("error", "review.pending", "awaiting editorial sign-off", item);
  }
}

