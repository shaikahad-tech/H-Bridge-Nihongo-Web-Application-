/**
 * Build the committed level tables the reading validator and importer use.
 *
 *   npm run reading:levels
 *
 * Reads the git-ignored source datasets in data/raw/ and writes small,
 * derived tables to src/lib/reading/levels/ so the validator, the content-lint
 * test and the importer run on any machine without data/raw:
 *
 *   kanji-levels.json    kanji → JLPT level: the STRICTER of two levels.
 *                          a. The existing audit's derived level
 *                             (scripts/kanji_level.py): the easiest level of
 *                             any JLPT vocabulary word or grammar title that
 *                             uses the kanji.
 *                          b. The kanji's own JLPT list level, carried in
 *                             data/raw/kanjidic2.json as `jlpt` 5…1 (= N5…N1;
 *                             the kanji-data lists, which follow the pre-2010
 *                             出題基準 split into five levels).
 *                        (a) alone is far too generous for the exam furigana
 *                        rule — it puts 440 kanji at N5 because N5 words
 *                        such as 牛乳 or 結婚 are listed in kanji, while the
 *                        test itself expects about 80–100 N5 kanji. (b) alone
 *                        has gaps (分, 無, 誰 unlisted) and a few slips
 *                        (暑 listed N1). Taking the stricter level means any
 *                        error shows a reading the learner did not need,
 *                        never hides one they did. An unlisted kanji uses (a)
 *                        only if it is taught in elementary school (KANJIDIC2
 *                        grade 1–6, e.g. 分 身 的); other unlisted kanji
 *                        (誰 飴 貼 …, which the test writes in kana or with
 *                        a reading) are treated as N1. Kanji in neither table
 *                        are absent and always get furigana.
 *   vocab-levels.json    [word, reading, level] from the JLPT vocabulary list
 *                        (Jonathan Waller's lists via jlpt-vocab-api, CC BY).
 *   grammar-slugs.json   grammar slug → level, so passage grammar tags can be
 *                        checked without a database.
 *
 * Re-run after refreshing data/raw; commit the three files.
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

type Level = "N5" | "N4" | "N3" | "N2" | "N1";
const ORDER: Level[] = ["N5", "N4", "N3", "N2", "N1"];
const rank = (l: Level) => ORDER.indexOf(l);
const KANJI = /[㐀-䶿一-鿿豈-﫿]/g;

const RAW = resolve(process.cwd(), "data/raw");
const OUT = resolve(process.cwd(), "src/lib/reading/levels");

function load<T>(name: string): T {
  const p = resolve(RAW, name);
  if (!existsSync(p)) {
    console.error(`✗ data/raw/${name} is missing — run the dataset fetch scripts first (see data/raw/.gitkeep).`);
    process.exit(1);
  }
  return JSON.parse(readFileSync(p, "utf8")) as T;
}

interface VocabRow {
  word: string;
  reading: string;
  jlpt: Level;
}
interface GrammarRow {
  slug: string;
  title?: string;
  structure?: string;
  jlpt: Level;
}
interface KanjidicRow {
  literal: string;
  jlpt?: number | null;
  grade?: number | null;
}

const vocab = load<VocabRow[]>("jlpt-vocab.json");
const grammarFiles = ["grammar-import-n5n4.json", "grammar-import-n3.json", "grammar-import-n2.json", "grammar-import-n1.json"];
const grammar = grammarFiles.flatMap((f) => load<GrammarRow[]>(f));
const kanjidic = load<KanjidicRow[]>("kanjidic2.json");

// ── Kanji levels ─────────────────────────────────────────────────────────────
// (a) derived: easiest level of any vocabulary word / grammar title using it.
const derived = new Map<string, Level>();
const consider = (k: string, l: Level) => {
  const cur = derived.get(k);
  if (!cur || rank(l) < rank(cur)) derived.set(k, l);
};
for (const v of vocab) for (const k of v.word.match(KANJI) ?? []) consider(k, v.jlpt);
for (const g of grammar)
  for (const field of [g.title, g.structure]) for (const k of field?.match(KANJI) ?? []) consider(k, g.jlpt);
// (b) the kanji list level (kanjidic2.json `jlpt`: 5 = N5 … 1 = N1).
const LIST: Record<number, Level> = { 5: "N5", 4: "N4", 3: "N3", 2: "N2", 1: "N1" };
const listed = new Map<string, Level>();
const elementary = new Set<string>();
for (const e of kanjidic) {
  const l = e.jlpt ? LIST[e.jlpt] : undefined;
  if (l) listed.set(e.literal, l);
  if (e.grade && e.grade >= 1 && e.grade <= 6) elementary.add(e.literal);
}
const kanjiLevel = new Map<string, Level>();
for (const k of new Set([...derived.keys(), ...listed.keys()])) {
  const a = derived.get(k);
  const b = listed.get(k);
  if (a && b) kanjiLevel.set(k, rank(a) > rank(b) ? a : b);
  else if (b) kanjiLevel.set(k, b);
  else kanjiLevel.set(k, elementary.has(k) ? a! : "N1");
}
const kanjiByLevel = Object.fromEntries(
  ORDER.map((l) => [
    l,
    [...kanjiLevel.entries()]
      .filter(([, x]) => x === l)
      .map(([k]) => k)
      .sort()
      .join(""),
  ]),
);

// ── Vocabulary levels ───────────────────────────────────────────────────────
/**
 * Corrections to the downloaded list. The local copy (6,215 words; the full
 * lists have 8,385) keeps only an N1 duplicate of a few basic words, which
 * would demand a gloss for いい in an N5 text, and drops a few others
 * entirely (父, 母 — N5 kanji read with their basic kun reading). 時 (とき)
 * survives only as N3, though 〜とき is N5 grammar in this app's own grammar
 * inventory (n5-とき). Each line is a word every N5 course teaches; nothing
 * else is overridden.
 */
