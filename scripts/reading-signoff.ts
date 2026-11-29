/**
 * Record a human editor's sign-off in src/lib/reading/content/review-ledger.json.
 *
 *   npm run reading:signoff -- --status
 *   npm run reading:signoff -- --by "Your Name" n3-mid-01-without-a-map n3-short-01-meeting-room
 *   npm run reading:signoff -- --by "Your Name" --level N3
 *   npm run reading:signoff -- --by "Your Name" --level N3 --format mid
 *   npm run reading:signoff -- --by "Your Name" --mock N3:1
 *
 * A sign-off pins the passage's current content hash: if anyone edits the
 * text, a question, an option, its feedback or the glossary afterwards, the
 * sign-off goes stale and the passage returns to draft. Only sign off what you
 * have actually read — in the app with READING_PREVIEW_DRAFTS=true, or in the
 * pack file. Then run `npm run reading:import` to publish.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import type { ReadingLedger } from "../src/lib/reading/contract";
import { LEGACY_READING, READING_PASSAGES, READING_TOKENS } from "../src/lib/reading/content";
import { isSignedOff, passageHash } from "../src/lib/reading/hash";
import { FORMAT_INFO, READING_FORMATS, READING_LEVELS } from "../src/lib/reading/standards";
import { errorsOf, validateReading } from "../src/lib/reading/validate";

const LEDGER_PATH = resolve(__dirname, "../src/lib/reading/content/review-ledger.json");
const readLedger = () => JSON.parse(readFileSync(LEDGER_PATH, "utf8")) as ReadingLedger;

function takeList(argv: string[], flag: string): string[] {
  const out: string[] = [];
  argv.forEach((a, i) => {
    if (a === flag && argv[i + 1]) out.push(argv[i + 1]!);
  });
  return out;
}

function main() {
  const argv = process.argv.slice(2);
  const ledger = readLedger();

  if (argv.includes("--status") || argv.length === 0) {
    for (const level of READING_LEVELS) {
      const list = READING_PASSAGES.filter((p) => p.level === level);
      if (!list.length) continue;
      const signed = list.filter((p) => isSignedOff(p, ledger)).length;
      console.log(`${level}: ${signed}/${list.length} passages signed off`);
      for (const f of READING_FORMATS) {
        const fl = list.filter((p) => p.format === f);
        if (fl.length) console.log(`  ${FORMAT_INFO[f].ja}: ${fl.filter((p) => isSignedOff(p, ledger)).length}/${fl.length}`);
      }
      const stale = list.filter((p) => ledger.passages[p.slug] && !isSignedOff(p, ledger)).map((p) => p.slug);
      if (stale.length) console.log(`  stale (edited since sign-off): ${stale.join(", ")}`);
    }
    if (argv.length === 0) console.log('\nUsage: --by "Name" <slug…> | --level N3 [--format mid] | --mock N3:1');
    return;
  }

  const byIdx = argv.indexOf("--by");
  const by = byIdx >= 0 ? argv[byIdx + 1]?.trim() : "";
  if (!by) {
    console.error('✗ --by "Your Name" is required: a sign-off records a named human editor.');
    process.exit(1);
  }
  const errors = errorsOf(validateReading(READING_PASSAGES, { tokens: READING_TOKENS, ledger, legacySlugs: LEGACY_READING.map((e) => e.slug) }));
  if (errors.length) {
    console.error(`✗ the packs fail the content contract (${errors.length} errors) — run npm run reading:validate first.`);
    process.exit(1);
  }

  const flagValues = new Set([by, ...takeList(argv, "--level"), ...takeList(argv, "--format"), ...takeList(argv, "--mock")]);
  const targets = new Set(argv.filter((a) => !a.startsWith("--") && !flagValues.has(a)));
  const levels = takeList(argv, "--level").map((l) => l.toUpperCase());
  const formats = takeList(argv, "--format");
  if (levels.length)
    for (const p of READING_PASSAGES)
      if (levels.includes(p.level) && (!formats.length || formats.includes(p.format))) targets.add(p.slug);
  for (const m of takeList(argv, "--mock")) {
    const [lvl, n] = m.split(":");
    const set = READING_PASSAGES.filter((p) => p.level === lvl?.toUpperCase() && p.mock === Number(n));
    if (!set.length) {
      console.error(`✗ no mock section ${m}`);
      process.exit(1);
    }
    for (const p of set) targets.add(p.slug);
  }
  if (!targets.size) {
    console.error("✗ nothing to sign off — name slugs, --level or --mock");
    process.exit(1);
  }

  const today = new Date().toISOString().slice(0, 10);
  for (const slug of targets) {
    const p = READING_PASSAGES.find((x) => x.slug === slug);
    if (!p) {
      console.error(`✗ ${slug} is not a reading passage`);
      process.exit(1);
    }
    ledger.passages[slug] = { reviewedBy: by, reviewedAt: today, contentHash: passageHash(p) };
  }
  const sorted: ReadingLedger = { passages: Object.fromEntries(Object.entries(ledger.passages).sort(([a], [b]) => a.localeCompare(b))) };
  writeFileSync(LEDGER_PATH, `${JSON.stringify(sorted, null, 2)}\n`);
  console.log(`✓ recorded ${targets.size} sign-off(s) by ${by}.`);
  console.log("  Next: npm run reading:import  (publishes signed-off passages)");
}

main();
