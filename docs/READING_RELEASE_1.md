# Reading Release 1 — exam-true N5–N3 with saved progress

Implementation summary for `docs/READING_AUDIT_AND_SPEC.md` §7, release R1.
The requirement-to-file map is in `docs/READING_CHECKLIST.md`, with the
ambiguities and the decisions taken.

## Release gate

| Gate (spec §7, R1) | Status | Evidence |
| --- | --- | --- |
| N5–N3 pass the validator | Met | `npm run reading:validate` → `contract: clean` (warnings only, listed below) |
| A learner completes a timed N3 mock end to end with saved results | Met | `mock.integration.test.ts` "runs a timed N3 mock end to end with saved results (release gate R1)"; `corpus.integration.test.ts` runs every N3 section |
| Answer positions balanced | Met | validator `level.balance` (no position above 35% per level); every option order is also shuffled per question on the server |
| No English in questions | Met | validator `question.japanese`; `pack.test.ts` "asks every question in Japanese…" |
| ≥ 4 mock sections' worth per level | Met for content | 4 complete sections each at N5, N4, N3 (`pack.test.ts` release-gate tests) |
| Release mode (`--release`) | **Not met — by design** | 134 `review.pending` errors: no passage has been signed off by a person. See "Editorial gaps". |

Scored mocks open only for signed-off passages. Until an editor signs them
off, every passage is practisable with a "Draft — not yet reviewed" label,
and mocks run only as unscored previews when `READING_PREVIEW_DRAFTS=true`.
No sign-off has been recorded on anyone's behalf.

## What shipped

- **Data model** (`prisma/migrations/20261007120000_reading_rebuild/`):
  passages with text segments (annotated text, plain text, translation;
  JSON only for 情報検索 tables), underline and proof anchors, glossary rows
  linked to Vocabulary, word tokens, grammar tags, and questions as
  Exercise/Question/Answer rows with per-option feedback, a question-type tag
  and proof spans. Attempts, per-item answers and mock sections are their own
  tables with ownership, idempotency keys `(userId, clientKey)` and
  `onDelete: Restrict` on learner history.
- **Importer** (`npm run reading:import`, admin route, seed): validates
  first, idempotent (content hash per passage), retires removed questions and
  archives removed passages instead of deleting, writes an audit log.
- **Old Reading Room**: the 112 grammar-drill "短文" are re-homed unchanged
  to Study › "Grammar in context" (`context-practice`); 48 format samples and
  3 seed starters are archived. Old `/reading/<slug>` links redirect
  (`src/lib/reading/content/reconciliation.ts`, 163 entries, all logged).
- **Reader**: Study mode (furigana on every kanji with a toggle,
  per-paragraph translation, glossary, tap-a-word lookup with "add to
  review", keyboard word list) and Exam mode (JLPT furigana policy — readings
  only for kanji above the level — no translations or glossary, a pausable
  and extendable timer with exam pace, answers checked at the end, then the
  Study view with feedback on every option and the proving sentence
  highlighted). 情報検索 material is a semantic table.
- **Mock sections**: assembled from signed-off passages to the real format
  mix and question counts, timed to the level's reading share of the section
  (N5 27 · N4 39 · N3 53 min), answers saved as you go, graded once on the
  server at hand-in, scored per format.
- **`/reading` dashboard**: level selector, resume card with one next action,
  per-format progress (done, accuracy, median 字/分), weak formats (max three,
  hidden until there is enough evidence), mock sections, and the library with
  format / question-type / status filters. Cards show a reading purpose, never
  a grammar inventory.
- **Validator** (`npm run reading:validate [--release]`) and content-lint test
  (`src/lib/reading/content/pack.test.ts`): length bands, question counts,
  Japanese-only questions, four options with one answer, feedback on every
  option, proof spans, question order, answer balance, kanji readings,
  above-level vocabulary without a gloss, table schema, near-duplicate texts,
  counter and weekday readings, stale word boundaries, mock composition, and
  sign-off in release mode.

## Content (N5–N3)

All passages are original AI drafts with provenance (`source.kind: "ai-draft"`,
"not adapted from any published test or textbook").

| Level | Passages | 短文 | 中文 | 長文 | 情報検索 | Questions | Characters | Complete mock sections (target) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| N5 | 16 | 8 | 4 | — | 4 | 20 | 2,433 | 4 (≥ 4) |
| N4 | 20 | 12 | 4 | — | 4 | 32 | 4,320 | 4 (≥ 4) |
| N3 | 32 | 16 | 8 | 4 | 4 | 64 | 8,865 | 4 (≥ 4) |

Every passage is inside its length band (target ±20%): N5 短文 64–96, 中文 and
情報検索 200–300; N4 短文 80–240, 中文 360–540, 情報検索 320–480; N3 短文
120–240, 中文 280–420, 長文 440–660, 情報検索 480–720.

