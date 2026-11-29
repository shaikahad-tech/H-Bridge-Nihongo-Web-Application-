/**
 * Build the shadowing sets (dev-time) → src/lib/speaking/content/shadowing.generated.ts
 *
 *   npm run speaking:shadowing
 *
 * Shadowing reuses text the app already has, with an English line for every
 * Japanese one (docs/SPEAKING_CHECKLIST.md decision 6):
 *
 *   001–099  Listening scripts (data/raw/listening-import.json, built by
 *            scripts/build-listening.py), grouped by test format into sets of
 *            4–8 lines. They keep the Listening speaker label, so the MP3s
 *            from scripts/generate-listening-audio.py play.
 *   101–199  Quick-response exchanges: the cue and the first model answer of
 *            four items per set.
 *   201–299  What-do-you-say expressions: the first model answer of eight
 *            items per set.
 *   301–399  Role-plays: one path through the dialogue (each learner turn's
 *            first choice).
 *
 * Lines with Latin letters (A会場, SNS) are left out — speaking text is
 * Japanese only — and so are lines longer than the level's shadowing limit
 * (SHADOW_MAX in src/lib/speaking/validate.ts). Reading passages are not used: their paragraphs have no
 * line-by-line English.
 *
 * Glossary: words above the set's level are glossed automatically, from the
 * glossary of the speaking item a line came from, else from the JLPT word list
 * (data/raw/jlpt-vocab.json). That needs the word boundaries, so run
 *
 *   npm run speaking:shadowing && npm run speaking:tokens && npm run speaking:shadowing
 *
 * (the second run only adds glossaries; the text and its boundaries stay).
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { levelFit } from "../src/lib/language/vocab-check";
import { plainOf } from "../src/lib/reading/annotate";
import { unitsHash, type TokensFile } from "../src/lib/reading/units";
import type { Gloss, Line, RolePlayItem, ShadowingItem, SpeakingItem } from "../src/lib/speaking/contract";
import { N1_ITEMS } from "../src/lib/speaking/content/n1";
import { N2_ITEMS } from "../src/lib/speaking/content/n2";
import { N3_ITEMS } from "../src/lib/speaking/content/n3";
import { N4_ITEMS } from "../src/lib/speaking/content/n4";
import { N5_ITEMS } from "../src/lib/speaking/content/n5";
import { SPEAKING_LEVELS } from "../src/lib/speaking/standards";
import { itemUnits } from "../src/lib/speaking/units";
import { SHADOW_MAX } from "../src/lib/speaking/validate";
import type { JlptLevel } from "../src/lib/types";

const RAW = resolve(process.cwd(), "data/raw/listening-import.json");
const VOCAB = resolve(process.cwd(), "data/raw/jlpt-vocab.json");
const TOKENS = resolve(process.cwd(), "src/lib/speaking/content/tokens.generated.json");
const OUT = resolve(process.cwd(), "src/lib/speaking/content/shadowing.generated.ts");
const AUTHORED: SpeakingItem[] = [...N5_ITEMS, ...N4_ITEMS, ...N3_ITEMS, ...N2_ITEMS, ...N1_ITEMS];

interface ListeningLine {
  speaker: string;
  furigana: string;
  english: string;
}
interface ListeningExercise {
  slug: string;
  jlpt: JlptLevel;
  listeningType: string;
  script: ListeningLine[];
}

const TYPES: { ja: string; annotated: string; code: string; en: string }[] = [
  { ja: "課題理解", annotated: "課題理解[かだいりかい]", code: "task", en: "Task-based listening" },
  { ja: "ポイント理解", annotated: "ポイント理解[りかい]", code: "point", en: "Listening for the point" },
  { ja: "概要理解", annotated: "概要理解[がいようりかい]", code: "gist", en: "Listening for the gist" },
  { ja: "発話表現", annotated: "発話表現[はつわひょうげん]", code: "utterance", en: "What do you say?" },
  { ja: "即時応答", annotated: "即時応答[そくじおうとう]", code: "quick", en: "Quick response" },
  { ja: "統合理解", annotated: "統合理解[とうごうりかい]", code: "integrated", en: "Integrated listening" },
];

/** <ruby>牛乳<rt>ぎゅうにゅう</rt></ruby> → 牛乳[ぎゅうにゅう] (bases are kanji only; checked). */
function rubyToBrackets(html: string): string {
  return html.replace(/<ruby>(.*?)<rt>(.*?)<\/rt><\/ruby>/g, (_, base: string, rt: string) => {
    if (!/^[㐀-䶿一-鿿豈-﫿々〆ヶ]+$/.test(base)) throw new Error(`ruby base is not kanji only: ${base}`);
    return `${base}[${rt}]`;
  });
}

