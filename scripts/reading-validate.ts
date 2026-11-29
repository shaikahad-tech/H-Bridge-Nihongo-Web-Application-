/**
 * Reading content validator (docs/READING_AUDIT_AND_SPEC.md §7, hard req. 8).
 *
 *   npm run reading:validate                               # content contract — fails on any error
 *   npm run reading:validate -- --release                  # + release gate (sign-off, mock sections) for every level
 *   npm run reading:validate -- --release --levels N5,N4,N3  # the R1 gate only
 *   npm run reading:validate -- --hashes                   # print each passage's content hash
 *   npm run reading:validate -- --quiet                    # errors only
 *
 * The contract check runs in the content-lint test and before every import.
 * The release gate fails until a named editor has signed off every passage
 * in scope (npm run reading:signoff) and each level has its mock sections.
 */
import type { JlptLevel } from "../src/lib/types";
import { GRAMMAR_PACKS } from "../src/lib/grammar/content";
import { charCount } from "../src/lib/reading/annotate";
import { LEGACY_READING, READING_LEDGER, READING_PASSAGES, READING_TOKENS } from "../src/lib/reading/content";
import { isSignedOff, passageHash } from "../src/lib/reading/hash";
import { FORMAT_INFO, formatsFor, READING_LEVELS, STANDARDS } from "../src/lib/reading/standards";
import { bodyPlain, completeMockSets, errorsOf, validateReading, type Issue } from "../src/lib/reading/validate";

const argv = process.argv.slice(2);
const release = argv.includes("--release");
const quiet = argv.includes("--quiet");
const levelsArg = argv[argv.indexOf("--levels") + 1];
const releaseLevels = argv.includes("--levels") && levelsArg ? (levelsArg.split(",").map((l) => l.trim().toUpperCase()) as JlptLevel[]) : undefined;

const extraGrammar: Record<string, JlptLevel> = {};
for (const pack of Object.values(GRAMMAR_PACKS)) for (const pt of pack?.points ?? []) extraGrammar[pt.slug] = pack!.level;

const issues = validateReading(READING_PASSAGES, {
  tokens: READING_TOKENS,
  ledger: READING_LEDGER,
  legacySlugs: LEGACY_READING.map((e) => e.slug),
  extraGrammar,
  release,
  releaseLevels,
});

if (argv.includes("--json")) {
  console.log(JSON.stringify({
    release,
    levels: READING_LEVELS.map(level => {
      const passages = READING_PASSAGES.filter(p => p.level === level);
      return {
        level,
        passages: passages.length,
        questions: passages.reduce((n, p) => n + p.questions.length, 0),
        reviewed: passages.filter(p => isSignedOff(p, READING_LEDGER)).length,
        completeMockSets: completeMockSets(READING_PASSAGES, level),
        formats: formatsFor(level).map(format => ({
          format,
          passages: passages.filter(p => p.format === format).length,
          practicePassages: passages.filter(p => p.format === format && p.mock === undefined).length,
        })),
      };
    }),
    issues,
  }, null, 2));
  process.exit(errorsOf(issues).length ? 1 : 0);
}

const print = (list: Issue[]) => {
  for (const i of list) {
    if (quiet && i.severity !== "error") continue;
    console.log(`  ${i.severity === "error" ? "✗" : "!"} [${i.code}]${i.slug ? ` ${i.slug}` : ""} — ${i.message}`);
  }
};

for (const level of READING_LEVELS) {
  const list = READING_PASSAGES.filter((p) => p.level === level);
  if (!list.length) {
    console.log(`\n${level}: no passages yet`);
    continue;
  }
  const questions = list.reduce((n, p) => n + p.questions.length, 0);
  const chars = list.reduce((n, p) => n + charCount(bodyPlain(p)), 0);
  const signed = list.filter((p) => isSignedOff(p, READING_LEDGER)).length;
  console.log(`\n${level}: ${list.length} passages · ${questions} questions · ${chars.toLocaleString("en")}字 · signed off ${signed}/${list.length}`);
  console.log(
    `  ${formatsFor(level)
      .map((f) => `${FORMAT_INFO[f].ja} ${list.filter((p) => p.format === f).length} (mock needs ${STANDARDS[level][f]!.mock.passages}/set)`)
      .join(" · ")}`,
  );
  const sets = completeMockSets(READING_PASSAGES, level);
  console.log(`  complete mock sections: ${sets.length ? sets.join(", ") : "none"}`);
  print(issues.filter((i) => i.level === level));
  if (argv.includes("--hashes")) for (const p of list) console.log(`  ${passageHash(p)}  ${p.slug}`);
}
const rest = issues.filter((i) => !i.level);
if (rest.length) print(rest);

const errors = errorsOf(issues);
const warnings = issues.length - errors.length;
console.log(`\ncontract${release ? " + release gate" : ""}: ${errors.length ? `${errors.length} error(s)` : "clean"}${warnings ? `, ${warnings} warning(s)` : ""}`);
process.exit(errors.length ? 1 : 0);