N5/N4 texts are written with spaces between phrases, as the test booklets
are, and use only grammar this app files at or below the level (for example
no 〜ので, 〜てみる, 〜ておく or 〜たら at N5).

## Migrations

- `20261007120000_reading_rebuild` (adds the reading tables, enums,
  `Exercise.readingPassageId` and `Question.readingType`, with indexes).
- Rollback: `prisma/rollbacks/20261007120000_reading_rebuild.down.sql`
  (drops reading data; take a dump first; optional statements reverse the
  drill re-homing).

## Tests run (2026-10-07)

| Command | Result |
| --- | --- |
| `npm run typecheck` | pass |
| `npm run lint` (plus `eslint scripts/reading-*.ts`) | pass, no warnings |
| `npm test` with `GRAMMAR_IT_DATABASE_URL` set (unit, integration, UI) | 44 files, 354 tests passed — 22 files / 159 tests are Reading |
| `npm run reading:validate` | `contract: clean`, 148 warnings |
| `npm run reading:validate -- --release` | 134 errors, all `review.pending` (expected) |
| `npm run build` | pass |

Reading tests: unit (standards, annotation, render, scoring, timer, progress,
anchors, counters, kana word finding, levels, visibility, validator, content
lint + release-gate volume), integration on a scratch Postgres (import and
reconciliation, the learner loop — attempt → grade → progress, refused
unauthenticated, malformed and cross-user writes — mock sections, the full
N5–N1 corpus, and a server-render smoke of every Reading page), and UI
(jsdom + axe: keyboard-only exam, timer pause/extend, live regions, reduced
motion). Grammar, vocabulary, review and Study suites ran in the same pass as
the regression check.

The test environment in this workspace could not download Prisma's native
engine, so the integration suites ran on PostgreSQL 18 through Prisma's WASM
engine with the `pg` adapter. Run them once on your machine with the native
engine: `GRAMMAR_IT_DATABASE_URL=postgresql://…/scratch npm test`.

## Validator warnings (for the editor)

The 148 warnings do not block import. They are:

- `vocab.unlisted` — words missing from the local copy of the JLPT list
  (6,215 of 8,385 words), mostly names, compounds and loanwords. Check the
  level by hand.
- `vocab.unresolved` — N5/N4 kana phrases with no listed word (names such as
  ゆうこ, set phrases such as ありがとうございました). They get no lookup.
- `reading.check` — 34 readings where the analyzer disagrees with the text.
  Each was checked while writing (for example 洗面所 せんめんじょ, 一部屋
  ひとへや, 料理人 りょうりにん, 弾く ひく, 描く かく); the analyzer is wrong in
  every case, but a person should confirm.
- `kanji.density` — one N2 short text with many above-level kanji.

## Deploy

1. `npm install` (adds the dev-only `kuromoji` and `@types/kuromoji`; the app
   never loads them at runtime).
2. `npx prisma migrate deploy`, then `npx prisma generate`.
3. `npm run reading:import` (or `npm run db:seed` on a fresh database).
   Use `-- --dry-run` first to see what will change.
4. After an editor signs passages off (`npm run reading:signoff -- --by "Name" …`),
   run `npm run reading:import` again to publish them.

## Rollback

1. `pg_dump "$DATABASE_URL" > before-reading-rollback.sql`.
2. `psql "$DATABASE_URL" -f prisma/rollbacks/20261007120000_reading_rebuild.down.sql`
   (optionally with the statements at its end that move the drills back).
3. `DELETE FROM "_prisma_migrations" WHERE migration_name = '20261007120000_reading_rebuild';`
4. Redeploy the previous build and its `prisma/schema.prisma`.

## Editorial gaps (honest status)

- **No passage has been reviewed by a person.** 0 of 134 are signed off, so
  no mock is scored yet. Sign-off must reflect real human review
  (`npm run reading:signoff -- --by "Name" <slugs> | --level N3 | --mock N3:1`);
  the script refuses to run without `--by` and validates first.
- The furigana of N2/N1 texts was produced by the analyzer and then corrected
  by hand (see `docs/READING_CHECKLIST.md`, decision 15). An editor should
  read every reading during sign-off.
- Answer explanations and per-option feedback are in English by decision 9;
  an editor should check that each wrong option is wrong for the stated reason.
- Volume: the release gates (four mock sections per level) are met, but the
  audit's longer-term aim — enough text for 3–5 mock sections plus separate
  practice sets — would need roughly twice the current N5–N3 volume.
- Not verified in a real browser in this workspace: the Reading pages were
  rendered on the server in tests and exercised with jsdom + axe, but a manual
  pass in Safari/Chrome (including VoiceOver and 200% zoom) is still to do.
