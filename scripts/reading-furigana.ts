/**
 * Authoring aid: add bracket furigana to the Japanese text of a reading pack
 * file (dev-time only).
 *
 *   npm run reading:furigana -- src/lib/reading/content/n2/short.ts [--dry]
 *
 * Finds the Japanese strings of the pack — the first argument of para,
 * heading, item, cell, yes and no (Reading) and of l, m, ok and ng
 * (Speaking); the prompt of q; the note of gloss; and the titleJa, jp and
 * partner fields — and gives every kanji run without a reading the reading the
 * kuromoji analyzer (IPADIC) assigns, aligned to the kanji around the
 * okurigana (取り扱い → 取[と]り扱[あつか]い). Strings that already carry
 * readings, English strings, proof quotes and underline quotes are left
 * alone.
 *
 * The analyzer is often right and sometimes wrong (行った: いった or
 * おこなった; 方: かた or ほう; counters), so the script prints every reading
 * it added, word by word, for the author to check — and `npm run
 * reading:validate` still checks counters and weekdays. It never runs in the
 * app.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import kuromoji, { type IpadicFeatures, type Tokenizer } from "kuromoji";
import ts from "typescript";
import { hasKanji, toHiragana } from "../src/lib/reading/annotate";
import { counterReadings, WEEKDAY } from "../src/lib/reading/counters";

const KANJI_RUN = /[㐀-䶿一-鿿豈-﫿々〆ヶ]+/;
const KANJI_ONLY = /^[㐀-䶿一-鿿豈-﫿々〆ヶ]+$/;
const SPLIT = /[㐀-䶿一-鿿豈-﫿々〆ヶ]+|[^㐀-䶿一-鿿豈-﫿々〆ヶ]+/g;

function buildTokenizer(): Promise<Tokenizer<IpadicFeatures>> {
  return new Promise((ok, fail) =>
    kuromoji.builder({ dicPath: resolve(process.cwd(), "node_modules/kuromoji/dict") }).build((err, t) => (err ? fail(err) : ok(t))),
  );
}

const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Annotate one token: 取り扱い / とりあつかい → 取[と]り扱[あつか]い, or null when the reading can't be aligned. */
function annotateToken(surface: string, reading: string): string | null {
  const parts = surface.match(SPLIT) ?? [];
  const re = new RegExp(`^${parts.map((p) => (KANJI_RUN.test(p) ? "(.+?)" : escapeRe(toHiragana(p)))).join("")}$`);
  const m = reading.match(re);
  if (!m) return null;
  let g = 1;
  return parts.map((p) => (KANJI_RUN.test(p) ? `${p}[${m[g++]}]` : p)).join("");
}

export interface Added {
  word: string;
  reading: string;
}

/**
 * A counter after a written number (9月 がつ, 24日 か, 3か月 げつ) or a weekday
 * mark after a date (（火） か) — readings the analyzer often gets wrong, taken
 * from the same rules the validator checks. Undefined when no rule applies;
 * an error message when the kanji alone can't carry the reading (1日, 2人).
 */
function ruledReading(text: string, start: number, surface: string): string | { error: string } | undefined {
  const before = text.slice(0, start);
  if (WEEKDAY[surface] && /[（(]$/.test(before) && /^[）)]/.test(text.slice(start + surface.length))) return WEEKDAY[surface];
  const num = /([0-9０-９][0-9０-９,，]*)([かカヵヶ]?)$/.exec(before);
  if (!num) return undefined;
  const n = Number(num[1]!.replace(/[，,]/g, "").replace(/[０-９]/g, (d) => String.fromCharCode(d.charCodeAt(0) - 0xfee0)));
  const counter = num[2] && surface === "月" ? "か月" : surface;
  const rule = counterReadings(n, counter);
  if (!rule) return undefined;
  return Array.isArray(rule) ? rule[0]! : rule;
}

