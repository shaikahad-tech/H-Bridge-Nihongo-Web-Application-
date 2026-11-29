# Speaking Release 1 — exam-shaped speaking N5–N3, shadowing, Listening fixes

Implementation summary for `docs/SPEAKING_AUDIT_AND_SPEC.md` §4, slice S1.
The requirement-to-file map and the decisions taken are in
`docs/SPEAKING_CHECKLIST.md`.

## Release gate

| Gate (spec §4, S1) | Status | Evidence |
| --- | --- | --- |
| N5–N3 S1 kinds pass the validator | Met | `npm run speaking:validate` → `contract: clean` (warnings only — see "Warnings") |
| Volume: quick response, what-to-say and shadowing at target | Met | `pack.test.ts` release-gate tests; table below |
| Japanese prompts | Met | every cue, situation and option is Japanese with bracket furigana; English appears only as an optional gloss |
| Answer positions balanced | Met | validator `level.balance` (≤ 40% per position, per level and kind); options are also shuffled per learner on the server (`getSpeakingItem`) |
| Shadowing works with generated audio and with the browser voice | Met in code, **not browser-tested** | `ShadowingPlayer` uses `/audio/...` MP3s when present, else `speechSynthesis`; unit tests cover both paths. No MP3s are generated yet. |
| Listening: Japanese prompts and choices, balanced positions, saved attempts | Met | `listening.integration.test.ts`, `ListeningExercise.test.tsx`; 184 exercises / 200 questions rebuilt |
| Release mode (`--release --slices 1`) | **Not met — by design** | 769 `review.pending` errors and nothing else: no item has been signed off by a person. |

No sign-off has been recorded on anyone's behalf (`review-ledger.json` is
empty). Until an editor signs items off, every item is practisable with a
"Draft" label and does not count towards "comfortable" or Can-do coverage
(unless `SPEAKING_PREVIEW_DRAFTS=true` on an editor's machine).

## What shipped

- **Data model** (`prisma/migrations/20261013120000_speaking/`, rollback in
  `prisma/rollbacks/20261013120000_speaking.down.sql`): speaking items, lines,
  model answers, exam-shaped choices with opaque ids, glossary linked to
  Vocabulary, attempts (no audio — only self-rating, choice, timings, whether
  a recording was made, keyword coverage), idempotency key
  `(userId, clientKey)`; `ListeningAttempt`; `ReviewItem.speakingItemId`.
- **Importer** (`npm run speaking:import [--dry-run] [--force]`, the seed,
  `POST /api/admin/import-speaking`): validates first, skips unchanged items
  by content hash, archives removed items (never deletes learner history),
  writes audit entries.
- **Player** (`/speaking/[slug]`): listen → say → compare with the model →
  self-rate (understood · natural · register · speed). Works with no
  microphone; recording is on-device (IndexedDB) and the microphone is asked
  for only on Record. Exam options are revealed after speaking and graded on
  the server.
- **Shadowing player**: 0.8× / 1.0× / 1.2×, overlap (speak along) or
  repeat (speak after), one line or an A–B stretch on a loop, record and
  compare.
- **`/speaking` dashboard**: level, resume, progress per kind, Can-do
  coverage, weak areas (only with enough rated attempts), filtered library.
- **Review**: spoken phrases join the shared review queue (`?only=speaking`).
- **Listening fixes**: Japanese prompts and choices with furigana
  (`scripts/listening_ja.py`, `scripts/build-listening.py`), seeded per-learner
  option order, server-graded `submitListeningAttempt` with saved attempts and
  "last result" on revisit.

## Content (S1 kinds)

Original AI drafts with provenance (`source.kind: "ai-draft"`, "not adapted
from any published test or textbook").

| Level | Quick response (即時応答) | What do you say? (発話表現) | Shadowing sets / unique lines |
| --- | --- | --- | --- |
| N5 | 120 (target 120) | 80 (80) | 61 / 427 (300) |
| N4 | 120 (120) | 80 (80) | 63 / 466 (300) |
| N3 | 120 (120) | 60 (60) | 65 / 473 (300) |

N2 and N1 quick response and N2/N1 verbal expression belong to S2 (see
`SPEAKING_RELEASE_2.md`). Shadowing lines are reused from the app's Listening
scripts and from the speaking model answers and role-play paths
(`npm run speaking:shadowing`); lines with Latin letters or longer than the
level's limit are left out.

N5/N4 Japanese is written with spaces between phrases; every kanji carries
a bracket reading. Words above the level are glossed (auto-glossed from the
JLPT list with a curated meanings table, `scripts/lib/gloss-meanings.ts`,
then reviewed by hand during authoring).

## Commands (all green on 2026-10-13, sandbox Postgres 18)

```
npx tsc --noEmit                         # clean
npm run lint                             # no warnings or errors
npx vitest run                           # 49 files, 416 tests passed (integration suites skipped)
vitest (integration config, scratch DB)  # 61 files, 531 tests passed
npm run speaking:validate                # contract: clean, 1,465 warnings
npm run speaking:validate -- --release --slices 1   # 769 errors, all review.pending
npm run reading:validate                 # contract: clean
npx next build                           # compiled; /speaking and /speaking/[slug] built
```

## Warnings (not errors)

- `vocab.unlisted` (918) and `vocab.unresolved` (296): words not on the
  community JLPT list, or kana phrases the analyzer could not match to a word.
  Each needs a human glance at its level; none are blocking.
- `reading.check` (217): readings the morphological analyzer disagrees with
  (mostly correct authored readings such as 何[なん]時[じ], 一人[ひとり]).
  An editor should confirm each.
- `situation.question` (4 N5 items) and `text.spacing` (7 drill cues): style
  nits left for the editor.

## Editorial gaps (honest status)

1. **No sign-offs.** 0 of 769 S1 items are signed off. The release gate fails
   on that alone. Sign off with `npm run speaking:signoff -- --by "Name"
   <slugs>` after reading each item.
2. **No model audio.** No MP3s were generated in this environment.
   `npm run speaking:audio-lines` lists the lines;
   `scripts/generate-speaking-audio.py` produces them (see `scripts/AUDIO.md`).
   Until then the browser's Japanese voice is used.
3. **Not browser-tested.** Components are covered by jsdom + axe tests and a
   server-render smoke test of every kind at every level, but nobody has used
   the microphone, recorder or shadowing player in a real browser yet.
4. **Readings to confirm** (see warnings). The authoring pass fixed known
   analyzer slips (e.g. 一週間 → いっしゅうかん, 長い間 → あいだ), but the
   remaining 217 flags need a person.

## To deploy on an existing database

Do **not** run `db:seed` on a database that already has users. Instead:

```
npx prisma migrate deploy
npm run listening:build && npm run listening:import
npm run speaking:import
```
