# Reading (読解) — Audit against the real JLPT, and the master prompt

Audit date: 2026-10-07. Scope: `/reading`, `/reading/[slug]`,
`src/lib/content/reading.ts`, `src/components/reading/PassageReader.tsx`,
`src/components/study/LessonQuiz.tsx`, `src/app/api/admin/import-reading`,
`data/raw/reading-import-*.json` and `scripts/build-reading-*.py`.
Nothing was changed.

## 1. Verdict

**No — finishing the current Reading section does not prepare a learner for
JLPT 読解 at any level from N3 up, and only partly at N5–N4.**

The kanji levels, the format names and the per-question explanations are
right. The rest misses:

- Passages are a fraction of the real length.
- Most "short passages" are grammar drills, not texts.
- Questions are in English.
- 87% of correct answers sit in the same option slot.
- Nothing a learner does is saved.

The **entire** N1 corpus (5,112 characters) is less text than the reading
part of a **single** real N1 exam (about 5,600).

## 2. The real standard (official sources)

Passage lengths and level/format availability come from the JLPT's own
"大問のねらい" documents for each level and its test-composition page. The
question counts are commonly cited approximate targets (小問数の目安); the
JLPT says these vary slightly from one sitting to the next. All questions and
options are written in Japanese, and every item has 4 options.

| Level | 短文 | 中文 | 長文 | 統合理解 | 主張理解 | 情報検索 | Time for vocab/grammar + reading |
| --- | --- | --- | --- | --- | --- | --- | --- |
| N5 | ~80字 | ~250字 | — | — | — | ~250字 | 40 min (grammar + reading) |
| N4 | 100–200字 | ~450字 | — | — | — | ~400字 | 55 min |
| N3 | 150–200字 | ~350字 | ~550字 | — | — | ~600字 | 70 min |
| N2 | ~200字 | ~500字 | — | ~600字 total | ~900字 | ~700字 | 105 min (vocab + grammar + reading) |
| N1 | ~200字 | ~500字 | ~1000字 | ~600字 total | ~1000字 | ~700字 | 110 min |

What each level actually asks:

- **Text types**: N2–N1 中文 are 評論・解説・エッセイ (and N1 長文 includes
  小説). 主張理解 is 社説・評論. 情報検索 is 広告・パンフレット・情報誌・ビジネス文書.
- **Skills tested**: N2/N1 中文 test 因果関係・理由. 長文 tests 概要・筆者の考え.
  主張理解 tests the overall claim. N3 長文 tests 論理の展開. 情報検索 tests
  finding information that meets stated conditions.
- **Writing at N5–N4** is "やさしく書き下ろした" — simplified texts written
  specially for the test.

## 3. What we have (measured from the data files)

| Level | Passages | Characters (all passages) | Questions | Questions entirely in English |
| --- | --- | --- | --- | --- |
| N5 | 21 | 1,846 | 42 | 32 |
| N4 | 26 | 2,349 | 52 | 13 |
| N3 | 31 | 3,321 | 65 | 21 |
| N2 | 41 | 4,146 | 88 | 31 |
| N1 | 41 | 5,112 | 91 | 39 |

Median passage length compared with the official target:

| | 短文 | 中文 | 長文 | 統合 | 主張 | 情報検索 |
| --- | --- | --- | --- | --- | --- | --- |
| N5 | 87 / 80 ✓ | 110 / 250 | — | — | — | 62 / 250 |
| N4 | 82 / 100–200 | 124 / 450 | — | — | — | 94 / 400 |
| N3 | 91 / 150–200 | 124 / 350 | 219 / 550 | — | — | 82 / 600 |
| N2 | 82 / 200 | 141 / 500 | — | 147 / 600 | 179 / 900 | 93 / 700 |
| N1 | 99 / 200 | 141 / 500 | 217 / 1000 | 152 / 600 | 216 / 1000 | 108 / 700 |

Only N5 短文 reaches the target. Every other format has 3 passages per level.

## 4. Findings — worst first

### P0 — this teaches the wrong thing