const SOURCE_LISTENING = {
  kind: "ai-draft" as const,
  author: "Claude (AI draft)",
  drafted: "2026-10-13",
  note: "Lines reused from this app's own Listening scripts (scripts/build-listening.py), original text written for the app; not adapted from any published test or textbook. Awaiting human editorial sign-off.",
};
const SOURCE_SPEAKING = {
  kind: "ai-draft" as const,
  author: "Claude (AI draft)",
  drafted: "2026-10-13",
  note: "Lines reused from this app's own Speaking items, original text written for the app; not adapted from any published test or textbook. Awaiting human editorial sign-off.",
};

const num = (n: number) => String(n).padStart(3, "0");
const key = (l: Line) => plainOf(l.jp).replace(/[\s　]/g, "");

function listeningSets(level: JlptLevel, exercises: ListeningExercise[]): ShadowingItem[] {
  const out: ShadowingItem[] = [];
  const used = new Set<string>();
  let n = 1;
  for (const type of TYPES) {
    const list = exercises.filter((e) => e.jlpt === level && e.listeningType === type.ja);
    let lines: Line[] = [];
    let refs: string[] = [];
    let part = 1;
    const close = (final: boolean) => {
      if (lines.length < 4) {
        if (!final || !lines.length) return;
        // A few lines left over at the end: add them to this format's previous set.
        const prev = out[out.length - 1];
        if (prev?.slug.includes(`-listening-${type.code}-`)) {
          prev.lines.push(...lines);
          prev.from.ref = `${prev.from.ref},${refs.join(",")}`;
        } else console.warn(`  ! ${level} ${type.ja}: only ${lines.length} line(s) — too few for a set, left out`);
        lines = [];
        refs = [];
        return;
      }
      out.push({
        slug: `n${level[1]}-sh-${num(n++)}-listening-${type.code}-${part}`,
        level,
        kind: "shadowing",
        title: `Shadowing: ${type.en} ${part}`,
        titleJa: `シャドーイング　${n - 1}`,
        purpose: `Speak along with the lines of ${level} ${type.en.toLowerCase()} scripts at natural speed.`,
        glossary: [],
        source: SOURCE_LISTENING,
        from: { kind: "listening", ref: refs.join(",") },
        lines,
      });
      part++;
      lines = [];
      refs = [];
    };
    for (const e of list) {
      for (const l of e.script) {
        const line: Line = { jp: rubyToBrackets(l.furigana), en: l.english, speaker: l.speaker, audioSpeaker: l.speaker };
        if (used.has(key(line)) || /[A-Za-z]/.test(plainOf(line.jp)) || plainOf(line.jp).replace(/[\s　]/g, "").length > SHADOW_MAX[level]) continue;
        used.add(key(line));
        lines.push(line);
      }
      refs.push(e.slug);
      if (lines.length >= 6) close(false);
    }
    close(true);
  }
  return out;
}

function chunks<T>(list: T[], size: number): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < list.length; i += size) out.push(list.slice(i, i + size));
  return out;
}
const numOf = (slug: string) => slug.split("-")[2]!;

