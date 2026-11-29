# Grammar Release 1 — N5 learner loop

> This release note describes the original PostgreSQL implementation. The
> running app now uses Firestore; see [Firestore cutover](FIRESTORE_CUTOVER.md).

Implementation summary for `docs/GRAMMAR_PRODUCT_SPEC.md` Release 1.

## What shipped

- **Grammar home** (`/grammar`): resume card with one next action (due grammar
  reviews → continue → start next track → exit check), level selector with
  progress, the eight N5 track cards, weak areas (max three, hidden until
  there is evidence), exit-check status, and the reference browser (level,
  category, form, register, learning state, search).
- **Track page** (`/grammar/tracks/[track]`): outcome, prerequisites,
  duration, ordered lessons with each point's state in words (Not started /
  Learning / Ready to review / Retained), progress meter, final track review.
  Track 8 adds mixed application (16 items) and the 24-item exit check.
- **Point page** (`/grammar/[slug]`) in the spec's exact order: pattern and
  meaning → formation (with linked forms) → meaning, register, restrictions →
  examples (ruby furigana, highlighted target, optional audio, translation
  reveal) → contrast and prerequisite cards → check → add to review / state /
  tutor → next steps, source and revision. Merged slugs redirect.
- **Practice**: multiple choice, controlled cloze, matching (native selects)
  and guided sentence order. Graded on the server; feedback on every option,
  including distractors; never colour alone; full keyboard support.
- **Review**: grammar cards in the shared queue — front = pattern, back =
  meaning + formation + a concise example. No placeholder cards.
  `/review?only=grammar` reviews grammar alone.
- **Progress from evidence only**: a point is *Ready to review* after
  recognition, guided production and (when it has one) the contrast are
  answered correctly; *complete* when the check is passed and the learner adds
  it to review or deliberately skips it; *Retained* at a 21-day interval.
- **Exit check**: 80% overall and every critical contrast (は/が, に/で,
  ある/いる, てもいい/てはいけない) correct; the latest answer to each item counts.
- **Study**: the old "Grammar N of M" lessons (arbitrary chunks of six) are
  archived. N5's grammar unit links to the tracks; N4–N1 link to the
  reference (decision: reference-only until their release).

## Editorial status — read this first

All 69 N5 points, 284 point practice items, 16 mixed items and 24 exit-check
items are **AI drafts (Claude), awaiting your sign-off** — the option you chose.
Nothing is presented to learners as editorial truth until a named person
approves it:

