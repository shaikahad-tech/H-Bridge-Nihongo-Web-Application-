/**
 * Word boundaries for every speaking item (dev-time; like reading:tokens).
 *
 *   npm run speaking:tokens
 *
 * Writes src/lib/speaking/content/tokens.generated.json, which the validator
 * uses to check vocabulary levels and readings. Run it after every content
 * edit (the content-lint test fails while it is stale) and commit the result.
 */
import { writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { unitsHash, type PassageTokens, type TokensFile } from "../src/lib/reading/units";
import { SPEAKING_ITEMS } from "../src/lib/speaking/content";
import { itemUnits } from "../src/lib/speaking/units";
import { analyzeUnit, buildTokenizer } from "./lib/word-boundaries";

const OUT = resolve(process.cwd(), "src/lib/speaking/content/tokens.generated.json");

async function main() {
  const tokenizer = await buildTokenizer();
  const file: TokensFile = { generatedBy: "scripts/speaking-tokens.ts", analyzer: "kuromoji 0.1.2 (IPADIC 2.7.0)", passages: {} };
  let words = 0;
  let mismatches = 0;
  let ruleErrors = 0;
  for (const item of [...SPEAKING_ITEMS].sort((a, b) => a.slug.localeCompare(b.slug))) {
    const units = itemUnits(item);
    const entry: PassageTokens = { hash: unitsHash(units), units: {}, readings: [], ruleErrors: [] };
    for (const u of units) {
      const a = analyzeUnit(tokenizer, item.level, u.key, u.annotated);
      if (a.words.length) entry.units[u.key] = a.words;
      if (a.unresolved.length) entry.unresolved = [...new Set([...(entry.unresolved ?? []), ...a.unresolved])];
      words += a.words.length;
      entry.readings.push(...a.readings);
      entry.ruleErrors.push(...a.ruleErrors);
      mismatches += a.readings.length;
      ruleErrors += a.ruleErrors.length;
    }
    file.passages[item.slug] = entry;
  }
  const body = Object.entries(file.passages)
    .map(([slug, e]) => `${JSON.stringify(slug)}:${JSON.stringify(e)}`)
    .join(",\n");
  writeFileSync(OUT, `{"generatedBy":${JSON.stringify(file.generatedBy)},"analyzer":${JSON.stringify(file.analyzer)},"passages":{\n${body}\n}}\n`);
  console.log(`✓ ${Object.keys(file.passages).length} items · ${words} content words · ${mismatches} reading(s) to confirm · ${ruleErrors} counter/weekday reading error(s)`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