const CORRECTIONS: [string, string, Level][] = [
  ["良い", "いい", "N5"],
  ["良い", "よい", "N5"],
  ["直ぐ", "すぐ", "N5"],
  ["そして", "そして", "N5"],
  ["私", "わたし", "N5"],
  ["日", "ひ", "N5"],
  ["父", "ちち", "N5"],
  ["母", "はは", "N5"],
  ["日本語", "にほんご", "N5"],
  ["日本人", "にほんじん", "N5"],
  ["時", "とき", "N5"],
  // Set phrases every N5 course teaches with the first greetings (and that
  // Speaking practises from day one); the local list rates them N3–N1.
  ["お願い", "おねがい", "N5"],
  ["すみません", "すみません", "N5"],
  ["ご馳走様", "ごちそうさま", "N5"],
  ["よろしく", "よろしく", "N5"],
  // Greetings and set phrases the local copy lacks entirely. Every N5 course
  // teaches them in its first lessons; 失礼 (失礼します) comes with N4 keigo.
  ["おはよう", "おはよう", "N5"],
  ["こんにちは", "こんにちは", "N5"],
  ["こんばんは", "こんばんは", "N5"],
  ["さようなら", "さようなら", "N5"],
  ["ありがとう", "ありがとう", "N5"],
  ["どういたしまして", "どういたしまして", "N5"],
  ["いただきます", "いただきます", "N5"],
  ["ごめんなさい", "ごめんなさい", "N5"],
  ["いってきます", "いってきます", "N5"],
  ["いってらっしゃい", "いってらっしゃい", "N5"],
  ["ただいま", "ただいま", "N5"],
  ["おかえりなさい", "おかえりなさい", "N5"],
  ["おやすみなさい", "おやすみなさい", "N5"],
  ["はじめまして", "はじめまして", "N5"],
  ["もしもし", "もしもし", "N5"],
  // Counted people every N5 course teaches with 〜人 (the local copy has them only at N1).
  ["一人", "ひとり", "N5"],
  ["二人", "ふたり", "N5"],
  ["失礼", "しつれい", "N4"],
];
const seen = new Set<string>();
const entries: [string, string, Level][] = [];
for (const v of vocab) {
  const key = `${v.word}|${v.reading}|${v.jlpt}`;
  if (seen.has(key) || !v.word) continue;
  seen.add(key);
  const fix = CORRECTIONS.find(([w, r]) => w === v.word && r === v.reading);
  entries.push([v.word, v.reading, fix ? fix[2] : v.jlpt]);
}
for (const [w, r, l] of CORRECTIONS) if (!entries.some(([ew, er]) => ew === w && er === r)) entries.push([w, r, l]);
entries.sort((a, b) => rank(a[2]) - rank(b[2]) || a[0].localeCompare(b[0]) || a[1].localeCompare(b[1]));

// ── Grammar slugs ───────────────────────────────────────────────────────────
const grammarSlugs = Object.fromEntries(
  [...new Map(grammar.map((g) => [g.slug, g.jlpt])).entries()].sort(([a], [b]) => a.localeCompare(b)),
);

const header = (source: string) => ({
  generatedBy: "scripts/reading-build-levels.ts",
  source,
});

writeFileSync(
  resolve(OUT, "kanji-levels.json"),
  `${JSON.stringify(
    { ...header("data/raw jlpt-vocab.json + grammar-import-*.json + kanjidic2.json (KANJIDIC2, EDRDG, CC BY-SA)"), levels: kanjiByLevel },
    null,
    1,
  )}\n`,
);
writeFileSync(
  resolve(OUT, "vocab-levels.json"),
  `{"generatedBy":"scripts/reading-build-levels.ts","source":"JLPT vocabulary lists by Jonathan Waller (tanos.co.uk, CC BY) via jlpt-vocab-api","entries":[\n${entries
    .map((e) => JSON.stringify(e))
    .join(",\n")}\n]}\n`,
);
writeFileSync(
  resolve(OUT, "grammar-slugs.json"),
  `${JSON.stringify({ ...header("data/raw grammar-import-*.json"), slugs: grammarSlugs }, null, 1)}\n`,
);

console.log(
  `kanji: ${ORDER.map((l) => `${l} ${kanjiByLevel[l]!.length}`).join(" · ")} · vocabulary entries: ${entries.length} · grammar slugs: ${Object.keys(grammarSlugs).length}`,
);
