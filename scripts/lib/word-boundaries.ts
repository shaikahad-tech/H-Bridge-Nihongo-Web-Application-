/**
 * Word boundaries and reading checks for annotated Japanese text (dev-time).
 *
 * Shared by `npm run reading:tokens` and `npm run speaking:tokens`. Runs the
 * kuromoji morphological analyzer (IPADIC) over one text unit and returns:
 *
 *   • content words with their dictionary form and its reading — validators
 *     check them against the JLPT vocabulary list, importers link them to
 *     Vocabulary rows;
 *   • authored furigana readings the analyzer reads differently (warnings for
 *     the editor to confirm) and readings that break a fixed rule (errors).
 *
 * N5/N4 text is written with spaces between phrases; its kana phrases are
 * resolved by src/lib/reading/kana-words.ts instead of the analyzer.
 * The app never loads the analyzer; the scripts write committed files.
 */
import { resolve } from "node:path";
import kuromoji, { type IpadicFeatures, type Tokenizer } from "kuromoji";
import type { JlptLevel } from "../../src/lib/types";
import { hasKanji, LEVEL_RANK, parseAnnotated, toHiragana } from "../../src/lib/reading/annotate";
import { counterReadings, WEEKDAY } from "../../src/lib/reading/counters";
import { endsWithTe, kanaPhraseWord, phrases } from "../../src/lib/reading/kana-words";
import { isListedReading, isListedWord, kanaLevel, listedReadingOf } from "../../src/lib/reading/levels";
import type { ReadingMismatch, ReadingRuleError, TokenPos, TokenTuple } from "../../src/lib/reading/units";

export type { Tokenizer, IpadicFeatures };

const KANJI_SPLIT = /[㐀-䶿一-鿿豈-﫿々〆ヶ]+|[^㐀-䶿一-鿿豈-﫿々〆ヶ]+/g;

export function buildTokenizer(): Promise<Tokenizer<IpadicFeatures>> {
  return new Promise((ok, fail) =>
    kuromoji.builder({ dicPath: resolve(process.cwd(), "node_modules/kuromoji/dict") }).build((err, t) => (err ? fail(err) : ok(t))),
  );
}

function posOf(t: IpadicFeatures): TokenPos | null {
  switch (t.pos) {
    case "名詞":
      return ["一般", "サ変接続", "形容動詞語幹", "ナイ形容詞語幹", "副詞可能"].includes(t.pos_detail_1) ? "n" : null;
    case "動詞":
      return t.pos_detail_1 === "自立" ? "v" : null;
    case "形容詞":
      return t.pos_detail_1 === "自立" ? "a" : null;
    case "副詞":
      return "adv";
    case "連体詞":
      return "adn";
    case "接続詞":
      return "conj";
    case "感動詞":
      return "int";
    default:
      return null;
  }
}

const readingOf = (t: IpadicFeatures) => toHiragana(t.reading && t.reading !== "*" ? t.reading : t.surface_form);

/** Reading of the dictionary form, derived from the surface reading (借り/かり → 借りる/かりる). */
function baseReading(t: IpadicFeatures): string {
  const surface = t.surface_form;
  const base = t.basic_form && t.basic_form !== "*" ? t.basic_form : surface;
  if (base === "来る") return "くる";
  if (!hasKanji(base)) return toHiragana(base);
  const r = readingOf(t);
  if (base === surface) return r;
  let i = 0;
  while (i < surface.length && i < base.length && surface[i] === base[i]) i++;
  const surfTail = surface.slice(i);
  const baseTail = base.slice(i);
  if (hasKanji(surfTail) || hasKanji(baseTail)) return r;
  const tail = toHiragana(surfTail);
  const stem = r.endsWith(tail) ? r.slice(0, r.length - tail.length) : r;
  return stem + toHiragana(baseTail);
}

interface Tok {
  start: number;
  end: number;
  raw: IpadicFeatures;
}

const VOICE: Record<string, string> = {
  か: "が", き: "ぎ", く: "ぐ", け: "げ", こ: "ご",
  さ: "ざ", し: "じ", す: "ず", せ: "ぜ", そ: "ぞ",
  た: "だ", ち: "ぢ", つ: "づ", て: "で", と: "ど",
  は: "ば", ひ: "び", ふ: "ぶ", へ: "べ", ほ: "ぼ",
};
/** First sound voiced, as in rendaku. */
const voiced = (r: string) => (VOICE[r[0] ?? ""] ? VOICE[r[0]!]! + r.slice(1) : r);

