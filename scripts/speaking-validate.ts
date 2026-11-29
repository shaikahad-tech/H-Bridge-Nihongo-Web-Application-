/**
 * Speaking content validator (docs/SPEAKING_AUDIT_AND_SPEC.md §4, hard req. 12).
 *
 *   npm run speaking:validate                       # content contract — fails on any error
 *   npm run speaking:validate -- --release          # + volume, Can-do coverage and sign-off, all slices
 *   npm run speaking:validate -- --release --slices 1   # the S1 gate only (1, 2, 3 or e.g. 1,2)
 *   npm run speaking:validate -- --quiet            # errors only
 *   npm run speaking:validate -- --hashes           # each item's content hash
 */
import type { JlptLevel } from "../src/lib/types";
import { GRAMMAR_PACKS } from "../src/lib/grammar/content";
import { READING_PASSAGES } from "../src/lib/reading/content";
import { SPEAKING_ITEMS, SPEAKING_LEDGER, SPEAKING_TOKENS } from "../src/lib/speaking/content";
import { isSignedOff, itemHash } from "../src/lib/speaking/hash";
import { KIND_INFO, LEVEL_KINDS, SPEAKING_LEVELS, VOLUME } from "../src/lib/speaking/standards";
import { errorsOf, validateSpeaking, volumeOf, type Issue } from "../src/lib/speaking/validate";

const argv = process.argv.slice(2);
const release = argv.includes("--release");
const quiet = argv.includes("--quiet");
const slicesArg = argv.includes("--slices") ? argv[argv.indexOf("--slices") + 1] : undefined;
const slices = slicesArg ? (slicesArg.split(",").map(Number) as (1 | 2 | 3)[]) : undefined;

const extraGrammar: Record<string, JlptLevel> = {};
for (const pack of Object.values(GRAMMAR_PACKS)) for (const pt of pack?.points ?? []) extraGrammar[pt.slug] = pack!.level;
const readingLevels = Object.fromEntries(READING_PASSAGES.map((p) => [p.slug, p.level]));

const issues = validateSpeaking(SPEAKING_ITEMS, { tokens: SPEAKING_TOKENS, ledger: SPEAKING_LEDGER, readingLevels, extraGrammar, release, slices });

const print = (list: Issue[]) => {
  for (const i of list) {
    if (quiet && i.severity !== "error") continue;
    console.log(`  ${i.severity === "error" ? "✗" : "!"} [${i.code}]${i.slug ? ` ${i.slug}` : ""} — ${i.message}`);
  }
};

for (const level of SPEAKING_LEVELS) {
  const list = SPEAKING_ITEMS.filter((i) => i.level === level);
  const signed = list.filter((i) => isSignedOff(i, SPEAKING_LEDGER)).length;
  console.log(`\n${level}: ${list.length} items · signed off ${signed}/${list.length}`);
  console.log(
    `  ${LEVEL_KINDS[level]
      .map((k) => `${KIND_INFO[k].ja} ${volumeOf(SPEAKING_ITEMS, level, k)}/${VOLUME[level][k] ?? 0}`)
      .join(" · ")}`,
  );
  print(issues.filter((i) => i.level === level));
  if (argv.includes("--hashes")) for (const i of list) console.log(`  ${itemHash(i)}  ${i.slug}`);
}
const rest = issues.filter((i) => !i.level);
if (rest.length) print(rest);

const errors = errorsOf(issues);
const warnings = issues.length - errors.length;
console.log(`\ncontract${release ? " + release gate" : ""}: ${errors.length ? `${errors.length} error(s)` : "clean"}${warnings ? `, ${warnings} warning(s)` : ""}`);
process.exit(errors.length ? 1 : 0);
