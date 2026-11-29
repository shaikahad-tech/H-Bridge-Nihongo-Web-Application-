/**
 * Word boundaries for every reading passage (dev-time; decision 13 in
 * docs/READING_CHECKLIST.md).
 *
 *   npm run reading:tokens
 *
 * Runs the kuromoji morphological analyzer (IPADIC) over each passage's text
 * units and writes src/lib/reading/content/tokens.generated.json:
 *
 *   • content words with their dictionary form and its reading — the
 *     validator checks them against the JLPT vocabulary list, the importer
 *     links them to Vocabulary rows for tap-a-word lookup;
 *   • every authored furigana reading the analyzer reads differently, which
 *     the validator reports as a warning for the editor to confirm.
 *
 * The app and the importer never load the analyzer; they read this file. Run
 * it after every content edit (the content-lint test fails while it is stale)
 * and commit the result.
 */
import { writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { READING_PASSAGES } from "../src/lib/reading/content";
import { passageUnits, unitsHash, type PassageTokens, type TokensFile } from "../src/lib/reading/units";
import { analyzeUnit, buildTokenizer } from "./lib/word-boundaries";

const OUT = resolve(process.cwd(), "src/lib/reading/content/tokens.generated.json");

async function main() {
  const tokenizer = await buildTokenizer();
  const file: TokensFile = { generatedBy: "scripts/reading-tokens.ts", analyzer: "kuromoji 0.1.2 (IPADIC 2.7.0)", passages: {} };
  let words = 0;
  let mismatches = 0;
  let ruleErrors = 0;
  for (const p of [...READING_PASSAGES].sort((a, b) => a.slug.localeCompare(b.slug))) {
    const units = passageUnits(p);
    const entry: PassageTokens = { hash: unitsHash(units), units: {}, readings: [], ruleErrors: [] };
    for (const u of units) {
      const a = analyzeUnit(tokenizer, p.level, u.key, u.annotated);
      if (a.words.length) entry.units[u.key] = a.words;
      if (a.unresolved.length) entry.unresolved = [...new Set([...(entry.unresolved ?? []), ...a.unresolved])];
      words += a.words.length;
      entry.readings.push(...a.readings);
      entry.ruleErrors.push(...a.ruleErrors);
      mismatches += a.readings.length;
      ruleErrors += a.ruleErrors.length;
    }
    file.passages[p.slug] = entry;
  }
  const body = Object.entries(file.passages)
    .map(([slug, e]) => `${JSON.stringify(slug)}:${JSON.stringify(e)}`)
    .join(",\n");
  writeFileSync(
    OUT,
    `{"generatedBy":${JSON.stringify(file.generatedBy)},"analyzer":${JSON.stringify(file.analyzer)},"passages":{\n${body}\n}}\n`,
  );
  console.log(
    `✓ ${Object.keys(file.passages).length} passages · ${words} content words · ${mismatches} reading(s) to confirm · ${ruleErrors} counter/weekday reading error(s)`,
  );
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