const H_TO_P: Record<string, string> = { は: "ぱ", ひ: "ぴ", ふ: "ぷ", へ: "ぺ", ほ: "ぽ" };
/** Sound changes at a compound boundary: いち＋しゅうかん → いっしゅうかん, いち＋ほん → いっぽん. */
function sokuonVariants(r: string): Set<string> {
  const out = new Set<string>([r]);
  for (let i = 0; i < r.length - 1; i++) {
    if (!"ちつくき".includes(r[i]!)) continue;
    const next = r[i + 1]!;
    if ("かきくけこさしすせそたちつてと".includes(next)) out.add(`${r.slice(0, i)}っ${r.slice(i + 1)}`);
    if (H_TO_P[next]) out.add(`${r.slice(0, i)}っ${H_TO_P[next]}${r.slice(i + 2)}`);
  }
  return out;
}


/**
 * Words IPADIC is known to misread, with the reading a dictionary gives.
 * Only unambiguous words belong here — a word whose reading depends on
 * context (入れる はいれる/いれる) is rewritten in the text instead.
 */
const KNOWN_READINGS: Record<string, string> = {
  洗濯物: "せんたくもの",
  // にほん and にっぽん are both standard; the texts use にほん.
  日本: "にほん",
  日本人: "にほんじん",
  日本語: "にほんご",
};

/**
 * Compounds IPADIC splits and then misreads: [compound, kanji run, reading of that run].
 * 包み紙 is つつみがみ, but the analyzer reads the 紙 on its own as し.
 */
const KNOWN_COMPOUNDS: [string, string, string][] = [
  ["包み紙", "紙", "がみ"],
  ["行ったり来たり", "行", "い"],
];

function knownInCompound(plain: string, start: number, end: number, mine: string): boolean {
  const run = plain.slice(start, end);
  return KNOWN_COMPOUNDS.some(([word, k, reading]) => {
    if (k !== run || reading !== mine) return false;
    const at = start - word.indexOf(k);
    return at >= 0 && plain.slice(at, at + word.length) === word;
  });
}

/**
 * The authored reading of an uninflected word, when the furigana covers every
 * kanji in it: 一人 written 一人[ひとり] is ひとり, whatever the analyzer
 * guessed (いちにん). Returns null for inflected words or partial coverage.
 */
function authoredReading(plain: string, runs: { start: number; end: number; reading: string }[], start: number, end: number): string | null {
  let out = "";
  for (let i = start; i < end; ) {
    const run = runs.find((r) => r.start === i);
    if (run) {
      if (run.end > end) return null;
      out += run.reading;
      i = run.end;
      continue;
    }
    const c = plain[i]!;
    if (hasKanji(c)) return null;
    out += toHiragana(c);
    i++;
  }
  return out;
}

const WEEKDAY_WORD: Record<string, string> = { 月: "げつようび", 火: "かようび", 水: "すいようび", 木: "もくようび", 金: "きんようび", 土: "どようび", 日: "にちようび" };

/** The next phrase is a verb of going or coming, so 〜に before it can be a purpose (あそびに 行きます). */
const MOTION = /^(行[きくけこっか]|い[きくけこっか]|来|き[まてた]|く[るれ]|こ[なよら]|帰|かえ[りるれらっ]|出か|でか)/;

/** Kanji counters: written after a number (7月, 3人, 2回) they belong to the number and are not words to look up. */
const COUNTER_KANJI = new Set([
  "月", "日", "時", "分", "秒", "円", "人", "年", "回", "階", "本", "枚", "歳", "才", "冊", "台", "匹", "杯", "度", "番", "個",
  "号", "名", "点", "倍", "週", "件", "通", "部", "着", "足", "軒", "泊", "割", "位", "曲", "品", "席", "列", "缶", "箱", "袋",
]);

/**
 * Words in kana-heavy N5/N4 text, phrase by phrase (see src/lib/reading/kana-words.ts):
 * kanji phrases keep the analyzer's words; kana phrases are resolved against the
 * JLPT list or left without a lookup (returned in `unresolved`).
 */