function exchangeSets(level: JlptLevel): ShadowingItem[] {
  const items = AUTHORED.filter((i): i is Extract<SpeakingItem, { kind: "quick-response" }> => i.level === level && i.kind === "quick-response").sort((a, b) =>
    a.slug.localeCompare(b.slug),
  );
  return chunks(items, 4)
    .filter((c) => c.length * 2 >= 4)
    .map((c, k) => ({
      slug: `n${level[1]}-sh-${num(101 + k)}-exchanges-${numOf(c[0]!.slug)}-${numOf(c[c.length - 1]!.slug)}`,
      level,
      kind: "shadowing" as const,
      title: `Shadowing: quick exchanges ${numOf(c[0]!.slug)}–${numOf(c[c.length - 1]!.slug)}`,
      titleJa: `シャドーイング　${101 + k}`,
      purpose: "Say both sides of short exchanges along with the model, at natural speed.",
      glossary: [],
      source: SOURCE_SPEAKING,
      from: { kind: "speaking" as const, ref: c.map((i) => i.slug).join(",") },
      lines: c.flatMap((i) => [
        { jp: i.cue.jp, en: i.cue.en, speaker: i.cue.speaker ?? "A" },
        { jp: i.models[0]!.jp, en: i.models[0]!.en, speaker: "B" },
      ]),
    }));
}

function expressionSets(level: JlptLevel): ShadowingItem[] {
  const items = AUTHORED.filter((i): i is Extract<SpeakingItem, { kind: "verbal-expression" }> => i.level === level && i.kind === "verbal-expression").sort((a, b) =>
    a.slug.localeCompare(b.slug),
  );
  return chunks(items, 8)
    .filter((c) => c.length >= 4)
    .map((c, k) => ({
      slug: `n${level[1]}-sh-${num(201 + k)}-expressions-${numOf(c[0]!.slug)}-${numOf(c[c.length - 1]!.slug)}`,
      level,
      kind: "shadowing" as const,
      title: `Shadowing: set expressions ${numOf(c[0]!.slug)}–${numOf(c[c.length - 1]!.slug)}`,
      titleJa: `シャドーイング　${201 + k}`,
      purpose: "Say the expressions for everyday situations along with the model until they come out at once.",
      glossary: [],
      source: SOURCE_SPEAKING,
      from: { kind: "speaking" as const, ref: c.map((i) => i.slug).join(",") },
      lines: c.map((i) => ({ jp: i.models[0]!.jp, en: i.models[0]!.en })),
    }));
}

/** One path through a role-play: every learner turn takes its first intent. */
export function rolePlayPath(item: RolePlayItem): Line[] {
  const byKey = new Map(item.turns.map((t) => [t.key, t]));
  const partner = plainOf(item.partner);
  const lines: Line[] = [];
  let turn = item.turns[0];
  const seen = new Set<string>();
  while (turn && !seen.has(turn.key)) {
    seen.add(turn.key);
    if (turn.who === "partner") {
      lines.push({ jp: turn.line!.jp, en: turn.line!.en, speaker: partner });
      turn = turn.next ? byKey.get(turn.next) : undefined;
    } else {
      const it = turn.intents![0]!;
      lines.push({ jp: it.models[0]!.jp, en: it.models[0]!.en, speaker: "わたし" });
      turn = it.next ? byKey.get(it.next) : undefined;
    }
  }
  return lines;
}

function rolePlaySets(level: JlptLevel): ShadowingItem[] {
  const items = AUTHORED.filter((i): i is RolePlayItem => i.level === level && i.kind === "role-play").sort((a, b) => a.slug.localeCompare(b.slug));
  return items
    .map((rp, k) => ({ rp, k, lines: rolePlayPath(rp) }))
    .filter((x) => x.lines.length >= 4)
    .map(({ rp, k, lines }) => ({
      slug: `n${level[1]}-sh-${num(301 + k)}-roleplay-${rp.slug.split("-").slice(3).join("-")}`,
      level,
      kind: "shadowing" as const,
      title: `Shadowing: ${rp.title}`,
      titleJa: rp.titleJa,
      purpose: "Say a whole conversation along with the model, both parts.",
      glossary: [],
      source: SOURCE_SPEAKING,
      from: { kind: "speaking" as const, ref: rp.slug },
      lines,
    }));
}