| State | What a learner sees |
| --- | --- |
| Signed off | Everything, no label |
| Unreviewed, was already live (58 points) | Pattern, meaning, formation, "Draft — in editorial review" label. No explanation, examples, practice, review cards or tracks |
| Unreviewed, new (11 points) | Hidden |
| `GRAMMAR_PREVIEW_DRAFTS=true` (editor's machine) | Everything, labelled "Draft preview" |
| Legacy N4–N1 | Unchanged reference notes, labelled "Not yet editorially reviewed" |

### Sign-off workflow

1. Set `GRAMMAR_PREVIEW_DRAFTS=true` in `.env`, restart `npm run dev`, and
   read each point (and its practice) in the app.
2. Fix anything in `src/lib/grammar/content/n5/*.ts`; run
   `npm run grammar:validate` after edits.
3. Record approval: `npm run grammar:signoff -- --by "Your Name" --track n5-sentence-frame`
   (or list slugs). A sign-off pins the point's content hash — any later edit
   sends it back to review automatically.
4. Decide the 21 proposed level moves:
   `npm run grammar:signoff -- --by "Your Name" --approve n5-shi --reject n5-とき`.
   To keep a point at N5, change its reconciliation entry to `keep` and author it.
5. `npm run grammar:import` publishes what is signed off.
6. `npm run grammar:validate -- --release` passes only when every point is
   signed off and every proposal decided. `npm run grammar:signoff -- --status`
   shows what is left.

## Deploy, seed and rollback

```bash
npm install                      # new dev deps: testing-library, jsdom, axe-core
npx prisma migrate deploy        # 20261006120000_grammar_learning_system
npx prisma generate
npm run grammar:validate         # must print "contract: clean"
npm run grammar:import           # idempotent; safe to re-run
```

`npm run db:seed` now imports the packs and links Study automatically.
`POST /api/admin/grammar-import` does the same over HTTP.

**Admin import routes** (`/api/admin/*`) are closed unless `ADMIN_IMPORT_TOKEN`
(16+ characters) is set in `.env`; every request must send it and come from an
EDITOR/ADMIN account:

```bash
curl -X POST -H "Authorization: Bearer $ADMIN_IMPORT_TOKEN" http://localhost:3000/api/admin/import-listening
```

**Rollback** (data loss for grammar attempts, practice items and review
stamps; grammar points, examples, relations, tags and review cards stay):

```bash
pg_dump "$DATABASE_URL" > before-rollback.sql
psql "$DATABASE_URL" -f prisma/rollbacks/20261006120000_grammar_learning_system.down.sql
# then delete the _prisma_migrations row and restore the previous schema.prisma
```

The importer itself never deletes learner data: merged points are ARCHIVED
(audited, review cards re-pointed or suspended); removed practice items are
detached, keeping attempt history; Study chunk lessons are archived, not deleted.

## Migration `20261006120000_grammar_learning_system`

- `Grammar`: `register`, `restrictions[]`, `frequencyBand`, `source`,
  `sourceUrl`, `revisedAt`, `contentHash`, `reviewedBy`, `reviewedAt`
  (existing `status`/`version` reused as editorial status and revision).
- `GrammarRelation.note` required (NULLs backfilled with `''` first).
- `GrammarTag.isPrimary`; `SentenceGrammar.highlight`, `orderIndex`;
  `Unit.titleJa`, `prerequisites`; `Exercise.grammarId`, `stage`,
  `contrastRelationId`; `Answer.feedback`; new `GrammarAttempt` table.
- Verified on PostgreSQL 18: applies on the full chain, backfill works,
  rollback works, re-apply works; all 47 models / 388 fields match the schema.

## Changed files

- Schema and data: `prisma/schema.prisma`, the migration, `prisma/rollbacks/…`,
  `prisma/seed.ts`.
- Content: `src/lib/grammar/content/**` (pack, tracks, reconciliation log,
  critical contrasts, live snapshot, review ledger).
- Domain: `src/lib/grammar/` — `contract`, `taxonomy`, `furigana`, `hash`,
  `validate`, `progress`, `practice`, `review-plan`, `visibility`, `import`,
  `queries`.
- Actions: `src/lib/actions/grammar.ts` (`setGrammarReview`, `submitGrammarAttempt`).
- UI: `src/components/grammar/*`, `src/app/grammar/**`, `ReviewSession.tsx`,
  `src/app/review/page.tsx`, `globals.css`.
- Wiring: `src/lib/content/queries.ts` (due cards), `curriculum.ts` (Study
  excludes track courses), `src/lib/review/cards.ts`, `src/lib/llm/grounding.ts`
  (tutor grounds only on content a learner may see).
- Scripts: `grammar:validate`, `grammar:import`, `grammar:signoff`; legacy
  `import:grammar` and `/api/admin/import-grammar` now skip pack-managed points.
- Tests: `*.test.ts(x)` beside each module, `src/test/`.

## Tests run

| Suite | Result |
| --- | --- |
| Unit (validator, taxonomy, relation direction, progress, grading, review plan, review cards incl. kana/kanji/vocab regression, furigana, visibility, content lint over the real pack) | pass |
| Integration on real PostgreSQL 18 — importer (7) and learner loop (11): learn → practise → save → review → mastery; unauthenticated mutations fail safely; learners only touch their own rows; drafts refused; forged input refused; a full track completed; exit-check pass/fail | 18 / 18 pass |
| UI with jsdom + axe (keyboard-only practice, focus management, error/empty states, live regions, reduced motion, review card) | 20 / 20 pass |
| `tsc --noEmit`, `next build` with ESLint | clean (one pre-existing KanaWriter warning) |
| Server render of every grammar route against a real database, preview on and off | all render; redirects and 404s correct |

Integration suites run only against a scratch database:
`GRAMMAR_IT_DATABASE_URL=postgresql://…/jplearn_test npm test` (the name must
contain "test" or "scratch"; the suites truncate tables).

## Known gaps — surfaced, not invented

- **Sign-off pending** for all 69 N5 points; **21 reclassification proposals**
  (e.g. から "because", し, すぎる, ながら, なければならない → N4) await a decision.
  Until then they stay live at N5 but outside the tracks.
- The spec's "33 N5" is the upstream file's count; the live database had 81.
  Reconciliation: 58 kept, 11 added, 2 merged (n5-cha-ikenai, n5-てもいいですか),
  21 proposed for N4/N3.
- Explanations and feedback quote Japanese without furigana; examples, prompts
  and options always have it.
- Grammar examples use the browser's speech voice; no recorded audio yet.
- Notes on grammar points are not part of this release.
- N4–N1 relations carry no notes yet; 5 legacy guide relations point at points
  that don't exist (kara-because→node-because, tsumori→yotei,
  causative→causative-passive, noni-although→keredomo, hazu→wake).
- Auth is still the single demo account (pre-existing). The admin routes'
  token check holds regardless, but per-user roles need real sign-in.
- Still to verify by hand in a real browser: 200% zoom, mobile width, screen
  reader announcements, high-contrast mode.