function spacedTextWords(toks: Tok[], plain: string, runs: { start: number; end: number; reading: string }[]): { words: TokenTuple[]; unresolved: string[] } {
  const words: TokenTuple[] = [];
  const unresolved: string[] = [];
  const all = contentWords(toks, plain, runs);
  let prev = "";
  const list = phrases(plain);
  for (const [n, [at, phrase]] of list.entries()) {
    const end = at + phrase.length;
    // 月よう日 → げつようび
    const wd = /([月火水木金土日])よう日/.exec(phrase);
    if (wd) {
      const s = at + (wd.index ?? 0);
      const base = WEEKDAY_WORD[wd[1]!]!;
      words.push([s, s + wd[0].length, base, base, "n"]);
      prev = phrase;
      continue;
    }
    if (hasKanji(phrase)) {
      words.push(...all.filter(([s, e]) => s >= at && e <= end));
      prev = phrase;
      continue;
    }
    const hints = toks.filter((t) => t.start >= at && t.end <= end).map((t) => baseReading(t.raw));
    const next = list[n + 1]?.[1] ?? "";
    const w = kanaPhraseWord(
      phrase,
      (k) => {
        const l = kanaLevel(k);
        return l ? LEVEL_RANK[l] : null;
      },
      endsWithTe(prev),
      hints,
      MOTION.test(next),
    );
    if (w && w !== "function") words.push([at + w.start, at + w.end, w.base, toHiragana(w.base), w.pos]);
    else if (!w) {
      // Katakana loanwords the analyzer knows (パソコン, カレー) are safe to keep.
      const known = toks.filter((t) => t.start >= at && t.end <= end && t.raw.word_type === "KNOWN" && /^[ァ-ヺー]+$/.test(t.raw.surface_form) && posOf(t.raw));
      if (known.length) for (const t of known) words.push([t.start, t.end, t.raw.surface_form, toHiragana(readingOf(t.raw)), "n"]);
      else unresolved.push(phrase);
    }
    prev = phrase;
  }
  return { words, unresolved };
}

/** [analyzer's verb, authored ruby on its kanji, real verb, its reading]. */
const HOMOGRAPHS: [string, string, string, string][] = [["行う", "い", "行く", "いく"]];

/** Content words, with listed compounds (お茶, 一緒) merged back together. */
function contentWords(toks: Tok[], plain: string, runs: { start: number; end: number; reading: string }[]): TokenTuple[] {
  const out: TokenTuple[] = [];
  for (let i = 0; i < toks.length; i++) {
    let merged = false;
    for (const len of [4, 3, 2]) {
      const span = toks.slice(i, i + len);
      if (span.length < len) continue;
      if (!span.every((t) => t.raw.pos === "名詞" || t.raw.pos === "接頭詞")) continue;
      if (span[span.length - 1]!.raw.pos !== "名詞") continue;
      const word = span.map((t) => t.raw.surface_form).join("");
      if (!isListedWord(word)) continue;
      // The authored furigana, else the listed reading, beats the parts' readings
      // (一人一人 = ひとりひとり, not いちにんいちにん).
      const s0 = span[0]!.start;
      const e0 = span[span.length - 1]!.end;
      const reading = authoredReading(plain, runs, s0, e0) ?? listedReadingOf(word) ?? span.map((t) => readingOf(t.raw)).join("");
      out.push([s0, e0, word, reading, "n"]);
      i += len - 1;
      merged = true;
      break;
    }
    if (merged) continue;
    const t = toks[i]!;
    const pos = posOf(t.raw);
    if (!pos) continue;
    const base = t.raw.basic_form && t.raw.basic_form !== "*" ? t.raw.basic_form : t.raw.surface_form;
    // Symbols the analyzer files as nouns (①, ：) are not words.
    if (!/[ぁ-ゖァ-ヺ㐀-鿿]/.test(base)) continue;
    const before = plain.slice(0, t.start);
    // A counter after a number (7月, 3か月) — its reading is checked by the counter rules instead.
    if (COUNTER_KANJI.has(t.raw.surface_form) && /[0-9０-９][かカヵヶ]?$/.test(before)) continue;
    // A weekday mark after a date — 9月11日（木） — is the weekday: look up 木曜日, not 木 (tree).
    if (WEEKDAY_WORD[t.raw.surface_form] && /[（(]$/.test(before) && /^[）)]/.test(plain.slice(t.end))) {
      out.push([t.start, t.end, `${t.raw.surface_form}曜日`, WEEKDAY_WORD[t.raw.surface_form]!, "n"]);
      continue;
    }
    const own = base === t.raw.surface_form ? authoredReading(plain, runs, t.start, t.end) : null;
    // The analyzer sometimes picks the wrong verb for a kanji with two verbs
    // (行った: 行う or 行く); the authored furigana decides.
    const ruby = runs.find((r) => r.start === t.start)?.reading;
    const fix = HOMOGRAPHS.find(([b, r]) => b === base && r === ruby);
    if (fix) {
      out.push([t.start, t.end, fix[2], fix[3], pos]);
      continue;
    }
    out.push([t.start, t.end, base, own ?? baseReading(t.raw), pos]);
  }
  return out;
}