/** Annotate a plain Japanese string; returns the text and the readings added. */
export function annotate(tokenizer: Tokenizer<IpadicFeatures>, text: string): { text: string; added: Added[]; failed: string[] } {
  const added: Added[] = [];
  const failed: string[] = [];
  let out = "";
  for (const t of tokenizer.tokenize(text)) {
    const surface = t.surface_form;
    if (!hasKanji(surface)) {
      out += surface;
      continue;
    }
    const ruled = KANJI_ONLY.test(surface) ? ruledReading(text, t.word_position - 1, surface) : undefined;
    if (typeof ruled === "string") {
      out += `${surface}[${ruled}]`;
      added.push({ word: surface, reading: ruled });
      continue;
    }
    if (ruled) {
      out += surface;
      failed.push(`${surface} (${ruled.error})`);
      continue;
    }
    const reading = t.reading && t.reading !== "*" ? toHiragana(t.reading) : null;
    const done = reading ? annotateToken(surface, reading) : null;
    if (done) {
      out += done;
      added.push({ word: surface, reading: reading! });
    } else {
      out += surface;
      failed.push(surface);
    }
  }
  return { text: out, added, failed };
}

/** Which string literals of a pack file are Japanese text to annotate. */
function japaneseStrings(sf: ts.SourceFile): ts.StringLiteral[] {
  const out: ts.StringLiteral[] = [];
  // Reading helpers (para … no) and speaking helpers (l, m, ok, ng).
  const firstArg = new Set(["para", "heading", "item", "cell", "yes", "no", "l", "m", "ok", "ng"]);
  const visit = (node: ts.Node) => {
    if (ts.isCallExpression(node) && ts.isIdentifier(node.expression)) {
      const name = node.expression.text;
      const args = node.arguments;
      const pick = (i: number) => {
        const a = args[i];
        if (a && ts.isStringLiteral(a)) out.push(a);
      };
      if (firstArg.has(name)) pick(0);
      if (name === "q") pick(2);
      if (name === "gloss") pick(3);
    }
    if (ts.isPropertyAssignment(node) && ts.isIdentifier(node.name) && ts.isStringLiteral(node.initializer)) {
      // titleJa, and the labels of a 統合理解 passage's two texts (parts: { A, B }).
      const inParts =
        ["A", "B"].includes(node.name.text) &&
        ts.isObjectLiteralExpression(node.parent) &&
        ts.isPropertyAssignment(node.parent.parent) &&
        ts.isIdentifier(node.parent.parent.name) &&
        node.parent.parent.name.text === "parts";
      if (["titleJa", "jp", "partner"].includes(node.name.text) || inParts) out.push(node.initializer);
    }
    ts.forEachChild(node, visit);
  };
  visit(sf);
  return out;
}

async function main() {
  const args = process.argv.slice(2);
  const dry = args.includes("--dry");
  const files = args.filter((a) => !a.startsWith("--"));
  if (!files.length) {
    console.error("usage: npm run reading:furigana -- <pack file> [--dry]");
    process.exit(1);
  }
  const tokenizer = await buildTokenizer();
  for (const file of files) {
    const path = resolve(process.cwd(), file);
    const src = readFileSync(path, "utf8");
    const sf = ts.createSourceFile(path, src, ts.ScriptTarget.Latest, true);
    const edits: { start: number; end: number; text: string }[] = [];
    const seen = new Map<string, Set<string>>();
    const failed = new Set<string>();
    for (const lit of japaneseStrings(sf)) {
      const value = lit.text;
      // Only plain Japanese: skip strings that already have readings or contain English.
      if (!hasKanji(value) || value.includes("[") || /[A-Za-z]/.test(value)) continue;
      const r = annotate(tokenizer, value);
      for (const a of r.added) (seen.get(a.word) ?? seen.set(a.word, new Set()).get(a.word)!).add(a.reading);
      for (const f of r.failed) failed.add(f);
      edits.push({ start: lit.getStart(sf), end: lit.getEnd(), text: JSON.stringify(r.text) });
    }
    let next = src;
    for (const e of edits.sort((a, b) => b.start - a.start)) next = next.slice(0, e.start) + e.text + next.slice(e.end);
    if (!dry) writeFileSync(path, next);
    console.log(`${file}: ${edits.length} string(s) annotated${dry ? " (dry run)" : ""}`);
    const words = [...seen].sort(([a], [b]) => a.localeCompare(b, "ja"));
    console.log(words.map(([w, rs]) => `${w}=${[...rs].join("/")}`).join("  "));
    if (failed.size) console.log(`! no reading for: ${[...failed].join(" ")} — annotate these by hand`);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
