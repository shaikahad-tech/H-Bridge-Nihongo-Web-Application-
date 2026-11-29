# Speaking Release 3 — pronunciation, pitch accent, recognition, pitch trace

Implementation summary for `docs/SPEAKING_AUDIT_AND_SPEC.md` §4, slice S3.
See `SPEAKING_RELEASE_1.md` and `_2.md` for the rest of the section.

## Release gate

| Gate (spec §4, S3) | Status | Evidence |
| --- | --- | --- |
| Pitch data attributed and licence-checked | Met for the importer; **no data imported** | Kanjium licence checked against the repository README/LICENSE (CC BY-SA 4.0, 2026-10-13); attribution in `docs/SOURCES.md` and on every vocabulary page that shows a pitch value |
| Recognition is opt-in and every exercise works without it | Met in code, **not browser-tested** | off by default; keyword coverage only, never a grade (`recognition.ts`, `useRecognition`); every player test runs without it |
| Pronunciation volume at target | Met | N5 8 · N4 8 · N3 6 · N2 4 · N1 4 (`pack.test.ts`) |
| Release mode (`--release --slices 3`) | **Not met — by design** | 30 `review.pending` errors and nothing else: no sign-offs. |

## What shipped

- **Pronunciation track** (`src/lib/speaking/content/shared/pronunciation.ts`,
  30 items, 4–5 minimal pairs each): vowel length, counting beats (small
  ゃゅょ), the small っ, ん as a full beat, devoicing (N4), and pitch accent —
  two-beat nouns, one-beat words, verbs, い-adjectives, three-way はし, and
  accents that only show on the following が/を (N2/N1). The player shows a
  mora-by-mora accent diagram for pitch items, plays both words, and records
  each for comparison.
- **On-device pitch trace** (`pitch-trace.ts`, `PitchTrace.tsx`): an
  autocorrelation F0 trace of the learner's recording next to the model's,
  in semitones — a picture to compare by eye, never a score. Audio never
  leaves the device.
- **Optional recognition** (`recognition.ts`, `useRecognition`): when the
  learner turns it on, the browser's speech service (which may send audio to
  the browser vendor — the toggle says so) transcribes the attempt and the
  app counts which keywords were heard. Only the count is stored.
- **Pitch-accent importer** (`npm run pitch:import -- path/to/accents.txt
  [--dry-run]`, `scripts/import-pitch.ts`, `src/lib/language/pitch-data.ts`):
  parses Kanjium's `accents.txt` and fills `Vocabulary.pitchAccent` where word
  and reading match. Idempotent, batched, one audit entry per run that
  changes anything. Unit tests (`pitch-data.test.ts`) and an integration test
  against Postgres (`pronunciation.integration.test.ts`).
- **Vocabulary page**: shows "pitch: no drop" or "pitch drop after mora n"
  with the Kanjium attribution line beneath.

## Content

| Level | Items | Focus |
| --- | --- | --- |
| N5 | 8 | length ×2, っ ×2, ん, pitch ×3 |
| N4 | 8 | length, っ, ん, devoicing, pitch ×4 |
| N3 | 6 | length, っ, ん, pitch ×3 |
| N2 | 4 | length, っ, pitch ×2 |
| N1 | 4 | length, っ, ん, pitch |

## Editorial gaps (honest status)

1. **No sign-offs** — 0 of 30 pronunciation items.
2. **Accent values are authored, not sourced.** The 30 items carry
   Tokyo-standard accents written by the author (AI draft), e.g. 雨1/飴0,
   箸1/橋2/端0, 神1/紙2, 鮭1/酒0. They must be checked against a pitch
   dictionary (NHK or OJAD) before sign-off; minority variants are not shown.
3. **No pitch data imported.** Kanjium's `accents.txt` is not in the repo
   and has not been run through the importer. The parser handles the
   documented formats (`word⇥reading⇥0`, `1,0`, `(名)0,(副)3`) but has not
   been run on the real file — do a `--dry-run` first and check the counts.
4. **Devoicing** has one item (N4). Whether a vowel is whispered varies by
   speaker and speed; the tip says "in Tokyo speech" and the item should be
   reviewed by a phonetics-aware editor.
5. **Not browser-tested**: microphone, recorder, pitch trace on real
   recordings, and recognition in Chrome/Safari all need a manual pass.
6. **No model audio**: pronunciation pairs fall back to the browser voice,
   which does not reliably reproduce pitch accent. Generated MP3s (or human
   recordings) are needed before pitch items are useful for listening.

## To deploy on an existing database

```
npx prisma migrate deploy
npm run speaking:import
# optional, on the developer's machine, after downloading accents.txt:
npm run pitch:import -- path/to/accents.txt --dry-run
npm run pitch:import -- path/to/accents.txt
```
