/**
 * Record a human editor's sign-off in src/lib/grammar/content/review-ledger.json.
 *
 *   npm run grammar:signoff -- --status
 *   npm run grammar:signoff -- --by "Your Name" n5-wa-topic n5-da-desu
 *   npm run grammar:signoff -- --by "Your Name" --track n5-sentence-frame
 *   npm run grammar:signoff -- --by "Your Name" --approve n5-shi --reject n5-とき
 *
 * A sign-off pins the point's current content hash: if anyone edits the point
 * afterwards, the sign-off goes stale and the point returns to review. Only
 * sign off what you have actually read in the preview (GRAMMAR_PREVIEW_DRAFTS=true).
 * Then run `npm run grammar:import` to publish the signed-off points.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import type { ReviewLedger } from "../src/lib/grammar/contract";
import { decisionFor } from "../src/lib/grammar/contract";
import { contentHash } from "../src/lib/grammar/hash";
import { errorsOf, isSignedOff, validatePack } from "../src/lib/grammar/validate";
import { GRAMMAR_PACKS } from "../src/lib/grammar/content";

const LEDGER_PATH = resolve(__dirname, "../src/lib/grammar/content/review-ledger.json");

function readLedger(): ReviewLedger {
  return JSON.parse(readFileSync(LEDGER_PATH, "utf8")) as ReviewLedger;
}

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
  const packs = Object.values(GRAMMAR_PACKS).filter(Boolean) as NonNullable<(typeof GRAMMAR_PACKS)["N5"]>[];
  const points = packs.flatMap((p) => p.points);
  const bySlug = new Map(points.map((p) => [p.slug, p]));

  if (argv.includes("--status") || argv.length === 0) {
    for (const pack of packs) {
      const signed = pack.points.filter((p) => isSignedOff(p, ledger)).length;
      const stale = pack.points.filter((p) => ledger.points[p.slug] && !isSignedOff(p, ledger)).map((p) => p.slug);
      const pending = pack.reconciliation.filter((d) => d.action === "propose-reclassify" && !decisionFor(d, ledger)).map((d) => d.slug);
      console.log(`${pack.level}: ${signed}/${pack.points.length} points signed off`);
      if (stale.length) console.log(`  stale (edited since sign-off): ${stale.join(", ")}`);
      for (const t of pack.tracks) {
        const pts = t.lessons.flatMap((l) => l.points);
        if (!pts.length) continue;
        const n = pts.filter((s) => isSignedOff(bySlug.get(s)!, ledger)).length;
        console.log(`  ${n === pts.length ? "✓" : "·"} ${t.slug}: ${n}/${pts.length}`);
      }
      if (pending.length) console.log(`  reclassification decisions pending (${pending.length}): ${pending.join(", ")}`);
    }
    if (argv.length === 0) console.log("\nUsage: --by \"Name\" <slug…> | --track <track> | --all, and --approve/--reject <slug> for level moves.");
    return;
  }

  const byIdx = argv.indexOf("--by");
  const by = byIdx >= 0 ? argv[byIdx + 1]?.trim() : "";
  if (!by) {
    console.error("✗ --by \"Your Name\" is required: a sign-off records a named human editor.");
    process.exit(1);
  }
  for (const pack of packs) {
    const errors = errorsOf(validatePack(pack));
    if (errors.length) {
      console.error(`✗ ${pack.level} pack fails the content contract (${errors.length} errors) — run npm run grammar:validate first.`);
      process.exit(1);
    }
  }

  const today = new Date().toISOString().slice(0, 10);
  const flagValues = new Set([by, ...takeList(argv, "--track"), ...takeList(argv, "--approve"), ...takeList(argv, "--reject")]);
  let targets = argv.filter((a) => !a.startsWith("--") && !flagValues.has(a));
  for (const t of takeList(argv, "--track")) {
    const track = packs.flatMap((p) => p.tracks).find((x) => x.slug === t);
    if (!track) {
      console.error(`✗ unknown track ${t}`);
      process.exit(1);
    }
    targets.push(...track.lessons.flatMap((l) => l.points));
  }
  if (argv.includes("--all")) {
    console.warn("! --all signs off every point. Only do this if you have reviewed all of them.");
    targets = points.map((p) => p.slug);
  }

  let signed = 0;
  for (const slug of new Set(targets)) {
    const p = bySlug.get(slug);
    if (!p) {
      console.error(`✗ ${slug} is not a pack point`);
      process.exit(1);
    }
    ledger.points[slug] = { reviewedBy: by, reviewedAt: today, contentHash: contentHash(p) };
    signed++;
  }

  const reconciliation = packs.flatMap((p) => p.reconciliation);
  const decide = (slug: string, decision: "approved" | "rejected") => {
    const d = reconciliation.find((x) => x.slug === slug && x.action === "propose-reclassify");
    if (!d) {
      console.error(`✗ ${slug} has no proposed reclassification`);
      process.exit(1);
    }
    ledger.decisions = { ...(ledger.decisions ?? {}), [slug]: { decision, decidedBy: by, decidedAt: today } };
  };
  for (const s of takeList(argv, "--approve")) decide(s, "approved");
  for (const s of takeList(argv, "--reject")) decide(s, "rejected");

  // Stable key order keeps ledger diffs readable in review.
  const sorted: ReviewLedger = {
    points: Object.fromEntries(Object.entries(ledger.points).sort(([a], [b]) => a.localeCompare(b))),
    ...(ledger.decisions ? { decisions: Object.fromEntries(Object.entries(ledger.decisions).sort(([a], [b]) => a.localeCompare(b))) } : {}),
  };
  writeFileSync(LEDGER_PATH, `${JSON.stringify(sorted, null, 2)}\n`);
  console.log(`✓ recorded ${signed} sign-off(s) by ${by}${ledger.decisions ? `; ${Object.keys(ledger.decisions).length} level decision(s) on file` : ""}.`);
  console.log("  Next: npm run grammar:import  (publishes signed-off points)");
}

main();