/**
 * Compare authored readings with the analyzer's, cluster by cluster: a
 * cluster is a stretch of kanji where the authored runs and the analyzer's
 * kanji segments both tile the same span (so 日本[にほん]語[ご] is compared
 * with 日本語/にほんご as a whole).
 */
function readingMismatches(key: string, annotated: string, plain: string, toks: Tok[]): { warnings: ReadingMismatch[]; errors: ReadingRuleError[] } {
  const errors: ReadingRuleError[] = [];
  const ruled: { start: number; end: number }[] = [];
  const authored = parseAnnotated(annotated)
    .filter((r) => r.reading !== undefined)
    .map((r) => ({ start: r.start, end: r.end, reading: r.reading!, who: "a" as const }))
    .filter((r) => {
      const word = plain.slice(r.start, r.end);
      const before = plain.slice(0, r.start);
      // Weekday in brackets after a date: 9月11日（金）.
      if (WEEKDAY[word] && /[（(]$/.test(before) && /^[）)]/.test(plain.slice(r.end))) {
        if (r.reading !== WEEKDAY[word]) errors.push([key, r.start, r.end, r.reading, `the weekday （${word}） is read ${WEEKDAY[word]}`]);
        ruled.push(r);
        return false;
      }
      // N5/N4 spelling of weekdays: 月よう日 = げつようび (the 日 at the end is び).
      if (WEEKDAY[word] && plain.slice(r.end).startsWith("よう日")) {
        if (r.reading !== WEEKDAY[word]) errors.push([key, r.start, r.end, r.reading, `${word}よう日 is read ${WEEKDAY[word]}ようび`]);
        ruled.push(r);
        return false;
      }
      if (word === "日" && before.endsWith("よう") && /[月火水木金土日]$/.test(before.slice(0, -2))) {
        if (r.reading !== "び") errors.push([key, r.start, r.end, r.reading, "the 日 of 〜よう日 is read び"]);
        ruled.push(r);
        return false;
      }
      // 行く: いって・いきます (not 行う) — the analyzer often picks おこな.
      if (word === "行" && r.reading === "い" && /^(き|く|か|け|こ|っ)/.test(plain.slice(r.end))) {
        ruled.push(r);
        return false;
      }
      // A counter after a written number: 10月, 3時, 4,800円, 3か月.
      let num = /([0-9０-９][0-9０-９,，]*)$/.exec(before);
      let counter = word;
      if (!num && word === "月") {
        const m2 = /([0-9０-９][0-9０-９,，]*)[かカヵ]$/.exec(before);
        if (m2) {
          num = m2;
          counter = "か月";
        }
      }
      if (!num) return true;
      const n = Number(num[1]!.replace(/[，,]/g, "").replace(/[０-９]/g, (d) => String.fromCharCode(d.charCodeAt(0) - 0xfee0)));
      const rule = counterReadings(n, counter);
      if (!rule) return true;
      if (!Array.isArray(rule)) errors.push([key, r.start, r.end, r.reading, rule.error]);
      else if (!rule.includes(r.reading)) errors.push([key, r.start, r.end, r.reading, `after ${num[1]}, ${counter} is read ${rule.join(" or ")}`]);
      ruled.push(r);
      return false;
    });
  const analyzed: { start: number; end: number; reading: string; who: "t" }[] = [];
  for (const t of toks) {
    const s = t.raw.surface_form;
    if (!hasKanji(s) || !t.raw.reading || t.raw.reading === "*") continue;
    const parts = s.match(KANJI_SPLIT) ?? [];
    const re = new RegExp(
      `^${parts.map((p) => (hasKanji(p) ? "(.+?)" : toHiragana(p).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))).join("")}$`,
    );
    const m = readingOf(t.raw).match(re);
    if (!m) continue;
    let g = 1;
    let off = t.start;
    for (const p of parts) {
      if (hasKanji(p)) analyzed.push({ start: off, end: off + p.length, reading: m[g++]!, who: "t" });
      off += p.length;
    }
  }
  const overlapsRuled = (x: { start: number; end: number }) => ruled.some((r) => x.start < r.end && r.start < x.end);
  const all = [...authored, ...analyzed.filter((x) => !overlapsRuled(x))].sort((a, b) => a.start - b.start || a.end - b.end);
  const out: ReadingMismatch[] = [];
  let i = 0;
  while (i < all.length) {
    let end = all[i]!.end;
    const start = all[i]!.start;
    const cluster = [all[i]!];
    let j = i + 1;
    while (j < all.length && all[j]!.start < end) {
      end = Math.max(end, all[j]!.end);
      cluster.push(all[j]!);
      j++;
    }
    i = j;
    const a = cluster.filter((c) => c.who === "a");
    const t = cluster.filter((c) => c.who === "t");
    const tiles = (xs: { start: number; end: number }[]) => {
      let p = start;
      for (const x of xs) {
        if (x.start !== p) return false;
        p = x.end;
      }
      return p === end;
    };
    if (!a.length || !t.length || !tiles(a) || !tiles(t)) continue;
    const mine = a.map((x) => x.reading).join("");
    const theirs = t.map((x) => x.reading).join("");
    if (mine === theirs || sokuonVariants(theirs).has(mine)) continue;
    // Rendaku: the second part of a compound voices its first sound (ごみ袋 → ぶくろ).
    if (start > 0 && /[ぁ-ゖ㐀-鿿]/.test(plain[start - 1] ?? "") && mine === voiced(theirs)) continue;
    const word = plain.slice(start, end);
    if (KNOWN_READINGS[word] === mine || knownInCompound(plain, start, end, mine)) continue;
    const okurigana = plain.slice(end).match(/^[ぁ-ゖ]{1,3}/)?.[0] ?? "";
    const accepted =
      isListedReading(word, mine) ||
      [...okurigana].some((_, n) => isListedReading(word + okurigana.slice(0, n + 1), mine + okurigana.slice(0, n + 1)));
    if (!accepted) out.push([key, start, end, mine, theirs]);
  }
  return { warnings: out, errors };
}


export interface UnitAnalysis {
  words: TokenTuple[];
  unresolved: string[];
  readings: ReadingMismatch[];
  ruleErrors: ReadingRuleError[];
}

/** Analyse one text unit (`key` names it in messages; `annotated` uses bracket furigana). */
export function analyzeUnit(tokenizer: Tokenizer<IpadicFeatures>, level: JlptLevel, key: string, annotated: string): UnitAnalysis {
  const plain = parseAnnotated(annotated).map((r) => r.text).join("");
  const toks: Tok[] = tokenizer.tokenize(plain).map((raw) => {
    const start = raw.word_position - 1;
    return { start, end: start + raw.surface_form.length, raw };
  });
  const runs = parseAnnotated(annotated)
    .filter((r) => r.reading !== undefined)
    .map((r) => ({ start: r.start, end: r.end, reading: r.reading! }));
  const spaced = level === "N5" || level === "N4";
  const analysed = spaced ? spacedTextWords(toks, plain, runs) : { words: contentWords(toks, plain, runs), unresolved: [] };
  const { warnings, errors } = readingMismatches(key, annotated, plain, toks);
  return { words: analysed.words, unresolved: analysed.unresolved, readings: warnings, ruleErrors: errors };
}
