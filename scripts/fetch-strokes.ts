/**
 * Build stroke-order data for every kanji, from KanjiVG.
 *
 *   npx tsx scripts/fetch-strokes.ts          # study set (JLPT ∪ Jōyō = 2,383)
 *   npx tsx scripts/fetch-strokes.ts --all    # every kanji KanjiVG covers (6,744)
 *
 * Source: KanjiVG (https://kanjivg.tagaini.net) via the `@madcat/kanjivg` npm
 * package — the authoritative stroke-order dataset for Japanese, covering
 * 6,744 characters including kokuji. It ships in node_modules, so this runs
 * fully offline and deterministically; no network, no partial coverage.
 *
 * Each SVG holds one <path> per stroke, already in correct stroke order, drawn
 * in a 109×109 box. We extract the `d` attributes and store them as:
 *   { strokes: string[], viewBox: 109 }
 * The writing pad samples points along each path in the browser
 * (getPointAtLength) to animate playback and grade the learner's strokes, so no
 * separate median data is needed.
 *
 * Writes data/raw/stroke-data.json, then:  npm run import -- strokes
 */
import { writeFileSync, mkdirSync, existsSync, readFileSync, readdirSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { createRequire } from "node:module";

const OUT = resolve(process.cwd(), "data/raw");
mkdirSync(OUT, { recursive: true });
const STROKES_JSON = resolve(OUT, "stroke-data.json");
const KANJIDIC_JSON = resolve(OUT, "kanjidic2.json");

const requireJson = createRequire(import.meta.url);

interface StrokeEntry {
  strokes: string[];
  viewBox: number;
}

/** KanjiVG names files by zero-padded 5-digit lowercase codepoint. */
function codeOf(ch: string): string {
  return ch.codePointAt(0)!.toString(16).padStart(5, "0");
}

/** Locate the KanjiVG SVG directory inside node_modules. */
function kanjivgDir(): string {
  const pkg = requireJson.resolve("@madcat/kanjivg/package.json");
  return resolve(dirname(pkg), "dist/main");
}

/**
 * Pull the stroke paths out of a KanjiVG SVG, in document order — which is
 * stroke order. Variant paths (kvg:xxxxx-sN) are the strokes themselves;
 * grouping <g> elements carry no `d` and are skipped naturally.
 */
function parseSvg(svg: string): string[] {
  const out: string[] = [];
  const re = /<path[^>]*\sd="([^"]+)"/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(svg)) !== null) out.push(m[1]!);
  return out;
}

/** The study set: every JLPT kanji plus every Jōyō (grade 1–6, 8) kanji. */
function studySet(): string[] {
  const set = new Set<string>();
  try {
    for (const level of [5, 4, 3, 2, 1]) {
      for (const k of requireJson(`kanji-data/data/lists/jlpt-${level}.json`) as string[]) set.add(k);
    }
  } catch {
    console.warn("  ! kanji-data not installed — JLPT list skipped (run npm install)");
  }
  if (existsSync(KANJIDIC_JSON)) {
    const rows = JSON.parse(readFileSync(KANJIDIC_JSON, "utf8")) as { literal: string; grade?: number | null }[];
    const joyo = new Set([1, 2, 3, 4, 5, 6, 8]);
    for (const r of rows) if (r.grade && joyo.has(r.grade)) set.add(r.literal);
  } else {
    console.warn("  ! kanjidic2.json missing — Jōyō set skipped (run npm run fetch:datasets)");
  }
  return [...set];
}

function main() {
  let dir: string;
  try {
    dir = kanjivgDir();
    if (!existsSync(dir)) throw new Error(dir);
  } catch {
    console.error("✗ KanjiVG not found. Run `npm install` first (it installs @madcat/kanjivg).");
    process.exit(1);
  }

  const all = process.argv.includes("--all");
  let chars: string[];

  if (all) {
    // Everything KanjiVG covers, derived from the filenames themselves.
    chars = readdirSync(dir)
      .filter((f) => f.endsWith(".svg") && /^[0-9a-f]{5}\.svg$/.test(f))
      .map((f) => String.fromCodePoint(parseInt(f.slice(0, 5), 16)));
  } else {
    chars = studySet();
    if (!chars.length) {
      console.error("✗ No kanji in the study set. Run `npm install` and `npm run fetch:datasets` first.");
      process.exit(1);
    }
  }

  console.log(`→ Building stroke order from KanjiVG for ${chars.length} kanji…`);

  const out: Record<string, StrokeEntry> = {};
  const missing: string[] = [];

  for (const ch of chars) {
    const file = resolve(dir, `${codeOf(ch)}.svg`);
    if (!existsSync(file)) {
      missing.push(ch);
      continue;
    }
    const strokes = parseSvg(readFileSync(file, "utf8"));
    if (strokes.length) out[ch] = { strokes, viewBox: 109 };
    else missing.push(ch);
  }

  writeFileSync(STROKES_JSON, JSON.stringify(out));

  const have = Object.keys(out).length;
  const pct = ((have / chars.length) * 100).toFixed(1);
  console.log(`✓ stroke-data.json: ${have}/${chars.length} kanji (${pct}% coverage)`);
  if (missing.length) {
    console.log(`  ${missing.length} without stroke data: ${missing.slice(0, 12).join(" ")}${missing.length > 12 ? " …" : ""}`);
    console.log("  Those fall back to the tracing pad.");
  }
  console.log("Next: npm run import -- strokes");
}

main();
