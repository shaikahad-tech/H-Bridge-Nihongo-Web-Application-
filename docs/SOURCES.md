# Vocabulary Data Sources & Licensing

## The JLPT limitation (Phase 2, step 5)

Since 2010 the Japan Foundation / JEES **do not publish an official JLPT vocabulary
list**. Every "JLPT N5–N1 vocabulary list" in circulation is a community reconstruction.
**Nothing in this app is claimed to be officially endorsed by the JLPT.** Where sources
disagree on a word's level, the disagreement is preserved (`Vocabulary.jlptSources`,
`jlptConflict`) rather than resolved by guessing (steps 9, 30).

## Sources evaluated

| Source | URL | Coverage | Levels | ~Entries | Format | License | Redistribute? | Attribution | Commercial | Reliability |
| --- | --- | --- | --- | ---: | --- | --- | --- | --- | --- | --- |
| **JLPT Vocab API / `wkei`** | github.com/wkei/jlpt-vocab-api · jlpt-vocab-api.vercel.app | JLPT vocab | N5–N1 | 8,385 | JSON (per-level + API) | Code MIT; **data derives from tanos (CC-BY)** | Yes, w/ attribution | **日本語NET / J. Waller** | Yes | High — the community-standard list |
| **tanos.co.uk (Jonathan Waller)** | tanos.co.uk/jlpt | JLPT vocab/kanji/grammar | N5–N1 | ~8,000 | HTML/CSV | **CC-BY** | Yes, w/ attribution | Jonathan Waller | Yes | High — the origin of most JLPT lists |
| **JMdict (EDRDG)** | edrdg.org/jmdict | Full JP↔EN dictionary | (no JLPT field) | ~200k | XML | **CC-BY-SA 4.0** | Yes, w/ attribution + share-alike | EDRDG | Yes | Very high — canonical dictionary |
| **KANJIDIC2 (EDRDG)** | edrdg.org/kanjidic | Kanji | — | 13,108 | XML | **CC-BY-SA 4.0** | Yes | EDRDG | Yes | Very high |
| **kanji-data (davidluzgouveia)** | github.com/davidluzgouveia/kanji-data | Kanji JLPT levels | N5–N1 | 2,211 | JSON | per repo (open) | Yes | davidluzgouveia / 日本語NET | Yes | High |
| **Tatoeba** | tatoeba.org | Example sentences | — | millions | CSV/API | **CC-BY 2.0 FR** | Yes, w/ attribution | Tatoeba | Yes | Medium (crowd-sourced) — optional enrichment |

## Source strategy (step 8)

- **Primary JLPT classification:** the tanos-derived JLPT Vocab API (`wkei`), fetched
  per-level from its GitHub JSON. This is the community-standard "complete" JLPT vocab.
- **Enrichment / validation:** JMdict (already imported, ~200k) supplies parts of speech,
  alternate readings, and richer glosses by matching on word+reading.
- **Conflict handling:** if a second source classifies an existing word at a different
  level, both classifications are stored in `jlptSources` and `jlptConflict = true`.
  The primary `jlpt` field keeps the easier (lower-numbered N5 > N1) level, and conflicting
  rows are surfaced by `scripts/vocab-audit.ts` for manual review — never silently merged.
- **Uncertainty:** words present on a JLPT list but absent from JMdict are inserted with
  `source = ["jlpt-vocab-api"]` and `needsReview = true` so their POS/readings can be
  confirmed later.

## Licensing conclusion (steps 7, 79, 91)

All sources above permit redistribution of derivative databases **with attribution** (JMdict
and KANJIDIC2 additionally require share-alike; tanos and Tatoeba require attribution).
The app attributes 日本語NET / Jonathan Waller (JLPT lists), EDRDG (JMdict, KANJIDIC2), and
Tatoeba (sentences) in-repo and in the UI footer of the relevant sections. No source used
here forbids redistribution or commercial use, so the integration is license-clean.

> Note: the large binary Anki decks in the `wkei` repo are themselves derived from tanos;
> we use only the plain-text per-level JSON (`data-source/db/n*.json`), which carries the
> same CC-BY provenance.

## Pitch accent (Speaking S3)

No pitch-accent data ships with the app (`docs/SPEAKING_CHECKLIST.md` decision 10).

| Source | URL | What it gives | License | Attribution required |
| --- | --- | --- | --- | --- |
| **Kanjium (Uros O.)** — `data/source_files/raw/accents.txt` | github.com/mifunetoshiro/kanjium | Accent mora positions for about 124,000 words | **CC BY-SA 4.0** (checked against the repository README and LICENSE.txt, 2026-10-13) | Yes |

- `npm run pitch:import -- path/to/accents.txt` (scripts/import-pitch.ts) fills
  `Vocabulary.pitchAccent` on the developer's machine where word and reading
  match. It is idempotent and writes a `vocabulary.pitch_import` audit entry.
- **Attribution** (as the Kanjium README asks) is shown on every vocabulary
  page that displays a pitch value (src/app/vocabulary/[id]/page.tsx). The README's suggested wording: *"The pitch accent notation,
  verb particle data, phonetics, homonyms and other additions or
  modifications to EDICT, KANJIDIC or KRADFILE were provided by Uros O.
  through his free database."* Kanjium itself builds on EDRDG data (EDICT,
  KANJIDIC), already attributed above.
- **Share-alike:** the CC BY-SA terms apply to the imported pitch data (and
  any export or dump of the database that contains it), not to the app's
  code.
- The 30 pronunciation items in `src/lib/speaking/content/shared/pronunciation.ts`
  carry accents written by the author (AI draft), not copied from Kanjium.
  They are Tokyo-standard values and need an editor's check against a
  dictionary (e.g. the NHK accent dictionary) before sign-off.
