/**
 * Record a human editor's sign-off in src/lib/speaking/content/review-ledger.json.
 *
 *   npm run speaking:signoff -- --status
 *   npm run speaking:signoff -- --by "Your Name" n5-qr-001-morning-greeting …
 *   npm run speaking:signoff -- --by "Your Name" --level N5 [--kind quick-response]
 *
 * A sign-off pins the item's current content hash: any later edit makes it
 * stale and the item returns to draft. Only sign off what you have actually
 * reviewed (in the app with SPEAKING_PREVIEW_DRAFTS=true, or in the pack
 * file). Then run `npm run speaking:import` to publish.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { READING_PASSAGES } from "../src/lib/reading/content";
import type { SpeakingLedger } from "../src/lib/speaking/contract";
import { SPEAKING_ITEMS, SPEAKING_TOKENS } from "../src/lib/speaking/content";
import { isSignedOff, itemHash } from "../src/lib/speaking/hash";
import { KIND_INFO, SPEAKING_KINDS, SPEAKING_LEVELS } from "../src/lib/speaking/standards";
import { errorsOf, validateSpeaking } from "../src/lib/speaking/validate";

const LEDGER_PATH = resolve(__dirname, "../src/lib/speaking/content/review-ledger.json");
const readLedger = () => JSON.parse(readFileSync(LEDGER_PATH, "utf8")) as SpeakingLedger;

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
    for (const level of SPEAKING_LEVELS) {
      const list = SPEAKING_ITEMS.filter((i) => i.level === level);
      if (!list.length) continue;
      console.log(`${level}: ${list.filter((i) => isSignedOff(i, ledger)).length}/${list.length} items signed off`);
      for (const k of SPEAKING_KINDS) {
        const kl = list.filter((i) => i.kind === k);
        if (kl.length) console.log(`  ${KIND_INFO[k].en}: ${kl.filter((i) => isSignedOff(i, ledger)).length}/${kl.length}`);
      }
      const stale = list.filter((i) => ledger.items[i.slug] && !isSignedOff(i, ledger)).map((i) => i.slug);
      if (stale.length) console.log(`  stale (edited since sign-off): ${stale.join(", ")}`);
    }
    if (argv.length === 0) console.log('\nUsage: --by "Name" <slug…> | --level N5 [--kind quick-response]');
    return;
  }
  const byIdx = argv.indexOf("--by");
  const by = byIdx >= 0 ? argv[byIdx + 1]?.trim() : "";
  if (!by) {
    console.error('✗ --by "Your Name" is required: a sign-off records a named human editor.');
    process.exit(1);
  }
  const readingLevels = Object.fromEntries(READING_PASSAGES.map((p) => [p.slug, p.level]));
  const errors = errorsOf(validateSpeaking(SPEAKING_ITEMS, { tokens: SPEAKING_TOKENS, ledger, readingLevels }));
  if (errors.length) {
    console.error(`✗ the packs fail the content contract (${errors.length} errors) — run npm run speaking:validate first.`);
    process.exit(1);
  }
  const flagValues = new Set([by, ...takeList(argv, "--level"), ...takeList(argv, "--kind")]);
  const targets = new Set(argv.filter((a) => !a.startsWith("--") && !flagValues.has(a)));
  const levels = takeList(argv, "--level").map((l) => l.toUpperCase());
  const kinds = takeList(argv, "--kind");
  if (levels.length) for (const i of SPEAKING_ITEMS) if (levels.includes(i.level) && (!kinds.length || kinds.includes(i.kind))) targets.add(i.slug);
  if (!targets.size) {
    console.error("✗ nothing to sign off — name slugs or --level");
    process.exit(1);
  }
  const today = new Date().toISOString().slice(0, 10);
  for (const slug of targets) {
    const item = SPEAKING_ITEMS.find((x) => x.slug === slug);
    if (!item) {
      console.error(`✗ ${slug} is not a speaking item`);
      process.exit(1);
    }
    ledger.items[slug] = { reviewedBy: by, reviewedAt: today, contentHash: itemHash(item) };
  }
  const sorted: SpeakingLedger = { items: Object.fromEntries(Object.entries(ledger.items).sort(([a], [b]) => a.localeCompare(b))) };
  writeFileSync(LEDGER_PATH, `${JSON.stringify(sorted, null, 2)}\n`);
  console.log(`✓ recorded ${targets.size} sign-off(s) by ${by}.`);
  console.log("  Next: npm run speaking:import  (publishes signed-off items)");
}

main();
