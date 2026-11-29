# Speaking rebuild — implementation checklist

Working list for `docs/SPEAKING_AUDIT_AND_SPEC.md` §4 (all three release
slices, as decided 2026-10-13). Each line maps a requirement to the files that
carry it.

## Checklist

| # | Requirement (spec §4) | Files |
| --- | --- | --- |
| 1 | Standard: exercise kinds, levels, Can-do mapping, volume targets, answer balance, timers | `src/lib/speaking/standards.ts` |
| 2 | Content contract + authored packs (AI drafts with provenance) | `src/lib/speaking/contract.ts`, `src/lib/speaking/content/<level>/*.ts` |
| 3 | Level fit: kanji readings, vocabulary, grammar — the same checks as Reading | `src/lib/language/vocab-check.ts` (shared), `scripts/lib/word-boundaries.ts` (shared), `scripts/speaking-tokens.ts` |
| 4 | Validator + content lint + `npm run speaking:validate [--release]` | `src/lib/speaking/validate.ts`, `src/lib/speaking/content/pack.test.ts`, `scripts/speaking-validate.ts` |
| 5 | Relational content: items, model answers, exam-shaped choices, lines/turns; migration + rollback | `prisma/schema.prisma`, `prisma/migrations/20261013120000_speaking/`, `prisma/rollbacks/…` |
| 6 | Attempts (no audio on the server), idempotent, owned | `SpeakingAttempt`; `src/lib/actions/speaking.ts` |
| 7 | Sign-off: content hash, ledger, visibility, `SPEAKING_PREVIEW_DRAFTS` | `src/lib/speaking/visibility.ts`, `content/review-ledger.json`, `scripts/speaking-signoff.ts` |
| 8 | Idempotent importer (retires, never deletes; audit log), seed, admin route | `src/lib/speaking/import.ts`, `scripts/speaking-import.ts`, `prisma/seed.ts`, `src/app/api/admin/import-speaking/route.ts` |
| 9 | Works without a microphone: listen → say → compare → self-rate; type/choose path | `src/components/speaking/*` |
| 10 | On-device recording (IndexedDB), mic requested only on Record, denial handled | `src/lib/speaking/recorder.ts`, `src/components/speaking/Recorder.tsx` |
| 11 | Shadowing player (speeds, overlap/delay, A/B loop, record-and-compare) | `src/components/speaking/ShadowingPlayer.tsx` |
| 12 | Pattern drills checked by a conjugation engine | `src/lib/speaking/conjugate.ts` (+ tests) |
| 13 | Role-plays as checked graphs, one per Can-do item per level band | `src/lib/speaking/roleplay.ts`, `RolePlayPlayer.tsx` |
| 14 | Spoken-phrase SRS in the shared queue | `ReviewItem.speakingItemId`, `src/lib/review/cards.ts`, `ReviewSession.tsx` |
| 15 | `/speaking` dashboard: level, resume, progress per kind, Can-do coverage, weak areas, filtered library | `src/lib/speaking/queries.ts`, `src/app/speaking/page.tsx` |
| 16 | Pronunciation track; pitch accent from a licensed dataset | `src/lib/speaking/pitch.ts`, `scripts/import-pitch.ts`, `docs/SOURCES.md` |
| 17 | Optional recognition (opt-in, labelled, never the only grade) | `src/lib/speaking/recognition.ts` |
| 18 | On-device pitch trace | `src/lib/speaking/pitch-trace.ts`, `PitchTrace.tsx` |
| 19 | Listening fixes: Japanese prompts and choices, balanced positions, saved attempts | `scripts/build-listening.py`, `scripts/listening_ja.py`, `ListeningAttempt`, `src/lib/actions/listening.ts` |
| 20 | Accessibility (lang, ruby, 44px, keyboard, live regions, timers adjustable, non-speaking path) | all speaking components + jsdom/axe tests |
| 21 | Tests: unit, integration (scratch DB), UI, regression | `src/lib/speaking/*.test.ts`, `*.integration.test.ts`, `src/components/speaking/*.test.tsx` |
| 22 | Release docs | `docs/SPEAKING_RELEASE_1.md`, `_2.md`, `_3.md` |

