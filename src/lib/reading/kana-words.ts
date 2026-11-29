/**
 * Word finding for kana-heavy N5/N4 text (pure; unit-tested).
 *
 * N5/N4 texts are written mostly in kana with spaces between phrases
 * (分かち書き). A morphological analyzer trained on kanji-rich text breaks
 * kana spellings of kanji words into nonsense (れいぞうこ → れい・ぞう・こ),
 * which would put a wrong meaning under a learner's finger. So each phrase is
 * read the way a learner reads it: strip the particles and endings at the
 * end, undo the conjugation, and accept the word only if it is on the JLPT
 * list. A phrase that can't be resolved this way is left without a lookup —
 * never guessed.
 */
export type KanaPos = "n" | "v" | "a";

export interface KanaWord {
  /** Offsets of the word's surface in the phrase. */
  start: number;
  end: number;
  /** Dictionary form (kana). */
  base: string;
  pos: KanaPos;
}

/** Endings and particles removed from the end of a phrase, longest first. */
const TAILS = [
  "ではありません",
  "じゃありません",
  "でしょう",
  "でした",
  "だった",
  "です",
  "けれども",
  "けれど",
  "けど",
  "から",
  "まで",
  "より",
  "など",
  "だけ",
  "しか",
  "ので",
  "のに",
  "ように",
  "ような",
  "ようです",
  "ために",
  "ぐらい",
  "くらい",
  "ごろ",
  "ずつ",
  "な",
  "は",
  "が",
  "を",
  "に",
  "へ",
  "と",
  "も",
  "の",
  "や",
  "か",
  "ね",
  "よ",
  "で",
  "だ",
].sort((a, b) => b.length - a.length);

const I_TO_U: Record<string, string> = { い: "う", き: "く", ぎ: "ぐ", し: "す", ち: "つ", に: "ぬ", び: "ぶ", み: "む", り: "る" };
const A_TO_U: Record<string, string> = { か: "く", が: "ぐ", さ: "す", た: "つ", な: "ぬ", ば: "ぶ", ま: "む", ら: "る", わ: "う" };

/** One-kana stems are almost always these verbs: します, きます, います, みます… */
const SHORT_STEM: Record<string, string> = { し: "する", き: "くる", い: "いる", み: "みる", ね: "ねる", で: "でる", え: "える", に: "にる" };

const masuStem = (s: string): string[] => {
  if (SHORT_STEM[s]) return [SHORT_STEM[s]!];
  const out = [s + "る"];
  const last = s.slice(-1);
  if (I_TO_U[last]) out.push(s.slice(0, -1) + I_TO_U[last]);
  if (s.endsWith("し") && s.length > 1) out.push(s.slice(0, -1) + "する", s.slice(0, -1));
  return out;
};
const naiStem = (s: string): string[] => {
  const out = [s + "る"];
  const last = s.slice(-1);
  if (A_TO_U[last]) out.push(s.slice(0, -1) + A_TO_U[last]);
  if (s === "こ") out.push("くる");
  if (s === "し") out.push("する");
  if (s.endsWith("し") && s.length > 1) out.push(s.slice(0, -1) + "する", s.slice(0, -1));
  return out;
};

const E_TO_U: Record<string, string> = { え: "う", け: "く", げ: "ぐ", せ: "す", て: "つ", ね: "ぬ", べ: "ぶ", め: "む", れ: "る" };
const O_TO_U: Record<string, string> = { お: "う", こ: "く", ご: "ぐ", そ: "す", と: "つ", の: "ぬ", ぼ: "ぶ", も: "む", ろ: "る" };

type Rule = [suffix: string, pos: KanaPos, toBase: (stem: string) => string[]];

const godanTa = (s: string) => [s + "う", s + "つ", s + "る", ...(s === "い" ? ["いく"] : [])];
const ichidanTa = (s: string) => (SHORT_STEM[s] ? [SHORT_STEM[s]!] : [s + "る"]);

/** The て/た family — て, た, たら, たり — for each way the stem can end. */
const TE_TA: Rule[] = (
  [
    ["って", "った", godanTa],
    ["んで", "んだ", (s: string) => [s + "む", s + "ぶ", s + "ぬ"]],
    ["いて", "いた", (s: string) => [s + "く"]],
    ["いで", "いだ", (s: string) => [s + "ぐ"]],
    ["して", "した", (s: string) => [s + "す", s + "する", s]],
    ["て", "た", ichidanTa],
  ] as [string, string, (s: string) => string[]][]
).flatMap(([te, ta, toBase]): Rule[] => [
  [te, "v", toBase],
  [ta, "v", toBase],
  [`${ta}ら`, "v", toBase],
  [`${ta}り`, "v", toBase],
]);