1. **Most "短文" are grammar drills, not reading.** 112 of the 160
   passages are labelled 短文. They are strings of unrelated example
   sentences, about 5.8 grammar points each.
   - Example (`n1-by-contrast`): 兄は社交的だ。それにひきかえ、弟は内気だ。専門家とはいえ…
   - Their questions ask what a grammar form means ("それにひきかえ signals…").
   - Real 短文 is one coherent text (a notice, memo, email or explanation)
     with one question about its content.
   - They were stamped "短文" after the fact (earlier task "Stamp existing 112
     passages as 短文").
2. **The correct answer is almost always option B.** 294 of 338 answers
   have `answerIndex` 1, including N1 89/91 and N2 78/88. `LessonQuiz`
   never shuffles, so a learner can score ~90% without reading.
3. **Questions are in English.** 136 of 338 are entirely English, and most
   of the rest are English with a Japanese quote. The real test is Japanese
   only, so reading the question is part of the skill. English options also
   let a learner answer by translation logic.
4. **Lengths are 20–50% of the real thing** from N4 up (table above). Reading
   stamina and speed at 500–1,000字 is the main thing separating N2/N1 from
   N3, and it is never trained. The longest passage in the app is 233字;
   N1 長文 is 1,000字.
5. **Nothing is saved.** Answers live in React state and are gone on
   reload. There is no "passages done", no score history, no weak format, no
   resume, and nothing on Home.
   - `LessonQuiz` even says *"this lesson's items are ready for your review
     queue"* — nothing is added anywhere. That statement is false.

### P1 — far from the exam

6. **Furigana on every kanji at every level** (N1: 992 annotated words, 0 bare).
   The real test gives furigana only for kanji above the level. Reading
   level kanji unaided is the skill. The toggle exists, but it defaults to on
   and there is no "exam" furigana policy.
7. **No exam conditions**: no timer, no pacing targets, no "answer then
   check" mode, no mock section. Translations sit one tap away during the
   questions.
8. **情報検索 isn't information retrieval.** These are 60–130字 lists shown
   as prose paragraphs. The real format is a 250–700字 document — a timetable,
   fee table, flyer or form — where the learner has to combine 2–3
   conditions.
   - Example (N5 `n5-joho-class-notice`): 「お金：」 should be 「料金：」, and 「上手な人」
     is an odd label for an advanced class.
9. **統合理解 and 主張理解 are too easy.** A and B are 2-sentence opinions
   with a direct for/against split. The questions are "What do A and B
   disagree about?" with obvious distractors ("School fees", "Class size").
   The real ones need comparison across 600字 and inferring a claim from
   900–1,000字 of argument.
10. **Distractors are weak** ("hurry more", "belongs to no one",
    "indifferent"). Each item has one explanation for the correct answer;
    wrong options get no explanation, unlike the grammar practice.
11. **Question shape doesn't match the format.**
    - Every 短文 has 2 questions (real: 1).
    - 中文 has 2; real is usually 2–3 per text, with question order following the text.
    - There are no 下線部 ("この『それ』は何を指すか"), 筆者の考え, 理由,
      or 指示語 question types, which are the bread and butter of real 中文/長文.
12. **The listing summaries give the answer away.**
    - Cards say "A daily routine in polite present tense: particles,
      て-form sequencing, and 〜てから" — the grammar inventory.
    - They should give a reading purpose ("Read Yuki's email and find out
      when she's free").
13. **The content hasn't been reviewed by a person.** All passages are AI
    authored, with no editorial sign-off or provenance in the data. Grammar
    now requires sign-off; Reading should too.

### P2 — quality and accessibility

14. **Small tap targets.**
    - Quiz options are ~36px tall, the "Show translation" button ~20px,
      and the toggle chips ~32px. All are under the 44px rule.
    - There is no live region when an answer is graded, and the wrong/right
      state relies on faded opacity plus a small grey icon.
15. **Content is stored as JSON blobs.** Questions are JSON inside
    `LessonBlock.payload`, not `Exercise`/`Question`/`Answer` rows. That rules
    out attempts, per-option feedback, analytics or SRS without a migration.
16. **The vocabulary key is too thin.** It has 5 words per passage, isn't
    linked to the dictionary, and has no "add to review". There is no
    tap-to-look-up on words in the text.
17. **No audio.** The listening pipeline (edge-tts) exists but isn't used
    for a "listen while reading" option.
18. **The level page is one long scroll** of up to 41 cards: no filters, no
    "next unread", no sense of where to start.
19. **Untested.** There are no tests for the reading queries, the importer,
    or the quiz. The importer upserts by slug, but nothing validates the
    content (lengths, answer distribution, Japanese-only questions,
    explanations on every option).

## 5. Can it cover N5–N1 if we finish it?

Yes, if four things change.

- **Text**: each level needs enough real-length text for 3–5 full mock
  reading sections plus practice sets. That works out to roughly 3–4× the
  current N5–N4 volume and 6–10× the current N2–N1 volume.
- **Question types**: real question types, written in Japanese, with
  balanced answer positions.
- **Exam mode**: furigana policy, timer and section mocks.
- **Saved progress**: attempts are stored and feed a "weak formats" loop.

The good parts carry over:

- Kanji level control (KANJIDIC-based audits).
- The format ladder.
- The furigana/translation reader.
- The existing explanations.
- Grammar tagging. Keep it, but move the drill content into
  Grammar/Study, where it belongs.

## 6. What would make it better for the learner

- **Two modes per passage.**
  - *Study*: furigana, translations, glossary and listen-along.
  - *Exam*: JLPT furigana policy, no translations, timer, answers checked at the end.
- **A clear path** on `/reading`.
  - "Your level: N3 · next: 中文 3 of 12 · best format: 情報検索 · weakest: 長文".
  - One resume button. A mock section per level when the formats are done.
- **Real 情報検索 layouts**: semantic tables, schedules and forms, readable
  by screen readers.
- **Feedback** on every option, plus "where in the text": highlight the
  sentence that proves the answer after checking.
- **Reading speed** shown per attempt (字/分) against a level target, with
  no pressure messaging.
- **Tap a word** to see reading and meaning, and add it to review — this
  connects Reading to Vocabulary SRS.
- **Weak-format practice**: "You miss 理由 questions in 中文 — 5 short sets
  to practise".

## 7. Master implementation prompt

Copy this into an implementation task. Replace bracketed values only when
deliberately changing scope.

```text
You are rebuilding the Reading (読解) section of the H-Bridge Japanese-learning
app (Next.js 14 App Router + Prisma/PostgreSQL). Treat
docs/READING_AUDIT_AND_SPEC.md as the source of truth; read it fully, then
inspect src/lib/content/reading.ts, src/app/reading/**,
src/components/reading/PassageReader.tsx, src/components/study/LessonQuiz.tsx,
src/app/api/admin/import-reading/route.ts, data/raw/reading-import-*.json,
scripts/build-reading-*.py, scripts/check-reading-levels.py, the grammar
release (src/lib/grammar/** — reuse its patterns: validator, review ledger,
visibility, practice grading, attempts, server actions, tests) and the design
tokens before changing anything.

Objective
Build [RELEASE: default R1 — Exam-true N5–N3 reading with saved progress]
without breaking grammar, vocabulary, kanji, listening, review or Study.
A learner must be able to: pick their level → see the next thing to read →
read a JLPT-shaped passage in Study or Exam mode → answer Japanese-language
questions → get feedback on every option with the proving sentence
highlighted → have the attempt saved → see progress, speed and weak formats →
take a full timed mock reading section for their level.

Real-world standard (must be enforced by a content validator, per level):
- Formats per level: N5/N4 短文・中文・情報検索; N3 adds 長文; N2 短文・中文・
  統合理解・主張理解・情報検索; N1 all six.
- Target length (Japanese characters, excluding readings), tolerance ±20%:
  N5 短文80 中文250 情報250 · N4 短文100–200 中文450 情報400 ·
  N3 短文150–200 中文350 長文550 情報600 · N2 短文200 中文500 統合600(total)
  主張900 情報700 · N1 短文200 中文500 長文1000 統合600(total) 主張1000 情報700.
- Questions per passage: 短文 1; 中文 2–3; 長文 3–4; 統合 2–3; 主張 3–4;
  情報検索 1–2 (N5 1). Question order follows the text.
- Questions and all options in Japanese; exactly 4 options; one correct.
- Correct-answer positions balanced: across any level, no position may hold
  more than 35% of answers; the UI also shuffles deterministically per item.
- Every option has its own feedback; every item names the proving span
  (character offsets or paragraph+sentence index) used for highlighting.
- Question-type tags from a controlled list: 内容一致, 理由・因果, 指示語,
  下線部の意味, 筆者の考え・主張, 比較（統合）, 条件検索, 要旨. Each level
  covers the types its formats require.
- Kanji: keep the existing KANJIDIC level audit; furigana in Exam mode only
  for kanji above the level (JLPT convention); Study mode may annotate all.
- Vocabulary: every word above the level is in the glossary or rewritten.
- 情報検索 materials are structured data (tables, schedules, forms), rendered
  as semantic HTML tables/lists, never as prose paragraphs; items require
  combining at least two conditions from N4 up.
- 統合理解 texts present overlapping but different positions (not simple
  for/against); 主張理解 claims must be inferable, not stated in sentence one.
- Original texts only: no copied JLPT, textbook or published passages.
- Provenance + human sign-off exactly like grammar: content hash, review
  ledger, visibility rules (unreviewed content is draft-labelled and not
  scored in mocks; GRAMMAR-style preview flag READING_PREVIEW_DRAFTS).

Hard requirements
1. Relational content: Passage (or Lesson+typed fields) with level, format,
   text segments (ruby HTML + plain + translation), structured-material JSON
   only for 情報検索 tables (schema-validated), glossary rows linked to
   Vocabulary where possible; questions as Exercise/Question/Answer rows with
   feedback, question-type tag and proof span. Migration + rollback notes.
2. ReadingAttempt (user, passage, mode, started/finished, seconds, chars) and
   per-item answers (reuse GrammarAttempt pattern or a generic attempt table);
   server-side grading; auth + ownership checks; idempotent; no free text.
3. Move the 112 grammar-drill "短文" out of Reading: re-home them as Grammar /
   Study practice (or archive with a reconciliation log). Never delete
   learner data; redirect old slugs.
4. Two reading modes. Study: furigana toggle, per-paragraph translation,
   glossary, tap-a-word lookup + add to review, optional TTS listen-along.
   Exam: JLPT furigana policy, no translations or glossary, per-format
   timer with pacing guidance, answers checked at the end, then the Study
   view with highlights.
5. Mock reading sections per level assembled from signed-off passages to the
   real format mix and question counts, timed to the level's share of the
   section; results saved; score per format.
6. /reading shows: level selector (default learner level), resume card with
   the single next action, per-format progress (done / accuracy / median
   字/分), weak formats (max three, hidden until enough evidence), mock
   section entry, then the library with filters (format, question type,
   status). Listing cards show a reading purpose, never grammar spoilers.
7. Accessibility: lang="ja" on Japanese, semantic <ruby>, 44×44 targets,
   keyboard-only completion (native radios), live region for grading,
   status by text+icon never colour alone, reduced motion, 200% zoom, mobile,
   high contrast, no-audio, timers pausable/extendable (WCAG 2.2.1) and
   announced without spamming screen readers.
8. Content validator command (npm run reading:validate, --release) and a
   content-lint test that fail on: wrong length band, wrong question count,
   non-Japanese question/option, ≠4 options, missing per-option feedback,
   missing proof span, answer-position imbalance, above-level kanji without
   reading, unlisted above-level vocabulary, structured-material schema
   errors, duplicate or near-duplicate texts, missing sign-off (--release).
9. Do not fabricate editorial approval. Draft new content as AI drafts with
   provenance; surface gaps in the validator; the human signs off.
10. Keep server/client component boundaries and design tokens; no client
    data-fetching layer; no LLM dependency for reading, grading or feedback.

Release slices
- R1: data model, attempts, Study/Exam modes, validator, N5–N3 content at
  full length (≥ 4 mock sections' worth per level), migration of the 112
  drills, /reading dashboard, tests. Gate: N5–N3 pass the validator; a learner
  completes a timed N3 mock end-to-end with saved results; answer positions
  balanced; no English in questions.
- R2: N2–N1 content at full length including 統合理解・主張理解, mocks,
  weak-format practice sets. Gate: N2/N1 pass the validator; ≥ 3 mocks/level.
- R3: tap-to-look-up + vocabulary SRS integration, listen-along audio, speed
  analytics. Gate: glossary words add to review idempotently; audio optional.

Required deliverables
- Migration(s) with indexes and rollback SQL; importer (idempotent, retires
  rather than deletes, audit log) and seed changes.
- Content validator command + content-lint test; review ledger + sign-off
  script; reconciliation log for re-homed drill passages.
- UI: reading dashboard, reader (Study/Exam), structured 情報検索 renderer,
  two-text 統合理解 layout, results view with proof highlighting, mock runner.
- Server actions/queries for attempts, progress, speed, weak formats, mocks.
- Tests: unit (validator, timing/pacing math, answer-balance check, scoring),
  integration on a scratch DB (attempt → score → progress; unauthenticated
  and cross-user writes fail; mock assembly), UI with jsdom+axe (keyboard-only
  exam, timer pause/extend, live regions, reduced motion), regression for
  grammar/vocabulary/review.
- docs/READING_RELEASE_<n>.md: migrations, changed files, tests run, content
  counts per level/format vs targets, editorial gaps, deploy/rollback steps.

Process
1. Inspect, then write a short checklist mapped to files; list ambiguities.
2. Smallest coherent schema change; build the N3 vertical slice first
   (one full-length passage per format → attempt → results → dashboard).
3. Generalise to N5/N4, then N2/N1 content.
4. Run typecheck, lint, unit, integration (scratch DB), UI tests, the
   validator and a production build after each slice; fix what you broke.
5. Do not claim completion until the release gate passes and every command
   above is green. Report remaining editorial gaps honestly.
```

## Sources

- [JLPT — Composition of test sections and items (official)](https://www.jlpt.jp/e/guideline/testsections.html)
- [JLPT — 試験科目と問題の構成 (official, Japanese)](https://www.jlpt.jp/guideline/testsections.html)
- Purposes of test items (大問のねらい), official: [N1](https://www.jlpt.jp/guideline/pdf/n1_revised.pdf) · [N2](https://www.jlpt.jp/guideline/pdf/n2.pdf) · [N3](https://www.jlpt.jp/guideline/pdf/n3.pdf) · [N4](https://www.jlpt.jp/guideline/pdf/n4_revised.pdf) · [N5](https://www.jlpt.jp/e/guideline/pdf/n5_e_revised.pdf)
- [JLPT official guidebook (question counts are 目安 and vary per sitting)](https://www.JLPT.jp/reference/pdf/guidebook1e.pdf)
