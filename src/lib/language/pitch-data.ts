/**
 * Pitch-accent data for the dictionary (docs/SPEAKING_CHECKLIST.md decision 10).
 *
 * Parse the Kanjium accent list (accents.txt, CC BY-SA 4.0 — see
 * docs/SOURCES.md) for editorial use.
 *
 * accents.txt has one entry per line, tab-separated:
 *
 *   word <TAB> reading <TAB> accents
 *
 * The reading is empty when the word is already kana. Accents are
 * comma-separated mora numbers (0 = no fall), sometimes with a part-of-speech
 * tag before them: "0", "1,0", "(名)0,(副)3". The first number is the
 * dictionary form's most common accent; the rest are kept as alternatives.
 */
export interface AccentEntry {
  word: string;
  reading: string;
  /** All accents listed, most common first. */
  accents: number[];
}

/** Parse accents.txt. Malformed lines are counted, not thrown. */
export function parseKanjiumAccents(text: string): { entries: AccentEntry[]; skipped: number } {
  const entries: AccentEntry[] = [];
  let skipped = 0;
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trimEnd();
    if (!line || line.startsWith("#")) continue;
    const [word, reading, accentField] = line.split("\t");
    const accents = [...(accentField ?? "").matchAll(/\d+/g)].map((m) => Number(m[0]));
    if (!word || !accents.length) {
      skipped++;
      continue;
    }
    entries.push({ word, reading: reading || word, accents: [...new Set(accents)] });
  }
  return { entries, skipped };
}

/** Index by "word|reading" — the key Vocabulary rows are matched on. */
export function accentIndex(entries: AccentEntry[]): Map<string, number> {
  const map = new Map<string, number>();
  for (const e of entries) {
    const key = `${e.word}|${e.reading}`;
    if (!map.has(key)) map.set(key, e.accents[0]!);
  }
  return map;
}