const RULES: Rule[] = [
  ["ませんでした", "v", masuStem],
  ["ましょう", "v", masuStem],
  ["ません", "v", masuStem],
  ["ました", "v", masuStem],
  ["ます", "v", masuStem],
  ["たかった", "v", masuStem],
  ["たくない", "v", masuStem],
  ["たい", "v", masuStem],
  ["ながら", "v", masuStem],
  ["なかった", "v", naiStem],
  ["なければ", "v", naiStem],
  ["ないで", "v", naiStem],
  ["なくて", "v", naiStem],
  ["ない", "v", naiStem],
  ...TE_TA,
  // Conditional: よめば → よむ, たべれば → たべる, すれば → する.
  ["ば", "v", (s) => (E_TO_U[s.slice(-1)] ? [s.slice(0, -1) + E_TO_U[s.slice(-1)]] : [])],
  // Volitional: いこう → いく, たべよう → たべる.
  ["よう", "v", (s) => [s + "る"]],
  ["う", "v", (s) => (O_TO_U[s.slice(-1)] ? [s.slice(0, -1) + O_TO_U[s.slice(-1)]] : [])],
  ["かったです", "a", (s) => [s + "い"]],
  ["かった", "a", (s) => [s + "い"]],
  ["くなかった", "a", (s) => [s + "い"]],
  ["くない", "a", (s) => [s + "い"]],
  ["ければ", "a", (s) => [s + "い"]],
  ["くて", "a", (s) => [s + "い"]],
  ["く", "a", (s) => [s + "い"]],
];

/**
 * Verbs built on a verb: passive and potential (たのまれる → たのむ,
 * たべられる → たべる, よめる → よむ) and causative (かかせる → かく). Tried
 * only for a form that is not itself on the list.
 */
function derived(base: string): string[] {
  const out: string[] = [];
  if (/(られる|させる)$/.test(base)) out.push(base.slice(0, -3) + "る");
  const m = /(.)(れる|せる)$/.exec(base);
  if (m && A_TO_U[m[1]!]) out.push(base.slice(0, -3) + A_TO_U[m[1]!]);
  const pot = /([えけげせてねべめれ])る$/.exec(base);
  if (pot) out.push(base.slice(0, -2) + E_TO_U[pot[1]!]);
  return out;
}

/** Auxiliary verbs that follow a て-form phrase (ねて いました, あらって おいて ください). */
const AUX = new Set([
  "いる", "います", "いました", "いません", "いませんでした", "いて", "いた", "いない", "いなかった",
  "ある", "あります", "ありました", "あって",
  "おく", "おきます", "おきました", "おいて", "おいた", "おきましょう",
  "みる", "みます", "みました", "みて", "みた", "みたい", "みたいです", "みよう", "みましょう",
  "しまう", "しまいます", "しまいました", "しまった", "しまって",
  "くれる", "くれます", "くれました", "くれて", "くれませんか",
  "もらう", "もらいます", "もらいました", "もらって", "もらえませんか", "もらえますか",
  "いただく", "いただきます", "いただきました", "いただけませんか", "いただけますか",
  "あげる", "あげます", "あげました",
  "いく", "いきます", "いきました",
  "くる", "きます", "きました",
  "ほしい", "ほしいです",
]);
/**
 * Always grammar, never a word to look up — on its own or with particles
 * after it: ください, いけません (〜ては いけません), ない / なかった (there
 * isn't), ほう (〜の ほうが).
 */
const FUNCTION = new Set([
  "ください", "くださいね", "でしょう", "です", "ます", "でした",
  "いけません", "いけない", "ございます", "ございました",
  "ない", "なかった", "なくて", "なければ", "ないです", "なかったです",
  "じゃない", "ではない", "じゃありません", "ではありません",
  "ほう",
]);

/** Counters written after a number (2かい, 10こ, 6まい) — part of the number, not vocabulary. */
const COUNTERS = new Set([
  "こ", "まい", "ほん", "ぼん", "ぽん", "さつ", "にん", "じ", "ふん", "ぷん", "かい", "がい", "さい",
  "えん", "ばん", "ばんめ", "ど", "だい", "ひき", "びき", "ぴき", "はい", "ばい", "ぱい", "ねん", "がつ", "にち", "か", "しゅうかん", "じかん",
]);

/** Name suffixes: a phrase like ゆうこさんは is a person, not a word to look up. */
const NAME_SUFFIX = /(さん|くん|ちゃん|さま)$/;

/**
 * Find the content word in one kana phrase. `levelOf` gives a kana word's
 * easiest JLPT level as a number (0 = N5 … 4 = N1), or null if unlisted.
 * `prevEndsWithTe` marks a phrase after a て/で-form (いる/おく/みる… are then
 * auxiliaries). `beforeMotion` marks a phrase followed by a verb of going or
 * coming, where a verb stem + に is a purpose (あそびに 行きます). Returns
 * "function" for pure grammar (ください, a lone particle, 〜ては いけません)
 * and for names (ゆうこさん), null when no listed word fits.
 *
 * Every reading of the phrase is considered — the phrase itself, the phrase
 * with particles peeled off, and the dictionary forms its conjugation could
 * come from — and the one with the easiest level wins: beginner texts use
 * beginner words, so あした is 明日 (N5), not 明す + た, and したい is する + たい,
 * not 死体. A tie between different words at the easiest level (おきます:
 * 起きる or 置く) is left unresolved rather than guessed; a noun and its する
 * verb (そうじ / そうじする) are one word, and the noun is kept.
 *
 * `levelOf` must match a katakana string only against katakana spellings
 * (サラ is a name, not 皿 さら) — see kanaLevel in ./levels.
 */
