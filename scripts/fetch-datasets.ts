/**
 * Download and convert KANJIDIC2 + JMdict to the JSON formats the importer expects.
 * 
 * Usage:
 *   npx tsx scripts/fetch-datasets.ts
 *
 * This downloads from the EDRDG (Electronic Dictionary Research and Development Group)
 * public mirrors, decompresses, parses XML, and writes:
 *   - data/raw/kanjidic2.json  (~13,000 kanji, ~6,300 with readings/meanings)
 *   - data/raw/jmdict.json     (~180,000 vocabulary entries)
 *
 * If the raw XML/GZ files already exist on disk, the download is skipped.
 *
 * After running this, run: npm run import -- all
 */
import { writeFileSync, mkdirSync, existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { execSync } from "node:child_process";
import { gunzipSync } from "node:zlib";
import { createRequire } from "node:module";

const OUT = resolve(process.cwd(), "data/raw");
mkdirSync(OUT, { recursive: true });

// ─── KANJIDIC2 ─────────────────────────────────────────────────────────────

const KANJIDIC2_URL = "http://www.edrdg.org/kanjidic/kanjidic2.xml.gz";
const KANJIDIC2_XML = resolve(OUT, "kanjidic2.xml");
const KANJIDIC2_GZ = resolve(OUT, "kanjidic2.xml.gz");
const KANJIDIC2_JSON = resolve(OUT, "kanjidic2.json");

async function fetchKanjidic2() {
  if (existsSync(KANJIDIC2_JSON)) {
    console.log("  kanjidic2.json already exists, skipping");
    return;
  }

  // Step 1: Get the XML on disk (download or decompress existing .gz)
  let xmlData: string;
  if (existsSync(KANJIDIC2_XML)) {
    console.log("  kanjidic2.xml already on disk, reading...");
    xmlData = readFileSync(KANJIDIC2_XML, "utf-8");
  } else if (existsSync(KANJIDIC2_GZ)) {
    console.log("  kanjidic2.xml.gz already on disk, decompressing...");
    const gzData = readFileSync(KANJIDIC2_GZ);
    xmlData = gunzipSync(gzData).toString("utf-8");
    writeFileSync(KANJIDIC2_XML, xmlData);
  } else {
    console.log("  Downloading KANJIDIC2...");
    try {
      execSync(`curl -sL "${KANJIDIC2_URL}" -o "${KANJIDIC2_GZ}"`);
    } catch {
      console.error("  ✗ Failed to download KANJIDIC2. Check your internet connection.");
      return;
    }
    console.log("  Decompressing...");
    const gzData = readFileSync(KANJIDIC2_GZ);
    xmlData = gunzipSync(gzData).toString("utf-8");
    writeFileSync(KANJIDIC2_XML, xmlData);
  }

  console.log("  Parsing XML...");

  // Step 2: Authoritative JLPT assignment (N5–N1) for the ~2,211 kanji on the
  // syllabus. Source of truth is davidluzgouveia/kanji-data (jepang.org) — the
  // dataset this project has always used. We read the explicit per-level lists
  // from the `kanji-data` npm package, so tagging is deterministic and works
  // offline; the upstream GitHub JSON is only a fallback if the package is
  // absent. The real syllabus counts are: N5 79 · N4 166 · N3 367 · N2 367 · N1 1232.
  //
  // We NEVER guess a level from frequency or KANJIDIC2's deprecated 4-level
  // <jlpt> tag — an approximation there silently mis-sorts hundreds of kanji.
  // A kanji not on a JLPT list simply stays untagged.
  const jlptLookup = new Map<string, number>();
  const requireJson = createRequire(import.meta.url);
  try {
    for (const level of [5, 4, 3, 2, 1] as const) {
      const list = requireJson(`kanji-data/data/lists/jlpt-${level}.json`) as string[];
      for (const literal of list) jlptLookup.set(literal, level);
    }
    console.log(`  ✓ JLPT tags from kanji-data package: ${jlptLookup.size} kanji`);
  } catch {
    try {
      console.log("  kanji-data package not found — fetching from GitHub…");
      const raw = execSync(
        `curl -sL "https://raw.githubusercontent.com/davidluzgouveia/kanji-data/master/kanji.json"`,
      ).toString();
      const json = JSON.parse(raw) as Record<string, { jlpt_new?: number }>;
      for (const [literal, data] of Object.entries(json)) {
        if (data.jlpt_new) jlptLookup.set(literal, data.jlpt_new); // modern N5–N1 only
      }
      console.log(`  ✓ JLPT tags from GitHub: ${jlptLookup.size} kanji`);
    } catch (e) {
      console.error(
        "  ⚠ Could not load JLPT tags from the kanji-data package or GitHub.\n" +
          "    Run `npm install` (which adds kanji-data) or restore network access.\n" +
          "    Kanji will import WITHOUT JLPT levels rather than with guessed ones:",
        (e as Error).message,
      );
    }
  }

  // Step 3: Parse the KANJIDIC2 XML
  const entries: any[] = [];
  const charBlocks = xmlData.split("<character>").slice(1);

  for (const block of charBlocks) {
    const literal = block.match(/<literal>(.+?)<\/literal>/)?.[1];
    if (!literal) continue;

    const strokeCount = Number(block.match(/<stroke_count>(\d+)<\/stroke_count>/)?.[1] ?? 0);
    const grade = block.match(/<grade>(\d+)<\/grade>/)?.[1];
    const freq = block.match(/<freq>(\d+)<\/freq>/)?.[1];
    const jlpt = jlptLookup.get(literal) ?? null;

    // Meanings — default (no m_lang) is English; also match m_lang="en"
    const meanings: string[] = [];
    const meaningRegex = /<meaning(?:\s+m_lang="en")?>([^<]+)<\/meaning>/g;
    let mm;
    while ((mm = meaningRegex.exec(block)) !== null) {
      // Skip non-English meanings (they have m_lang with a value other than "en")
      const fullTag = mm[0];
      if (fullTag.includes('m_lang="') && !fullTag.includes('m_lang="en"')) continue;
      if (mm[1]) meanings.push(mm[1]);
    }

    // On readings
    const on: string[] = [];
    const onRegex = /<reading r_type="ja_on">(.+?)<\/reading>/g;
    let om;
    while ((om = onRegex.exec(block)) !== null) if (om[1]) on.push(om[1]);

    // Kun readings
    const kun: string[] = [];
    const kunRegex = /<reading r_type="ja_kun">(.+?)<\/reading>/g;
    let km;
    while ((km = kunRegex.exec(block)) !== null) if (km[1]) kun.push(km[1]);

    // Skip entries with zero useful data
    if (meanings.length === 0 && on.length === 0 && kun.length === 0) continue;

    entries.push({
      literal,
      jlpt,
      strokeCount,
      grade: grade ? Number(grade) : null,
      freq: freq ? Number(freq) : null,
      meanings,
      on,
      kun,
    });
  }

  writeFileSync(KANJIDIC2_JSON, JSON.stringify(entries, null, 2));
  const jlptTagged = entries.filter((e) => e.jlpt !== null).length;
  console.log(`  ✓ kanjidic2.json: ${entries.length} kanji (${jlptTagged} with JLPT tags)`);
}

// ─── JMdict ────────────────────────────────────────────────────────────────

const JMDICT_URL = "http://ftp.edrdg.org/pub/Nihongo/JMdict_e.gz";
const JMDICT_GZ = resolve(OUT, "jmdict_e.gz");
const JMDICT_XML = resolve(OUT, "jmdict_e.xml");
const JMDICT_JSON = resolve(OUT, "jmdict.json");

async function fetchJMdict() {
  if (existsSync(JMDICT_JSON)) {
    console.log("  jmdict.json already exists, skipping");
    return;
  }

  // Step 1: Get the XML
  let xmlData: string;
  if (existsSync(JMDICT_XML)) {
    console.log("  jmdict_e.xml already on disk, reading...");
    xmlData = readFileSync(JMDICT_XML, "utf-8");
  } else if (existsSync(JMDICT_GZ)) {
    console.log("  jmdict_e.gz already on disk, decompressing (~50MB XML)...");
    const gzData = readFileSync(JMDICT_GZ);
    xmlData = gunzipSync(gzData).toString("utf-8");
    // Don't write the massive XML to disk to save space; parse in-memory
  } else {
    console.log("  Downloading JMdict...");
    try {
      execSync(`curl -sL "${JMDICT_URL}" -o "${JMDICT_GZ}"`);
    } catch {
      console.error("  ✗ Failed to download JMdict. Check your internet connection.");
      return;
    }
    console.log("  Decompressing (~50MB XML)...");
    const gzData = readFileSync(JMDICT_GZ);
    xmlData = gunzipSync(gzData).toString("utf-8");
  }

  console.log("  Parsing entries...");

  const POS_MAP: Record<string, string> = {
    "noun (common) (futsuumeishi)": "NOUN",
    "noun": "NOUN",
    "Godan verb": "VERB_U",
    "Ichidan verb": "VERB_RU",
    "suru verb": "VERB_IRREGULAR",
    "kuru verb": "VERB_IRREGULAR",
    "i-adjective": "I_ADJECTIVE",
    "na-adjective": "NA_ADJECTIVE",
    "adverb": "ADVERB",
    "particle": "PARTICLE",
    "conjunction": "CONJUNCTION",
    "interjection": "INTERJECTION",
    "pronoun": "PRONOUN",
    "counter": "COUNTER",
    "expression": "EXPRESSION",
    "prefix": "PREFIX",
    "suffix": "SUFFIX",
  };

  const entries: any[] = [];
  const entryBlocks = xmlData.split("<entry>").slice(1);

  for (const block of entryBlocks) {
    const word = block.match(/<keb>(.+?)<\/keb>/)?.[1];
    const reading = block.match(/<reb>(.+?)<\/reb>/)?.[1];
    if (!reading) continue;

    // Frequency rank from JMdict's priority tags. Without this every one of the
    // ~218k entries has frequency=null, so the vocabulary list has no meaningful
    // order and the useful words are buried under archaisms.
    //   nfXX  → the word is in the XXth band of 500 in the Mainichi corpus
    //   ichi1 / news1 / spec1 / gai1 → common, but unranked
    const nf = block.match(/<(?:ke|re)_pri>nf(\d+)<\/(?:ke|re)_pri>/)?.[1];
    const hasCommonTag = /<(?:ke|re)_pri>(?:ichi1|news1|spec1|gai1)<\/(?:ke|re)_pri>/.test(block);
    const freq = nf ? Number(nf) * 500 : hasCommonTag ? 25000 : null;

    const meanings: string[] = [];
    const glossRegex = /<gloss(?:\s+xml:lang="eng")?>([^<]+)<\/gloss>/g;
    let gm;
    while ((gm = glossRegex.exec(block)) !== null) {
      const gloss = gm[1];
      if (gloss && !meanings.includes(gloss)) meanings.push(gloss);
    }

    if (meanings.length === 0) continue;

    // POS detection (simplified — match against known JMdict entity descriptions)
    const pos: string[] = [];
    for (const [key, val] of Object.entries(POS_MAP)) {
      if (block.includes(key)) pos.push(val);
    }

    entries.push({
      word: word || reading,
      reading,
      jlpt: null, // JMdict carries no JLPT tags; verified levels come from the seed corpus
      freq,
      pos: [...new Set(pos)],
      meanings: meanings.slice(0, 5),
    });
  }

  writeFileSync(JMDICT_JSON, JSON.stringify(entries, null, 2));
  const ranked = entries.filter((e) => e.freq !== null).length;
  console.log(`  ✓ jmdict.json: ${entries.length} vocabulary entries (${ranked} frequency-ranked)`);
}

async function main() {
  console.log("→ Fetching canonical datasets for full JLPT coverage...");
  console.log("");

  console.log("Phase 1: KANJIDIC2 (kanji with readings, meanings, JLPT tags)");
  await fetchKanjidic2();
  console.log("");

  console.log("Phase 2: JMdict (vocabulary)");
  await fetchJMdict();
  console.log("");

  console.log("✓ Raw data ready.");
  console.log("Next steps:");
  console.log("  1. npm run db:seed       (seeds grammar, kana, radicals, sentences)");
  console.log("  2. npm run import -- all  (imports 13K kanji + 218K vocab into DB)");
  console.log("  3. npm run dev            (start the app)");
}

main();