interface VocabRow {
  word: string;
  reading: string;
  meaning: string;
  jlpt: JlptLevel;
}

/** Meanings fitted to how the lines use the word (the list's first sense can mislead). */
const MEANINGS: Record<string, string> = {
  ごめん: "sorry (casual)",
  そう: "so; that way",
  あ: "oh!",
  おかけ: "ご迷惑をおかけする: to cause (someone) trouble (humble)",
  締め切り: "deadline",
  内容: "contents",
  ねだる: "to pester (someone) for",
  しまう: "to put away; 〜てしまう: to end up doing",
  対応: "dealing with; response",
  届け: "notice; form (to hand in)",
  むり: "impossible; too much",
  ためる: "to save up; to let pile up",
};
/** At most three senses of a word-list meaning. */
const brief = (meaning: string) => meaning.split(/[;,]\s*/).slice(0, 3).join(", ");

/** Gloss the above-level words of a set (needs current word boundaries). */
function glossSet(set: ShadowingItem, tokens: TokensFile, vocab: VocabRow[]): "glossed" | "stale" {
  const t = tokens.passages[set.slug];
  const units = itemUnits(set);
  if (!t || t.hash !== unitsHash(units)) return "stale";
  const own = new Map<string, Gloss>();
  for (const i of AUTHORED) for (const g of i.glossary) own.set(g.word, g);
  const { above } = levelFit(set.level, units, [], t);
  const glossary: Gloss[] = [];
  for (const [base, { reading, level }] of above) {
    const g = own.get(base);
    const row =
      vocab.find((v) => v.word === base && v.reading === reading) ??
      vocab.find((v) => v.word === base) ??
      vocab.find((v) => v.reading === base && v.jlpt === level) ??
      vocab.find((v) => v.reading === reading && v.jlpt === level);
    if (g) glossary.push(g);
    else if (MEANINGS[base]) glossary.push({ word: base, reading, meaning: MEANINGS[base]! });
    else if (row) glossary.push({ word: base, reading, meaning: brief(row.meaning) });
    else console.warn(`  ! ${set.slug}: no meaning for ${base} (${reading}) — gloss it by hand`);
  }
  set.glossary = glossary;
  return "glossed";
}

function main() {
  if (!existsSync(RAW) || !existsSync(VOCAB)) {
    console.error("✗ data/raw/listening-import.json or jlpt-vocab.json is missing — run `python scripts/build-listening.py` and the dataset fetch first.");
    process.exit(1);
  }
  const exercises = JSON.parse(readFileSync(RAW, "utf8")) as ListeningExercise[];
  const vocab = JSON.parse(readFileSync(VOCAB, "utf8")) as VocabRow[];
  const tokens = JSON.parse(readFileSync(TOKENS, "utf8")) as TokensFile;
  const all: ShadowingItem[] = [];
  let stale = 0;
  for (const level of SPEAKING_LEVELS) {
    const sets = [...listeningSets(level, exercises), ...exchangeSets(level), ...expressionSets(level), ...rolePlaySets(level)];
    for (const set of sets) if (glossSet(set, tokens, vocab) === "stale") stale++;
    const lines = new Set(sets.flatMap((s) => s.lines.map(key)));
    console.log(`${level}: ${sets.length} sets · ${lines.size} unique lines`);
    all.push(...sets);
  }
  if (stale) console.log(`! ${stale} set(s) without current word boundaries — run npm run speaking:tokens, then this again to gloss them`);
  const body = all.map((s) => `  ${JSON.stringify(s)},`).join("\n");
  writeFileSync(
    OUT,
    `// Generated by scripts/speaking-shadowing.ts — do not edit by hand.\nimport type { ShadowingItem } from "../contract";\n\nexport const SHADOWING_GENERATED: ShadowingItem[] = [\n${body}\n];\n`,
  );
  console.log(`→ ${OUT}`);
}

main();