export function kanaPhraseWord(
  phrase: string,
  levelOf: (kana: string) => number | null,
  prevEndsWithTe = false,
  /** Dictionary forms (kana) the morphological analyzer found in this phrase — used only to break a tie. */
  hints: string[] = [],
  beforeMotion = false,
): KanaWord | "function" | null {
  // Leading numbers and symbols are not part of the word (201きょうしつ, ①それ).
  const lead = /^[0-9０-９,，.①-⑳]*/.exec(phrase)?.[0].length ?? 0;
  const numbered = /[0-9０-９]/.test(phrase.slice(0, lead));
  const p = phrase.slice(lead);
  // Pure grammar: a number, a lone particle (」が), ください …
  if (!p || /^[0-9０-９]+$/.test(p) || TAILS.includes(p)) return "function";

  // Every way of peeling particles off the end: かいものに is かいもの + に, not
  // かいも + のに, so all splits are kept and the readings decide.
  const peeled = new Map<string, Set<string>>([[p, new Set()]]);
  const queue = [p];
  while (queue.length) {
    const cur = queue.shift()!;
    for (const t of TAILS) {
      if (cur.length <= t.length || !cur.endsWith(t)) continue;
      const s = cur.slice(0, -t.length);
      if (!peeled.has(s)) {
        peeled.set(s, new Set());
        queue.push(s);
      }
      peeled.get(s)!.add(t);
    }
  }
  const stages = [...peeled].map(([s, tails]) => ({ s, tails }));
  if (stages.some((st) => FUNCTION.has(st.s))) return "function";
  if (prevEndsWithTe && stages.some((st) => AUX.has(st.s))) return "function";
  if (numbered && stages.some((st) => COUNTERS.has(st.s))) return "function";
  interface Reading {
    base: string;
    cover: number;
    pos: KanaPos;
    level: number;
  }
  const readings: Reading[] = [];
  for (const { s, tails } of stages) {
    const lv = levelOf(s);
    if (lv !== null) readings.push({ base: s, cover: s.length, pos: "n", level: lv });
    for (const [suffix, pos, toBase] of RULES) {
      if (!s.endsWith(suffix) || s.length <= suffix.length) continue;
      const stem = s.slice(0, -suffix.length);
      for (const base of toBase(stem)) {
        if (!base) continue;
        const l = levelOf(base);
        if (l !== null) readings.push({ base, cover: s.length, pos: base === stem ? "n" : pos, level: l });
        else if (pos === "v")
          for (const d of derived(base)) {
            const ld = levelOf(d);
            if (ld !== null) readings.push({ base: d, cover: s.length, pos, level: ld });
          }
      }
    }
    // Purpose: a verb stem + に before 行く/来る (あそびに 行きます = go to play).
    if (tails.has("に") && beforeMotion)
      for (const base of masuStem(s)) {
        const l = levelOf(base);
        if (l !== null) readings.push({ base, cover: s.length, pos: "v", level: l });
      }
  }
  if (!readings.length) return stages.some((st) => NAME_SUFFIX.test(st.s)) ? "function" : null;
  const best = Math.min(...readings.map((r) => r.level));
  const top = readings.filter((r) => r.level === best);
  // Prefer the reading that covers more of the phrase (the word itself over a shorter stem).
  const widest = Math.max(...top.map((r) => r.cover));
  let chosen = top.filter((r) => r.cover === widest);
  const word = (b: string) => b.replace(/(.)する$/, "$1");
  if (new Set(chosen.map((r) => word(r.base))).size === 1) {
    // そうじ and そうじする are one word; keep the noun (the dictionary headword).
    chosen = [chosen.reduce((a, b) => (b.base.length < a.base.length ? b : a))];
  } else {
    // A tie (あって: あう or ある): take the analyzer's word if it is one of them, else give up.
    const hinted = chosen.filter((r) => hints.includes(r.base));
    if (new Set(hinted.map((r) => word(r.base))).size !== 1) return null;
    chosen = [hinted.reduce((a, b) => (b.base.length < a.base.length ? b : a))];
  }
  const w = chosen[0]!;
  return { start: lead, end: lead + w.cover, base: w.base, pos: w.pos };
}

/** Split a unit's plain text into phrases: [start, text] between spaces and punctuation. */
export function phrases(plain: string): [number, string][] {
  const out: [number, string][] = [];
  const re = /[^\s　、。，．！？!?「」『』（）()・〜…：:]+/g;
  for (const m of plain.matchAll(re)) out.push([m.index ?? 0, m[0]]);
  return out;
}

export const endsWithTe = (phrase: string) => /[てで]$/.test(phrase);
