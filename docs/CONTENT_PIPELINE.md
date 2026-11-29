# Content pipeline

> Historical PostgreSQL source workflow. The running app now uses Firestore;
> see [Firestore cutover](FIRESTORE_CUTOVER.md) for the live data path and
> publication checks.

How Japanese content gets into Nihongo, and how to reach full JLPT N5–N1 coverage.

## Philosophy

A learning product lives or dies on data accuracy. So there are two tiers:

1. **Verified seed corpus** (`src/lib/content/data/`) — hand-checked content used to prove the
   system end-to-end. Small, trustworthy, fully wired into the graph.
2. **Canonical import** (`scripts/import.ts`) — full-coverage datasets from authoritative
   open sources. This is the path to *every* N5–N1 kanji, tens of thousands of words, etc.
   Authoritative readings and stroke counts come from here, never hand-typed at scale.

## The seed corpus

| File | Contents |
| --- | --- |
| `data/kana.ts` | **Auto-generated** full hiragana + katakana (208 entries: gojūon, dakuten, handakuten, yōon). |
| `data/radicals.ts` | Verified Kangxi radicals used by the seed kanji. |
| `data/kanji.ts` | Hand-verified kanji spanning N5→N1 (readings, strokes, radicals, mnemonics, similar pairs). |
| `data/vocab.ts` | Vocabulary built largely from the seed kanji, so the graph is densely linked. |
| `data/grammar.ts` | Structured grammar points (pattern · explanation · notes · mistakes · relations). |
| `data/sentences.ts` | Example sentences with inline `<ruby>` furigana, linked to vocab + grammar. |

`prisma/seed.ts` consumes these, wires every edge (kanji↔radical, vocab↔kanji,
sentence↔vocab/grammar, kanji↔similar), and provisions the `demo@nihongo.app` learner with a
realistic SRS history. It is **idempotent** — it clears the content graph + demo data and
rebuilds each run. Re-seed any time with `npm run db:seed`.

### Regenerating kana

Kana are generated (not hand-typed) to guarantee correctness: katakana are derived from
hiragana by the Unicode +0x60 offset, romaji are tabulated, and yōon are composed from base
+ small ya/yu/yo. See the generator described in the repo history; output is committed as
`data/kana.ts`.

## The importer

```bash
npm run import -- kanji  data/raw/kanjidic2.json
npm run import -- vocab  data/raw/jmdict.json
npm run import -- all
```

`scripts/import.ts` upserts by natural key (`kanji.literal`, `vocab.word+reading`) so it is
safe to re-run and to layer on top of the seed. Drop source files in `data/raw/` (gitignored).

### Expected JSON shapes

**Kanji** (`kanjidic2.json`) — an array (or `{ items: [...] }`):

```json
[
  {
    "literal": "水",
    "jlpt": 5,                // 5..1, or "N5", or null
    "strokeCount": 4,
    "grade": 1,               // optional
    "freq": 130,              // optional newspaper frequency rank
    "meanings": ["water"],
    "on": ["スイ"],
    "kun": ["みず"]
  }
]
```

**Vocabulary** (`jmdict.json`):

```json
[
  {
    "word": "水曜日",
    "reading": "すいようび",
    "jlpt": 5,
    "freq": 2100,             // optional
    "pos": ["NOUN"],          // mapped to the PartOfSpeech enum; unknowns dropped
    "meanings": ["Wednesday"]
  }
]
```

`normalizeJlpt()` accepts the modern 5→N5 numbering, the older 4→1 scale (best-effort), or
explicit `"N5"` strings.

## Sourcing canonical datasets

The standard, well-maintained open sources (convert XML→the JSON above once, then import):

- **KANJIDIC2** (kanji: meanings, readings, stroke counts, grade, frequency) — EDRDG.
- **kanji-data** (per-kanji JLPT level, N5–N1) — `davidluzgouveia/kanji-data` (jepang.org),
  read from the `kanji-data` npm package. This is the authority for JLPT tags:
  79 / 166 / 367 / 367 / 1232 kanji = 2,211 on the syllabus. `fetch-datasets.ts` merges
  these onto the KANJIDIC2 records; a kanji not on a list stays untagged (never guessed).
- **JMdict** (vocabulary: readings, senses, parts of speech) — EDRDG.
- **Tatoeba** (example sentences, many with audio) — CC-BY.
- **KanjiVG** (stroke-order SVG paths) — feeds `Kanji.strokeData` to unlock animated
  stroke-order playback and per-stroke verification in the writing pad.

> Licensing: KANJIDIC2 and JMdict are distributed by the EDRDG under their license
> (attribution + share-alike terms); Tatoeba is CC-BY; KanjiVG is CC-BY-SA. Review and
> comply before redistribution. None are bundled in this repo.

## How the graph is wired

The seed (and, for relational fields, future importer passes) builds edges in dependency
order:

1. Radicals → map `literal → id`.
2. Kanji → readings + radical links; second pass for `KanjiSimilar`.
3. Vocabulary → `VocabularyKanji` links to existing kanji nodes.
4. Grammar → second pass for `GrammarRelation`.
5. Sentences → `SentenceVocabulary` + `SentenceGrammar` links.

Edges are only created when both endpoints exist, so partial datasets import cleanly and
links fill in as coverage grows.
