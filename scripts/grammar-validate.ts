/**
 * Grammar content validator.
 *
 *   npm run grammar:validate              # contract check — fails on any error
 *   npm run grammar:validate -- --release # also the editorial release gate
 *   npm run grammar:validate -- --hashes  # print each point's content hash
 *
 * The contract check runs in CI and before every import. The release gate is
 * what an editor runs before switching a level from draft to published: it
 * fails until every point has a matching sign-off in review-ledger.json and
 * every proposed reclassification has a decision.
 */
import { contentHash } from "../src/lib/grammar/hash";
import { errorsOf, releaseGate, validatePack, type Issue } from "../src/lib/grammar/validate";
import { GRAMMAR_PACKS, REVIEW_LEDGER } from "../src/lib/grammar/content";

const args = new Set(process.argv.slice(2));
const release = args.has("--release");
const hashes = args.has("--hashes");

function print(issues: Issue[]) {
  for (const i of issues)
    console.log(`  ${i.severity === "error" ? "✗" : "!"} [${i.code}]${i.slug ? ` ${i.slug}` : ""} — ${i.message}`);
}

let failed = false;
for (const [level, pack] of Object.entries(GRAMMAR_PACKS)) {
  if (!pack) continue;
  const items =
    pack.points.reduce((n, p) => n + p.practice.length, 0) +
    pack.tracks.reduce((n, t) => n + (t.mixed?.items.length ?? 0) + (t.diagnostic?.items.length ?? 0), 0);
  console.log(`\n${level}: ${pack.points.length} points · ${pack.tracks.length} tracks · ${items} practice items`);

  const issues = validatePack(pack);
  const errors = errorsOf(issues);
  if (issues.length) print(issues);
  console.log(`  contract: ${errors.length ? `${errors.length} error(s)` : "clean"}${issues.length - errors.length ? `, ${issues.length - errors.length} warning(s)` : ""}`);
  if (errors.length) failed = true;

  if (release) {
    const gate = releaseGate(pack, REVIEW_LEDGER);
    const counts = gate.reduce<Record<string, number>>((m, g) => ((m[g.code] = (m[g.code] ?? 0) + 1), m), {});
    if (gate.length) {
      print(gate.filter((g) => g.code !== "review.pending"));
      console.log(
        `  release gate: BLOCKED — ${counts["review.pending"] ?? 0} awaiting review, ${counts["review.stale"] ?? 0} stale sign-off(s), ${counts["reconcile.pending"] ?? 0} reclassification decision(s) pending`,
      );
      failed = true;
    } else console.log("  release gate: passed — every point is signed off");
  }

  if (hashes) for (const p of pack.points) console.log(`  ${contentHash(p)}  ${p.slug}`);
}

process.exit(failed ? 1 : 0);