## Ambiguities and the decisions taken

1. **What "speaking for the JLPT" means.** The JLPT has no speaking section.
   Every page says so once, and frames the section as practice for the
   spoken-response listening items (発話表現 N5–N3, 即時応答 N5–N1) and for the
   official Can-do "Speaking" list.
2. **Can-do mapping.** The official list gives 20 statements with the share of
   passers at each level who say they can do them; it is a reference, not a
   syllabus. We place each statement in the level band where we practise it
   first — N5: 17–20 · N4: 12–16 · N3: 8–11 · N2: 4–7 · N1: 1–3 — and record
   this as *our* mapping. Statements are referred to by number with our own
   short paraphrase and a link to the official list; the official wording is
   not reproduced.
3. **Exam-shaped choices.** 即時応答 and 発話表現 have three options in the
   test, so our exam forms have three. In Exam mode the options are heard,
   not read (text appears after answering). No position may hold more than
   40% of the correct answers per level and kind; options are also shuffled
   per item on the server.
4. **Volume units.** Targets count prompts the learner answers: quick-response
   items, verbal-expression items, pattern-drill *steps* (sets of 5–8),
   shadowing *lines*, and whole tasks for role-plays, read-aloud, retell,
   speeches and pronunciation (`VOLUME` in `src/lib/speaking/standards.ts`).
   Per level — quick response · what-to-say · drill steps · shadowing lines ·
   role-plays · read-aloud · retell · speeches · pronunciation:
   N5 120 · 80 · 150 · 300 · 12 · 8 · — · — · 8;
   N4 120 · 80 · 150 · 300 · 14 · 8 · — · — · 8;
   N3 120 · 60 · 150 · 300 · 16 · 8 · 12 · — · 6;
   N2 and N1 120 · 30 · 120 · 300 · 16 · 8 · 12 · 12 · 4.
   The release check (`pack.test.ts`, `speaking:validate --release`) fails
   below target. As written (2026-10-13) every target is met; shadowing has
   427–474 unique lines per level.
5. **Shadowing sources.** Lines come first from material that already exists
   and has been checked: the speaking model answers themselves, reading
   paragraphs split into sentences, and the listening scripts. New lines are
   written only to fill gaps.
6. **Recordings.** Audio never leaves the device. Recordings are kept in the
   browser (IndexedDB), capped per item, and can be deleted from Settings.
   The server stores only the attempt's facts (self-rating, choice, timings,
   whether a recording was made, keyword coverage).
7. **Recognition.** Off by default. When the learner turns it on, the browser's
   speech recognition runs, its transcript is shown as "what the browser
   heard", and only the keyword count is saved. The transcript itself is not
   stored. It never decides pass or fail.
8. **Self-rating.** Four checks — understood, natural, right register, right
   speed — each yes/not yet. An item counts as "practised" after any rated
   attempt and "comfortable" after two attempts on different days with all
   four checks.
9. **Furigana and spacing.** Same as Reading: bracket readings on every
   kanji; N5/N4 Japanese is written with spaces between phrases.
10. **Pitch accent.** No pitch data ships with the app. `scripts/import-pitch.ts`
    loads the Kanjium accent list (CC BY-SA 4.0) on the developer's machine
    into `Vocabulary.pitchAccent`, with attribution. The share-alike licence
    applies to that data (not the app's code); this is noted in
    `docs/SOURCES.md`. Authored minimal pairs in the pronunciation track carry
    their accent in the content and need an editor's sign-off like everything
    else.
11. **Model audio.** Speaker label `speaking` for new lines; reused reading and
    listening lines keep their original audio ids, so existing MP3s are
    reused. Without MP3s the browser voice is used.
12. **No LLM.** Content, grading and feedback need no model. The tutor stays
    an optional extra.
