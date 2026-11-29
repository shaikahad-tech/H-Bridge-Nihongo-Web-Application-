/**
 * Level fit of authored Japanese (pure; shared by the Reading and Speaking
 * validators). Given the text units of one item, its glossary and the
 * committed word boundaries (scripts/lib/word-boundaries.ts), reports:
 *
 *   error    tokens.stale     word boundaries missing or out of date
 *   error    glossary.fields  a glossary entry without word, reading or meaning
 *   error    glossary.unused  a glossed word that appears nowhere
 *   error    vocab.above      a word above the level with no gloss
 *   warning  vocab.unlisted   a word missing from the JLPT list
 *   warning  vocab.unresolved an N5/N4 kana phrase with no listed word
 *   warning  reading.check    a furigana reading the analyzer reads differently
 *   error    reading.rule     a counter/weekday reading that breaks the rule
 */
import { LEVEL_RANK } from "@/lib/reading/annotate";
import { vocabLevel } from "@/lib/reading/levels";
import { unitsHash, type PassageTokens, type TextUnit } from "@/lib/reading/units";
import type { JlptLevel } from "@/lib/types";

export interface GlossLike {
  word: string;
  reading: string;
  meaning: string;
}

export interface LevelIssue {
  severity: "error" | "warning";
  code: string;
  message: string;
}

export function vocabularyIssues(input: {
  level: JlptLevel;
  units: TextUnit[];
  glossary: GlossLike[];
  tokens: PassageTokens | undefined;
  /** The command that regenerates the word boundaries, for the stale message. */
  regenerate: string;
}): LevelIssue[] {
  const { level, units, glossary, tokens: t, regenerate } = input;
  const out: LevelIssue[] = [];
  const add = (severity: LevelIssue["severity"], code: string, message: string) => out.push({ severity, code, message });
  if (!t) {
    add("error", "tokens.stale", `no word boundaries — run ${regenerate}`);
    return out;
  }
  if (t.hash !== unitsHash(units)) {
    add("error", "tokens.stale", `text changed since word boundaries were generated — run ${regenerate}`);
    return out;
  }

  for (const g of glossary)
    if (!g.word.trim() || !g.reading.trim() || !g.meaning.trim()) add("error", "glossary.fields", `glossary entry "${g.word}" needs word, reading and meaning`);
  // A glossed word appears in the text or the questions (筆者 often only in a question).
  const allText = units.map((u) => u.plain).join("\n");
  const bases = new Set(Object.values(t.units).flat().map((x) => x[2]));
  for (const g of glossary)
    if (!allText.includes(g.word) && !bases.has(g.word)) add("error", "glossary.unused", `glossary word "${g.word}" does not appear in the text`);

  const { above, unknown } = levelFit(level, units, glossary, t);
  if (above.size) add("error", "vocab.above", `above-level words not in the glossary: ${[...above].map(([w, a]) => `${w}(${a.level})`).join(" ")}`);
  if (unknown.size) add("warning", "vocab.unlisted", `not on the JLPT list (check level): ${[...unknown].slice(0, 20).join(" ")}${unknown.size > 20 ? " …" : ""}`);
  if (t.unresolved?.length)
    add("warning", "vocab.unresolved", `kana phrases with no word found (check the level by hand; no lookup is offered): ${t.unresolved.slice(0, 20).join(" ")}`);
  for (const [key, , , mine, theirs] of t.readings) add("warning", "reading.check", `${key}: reading ${mine} — the analyzer reads ${theirs}; confirm`);
  for (const [key, , , mine, message] of t.ruleErrors ?? []) add("error", "reading.rule", `${key}: ${mine} — ${message}`);
  return out;
}

/**
 * Words above the level that the glossary does not cover (base → level and
 * reading), and words missing from the JLPT list. A word is covered under its
 * spelling, its reading, or as part of a glossed compound the analyzer split
 * (申込書 → 申込 + 書).
 */
export function levelFit(level: JlptLevel, units: TextUnit[], glossary: GlossLike[], t: PassageTokens) {
  const glossed = new Set(glossary.flatMap((g) => [g.word, g.reading]));
  const above = new Map<string, { level: JlptLevel; reading: string }>();
  const unknown = new Set<string>();
  const covered = (base: string, surface: string, reading: string) =>
    glossed.has(base) || glossed.has(surface) || glossed.has(reading) || (surface.length >= 2 && glossary.some((g) => g.word.includes(surface)));
  for (const u of units) {
    for (const [s, e, base, reading] of t.units[u.key] ?? []) {
      const surface = u.plain.slice(s, e);
      if (covered(base, surface, reading)) continue;
      const lvl = vocabLevel(base, reading);
      // Loanwords in katakana are rarely on the list; only flag them if listed above level.
      if (!lvl) {
        if (!/^[ァ-ヺー・]+$/.test(base)) unknown.add(base);
      } else if (LEVEL_RANK[lvl] > LEVEL_RANK[level]) above.set(base, { level: lvl, reading });
    }
  }
  return { above, unknown };
}
