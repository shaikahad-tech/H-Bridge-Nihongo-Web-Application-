/**
 * Authoring aid: gloss the above-level words of speaking items (dev-time).
 *
 *   npm run speaking:tokens && npm run speaking:gloss -- src/lib/speaking/content/n5/quick-1.ts
 *
 * For every item in the given pack files, finds the words above the item's
 * level that its glossary doesn't cover yet (from the committed word
 * boundaries — run speaking:tokens first) and adds a glossary entry: the
 * meaning from scripts/lib/gloss-meanings.ts, else the JLPT word list
 * (data/raw/jlpt-vocab.json, first three senses). Every added gloss is printed
 * for the author to review; words with no meaning are listed to gloss by hand.
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { levelFit } from "../src/lib/language/vocab-check";
import { unitsHash } from "../src/lib/reading/units";
import { SPEAKING_ITEMS, SPEAKING_TOKENS } from "../src/lib/speaking/content";
import { itemUnits } from "../src/lib/speaking/units";
import type { JlptLevel } from "../src/lib/types";
import { MEANINGS } from "./lib/gloss-meanings";

interface VocabRow {
  word: string;
  reading: string;
  meaning: string;
  jlpt: JlptLevel;
}
const VOCAB = resolve(process.cwd(), "data/raw/jlpt-vocab.json");
const vocab: VocabRow[] = existsSync(VOCAB) ? JSON.parse(readFileSync(VOCAB, "utf8")) : [];
const brief = (m: string) => m.replace(/\(\d+\)\s*/g, "").split(/[;,]\s*/).filter(Boolean).slice(0, 3).join(", ");

function meaningOf(base: string, reading: string, level: JlptLevel): string | null {
  if (MEANINGS[base]) return MEANINGS[base]!;
  const row =
    vocab.find((v) => v.word === base && v.reading === reading) ??
    vocab.find((v) => v.word === base) ??
    vocab.find((v) => v.reading === base && v.jlpt === level) ??
    vocab.find((v) => v.reading === reading && v.jlpt === level);
  return row ? brief(row.meaning) : null;
}

const q = (s: string) => JSON.stringify(s);

function main() {
  const files = process.argv.slice(2);
  if (!files.length) {
    console.error("usage: npm run speaking:gloss -- <pack file> …");
    process.exit(1);
  }
  for (const file of files) {
    const path = resolve(process.cwd(), file);
    let src = readFileSync(path, "utf8");
    const lines: string[] = [];
    const missing: string[] = [];
    for (const item of SPEAKING_ITEMS) {
      const at = src.indexOf(`slug: "${item.slug}"`);
      if (at < 0) continue;
      const t = SPEAKING_TOKENS.passages[item.slug];
      const units = itemUnits(item);
      if (!t || t.hash !== unitsHash(units)) {
        missing.push(`${item.slug} (word boundaries stale — run speaking:tokens)`);
        continue;
      }
      const { above } = levelFit(item.level, units, item.glossary, t);
      const entries: string[] = [];
      for (const [base, { reading, level }] of above) {
        const meaning = meaningOf(base, reading, level);
        if (!meaning) {
          missing.push(`${item.slug}: ${base} (${reading}, ${level})`);
          continue;
        }
        entries.push(`g(${q(base)}, ${q(reading)}, ${q(meaning)})`);
        lines.push(`  ${item.slug}: ${base}【${reading}】${meaning}`);
      }
      if (!entries.length) continue;
      const end = src.indexOf("\n  }),", at);
      const block = src.slice(at, end);
      const gi = block.indexOf("glossary: [");
      if (gi >= 0) {
        const j = at + gi + "glossary: [".length;
        const empty = src[j] === "]";
        src = `${src.slice(0, j)}${entries.join(", ")}${empty ? "" : ", "}${src.slice(j)}`;
      } else {
        const pm = /\n    purpose: .*\n/.exec(block);
        if (!pm) throw new Error(`${item.slug}: no purpose line`);
        const j = at + pm.index + pm[0].length;
        src = `${src.slice(0, j)}    glossary: [${entries.join(", ")}],\n${src.slice(j)}`;
      }
    }
    if (!/import \{[^}]*\bg\b[^}]*\} from "\.\.\/helpers";/.test(src))
      src = src.replace(/import \{ ([^}]*)\} from "\.\.\/helpers";/, (_, names: string) => {
        const set = new Set(names.split(",").map((s) => s.trim()).filter(Boolean));
        set.add("g");
        return `import { ${[...set].sort().join(", ")} } from "../helpers";`;
      });
    writeFileSync(path, src);
    console.log(`${file}: ${lines.length} gloss(es) added`);
    if (lines.length) console.log(lines.join("\n"));
    if (missing.length) console.log(`! gloss by hand:\n  ${missing.join("\n  ")}`);
  }
}

main();
