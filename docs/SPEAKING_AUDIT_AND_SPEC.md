# Speaking (話す) — Audit, what to build, and the master prompt

Audit date: 2026-10-13. Scope: the whole app (`src/app/**`, `src/components/**`,
`src/lib/**`, `prisma/schema.prisma`, `data/raw/listening-import.json`) searched
for anything that lets a learner speak. Nothing was changed.

## 1. Verdict

**There is no Speaking section.** Nothing in the app lets a learner say
anything:

- no route, no nav entry, no component;
- no microphone, recording or speech recognition (no `getUserMedia`,
  `MediaRecorder` or `SpeechRecognition` anywhere in `src/`);
- no saved speaking attempt.

What exists is speaking-*adjacent*:

| Asset | State | Use for speaking |
| --- | --- | --- |
| `SkillArea.SPEAKING` (schema), label "Speaking" | Defined, never used | Progress bucket is ready |
| `Vocabulary.pitchAccent` | Field exists; no data source fills it (the seed's vocab has no pitch values; `jlpt-vocab.json` has none) | Pitch-accent display and drills need a dataset |
| Listening: 184 exercises, 412 script lines, per-line replay | Replay only — the code comment says "supports shadowing" but you can't record or compare | Best shadowing source |
| Listening 発話表現 (N5–N3, 24) and 即時応答 (N5–N1, 40) | Multiple choice | The two JLPT item types closest to speaking |
| Reading passages (134), grammar examples, sentences | Text + TTS / generated MP3 | Read-aloud (音読) and shadowing sources |
| Tutor (`/tutor`) | Text chat, LLM optional | Not a speaking tool |
| Neural TTS pipeline (edge-tts → `public/audio`) | Works for listening and reading | Model audio for every speaking item |

### Findings in Listening that hurt speaking prep (adjacent, worth fixing)

- All 200 listening question prompts are in English ("What do you say?",
  "Best response?"). The real test is Japanese-only.
- Answer positions are skewed: 110 of 200 (55%) are option 2.
- Answers live in React state; nothing is saved.

## 2. The real standard

**The JLPT has no speaking section.** The official test is Language Knowledge
(vocabulary/grammar), Reading, and Listening only
([Composition of Test Sections and Items](https://www.jlpt.jp/e/guideline/testsections.html)).
So "speaking for the JLPT" means two things:

1. **Spoken-response reflexes the exam does test.** Listening has
   *Verbal expressions* (発話表現 — see a situation, choose what to say) at N5,
   N4 and N3, and *Quick response* (即時応答 — hear a line, choose the natural
   reply) at every level. Learners who have *said* these responses aloud many
   times recognise the right one faster.
2. **What successful candidates can actually do.** The official
   [JLPT Can-do Self-Evaluation List "Speaking"](https://www.jlpt.jp/e/about/candolist_speaking.html)
   gives 20 graded statements — from "introduce myself and answer simple
   questions" and "simple exchanges at stores and stations" up to "express my
   opinion logically in discussions", "explain the background of unexpected
   events" and "use polite or casual Japanese according to the situation". It
   is explicitly *not* a syllabus, but it is the official description of what
   passers at each level say they can do. It is the right backbone for a
   speaking curriculum.

Speaking practice also feeds the tested skills: saying grammar patterns and
vocabulary aloud (production) strengthens recall, and shadowing improves
listening speed and segmentation.

## 3. What to build — best for a learner going N5 → N1

A Speaking section (`/speaking`, 話す) with eight exercise types. Every
exercise works with no microphone permission and no network (listen → say →
compare → self-rate); recording and recognition are optional layers.

| # | Exercise | What the learner does | Levels | JLPT transfer |
| --- | --- | --- | --- | --- |
| 1 | **Quick-response drills (即時応答)** | Hears a line, has ~3–5 s to *say* a reply, then sees/hears model replies and the 3 exam-style options, self-rates | N5–N1 | Direct: 即時応答 |
| 2 | **What-do-you-say drills (発話表現)** | Sees a described situation (and an illustration where useful), says the line, compares with models (polite / casual / wrong-register examples) | N5–N3 (+ keigo variants N2–N1) | Direct: 発話表現 |
| 3 | **Shadowing** | Listens and speaks along with a line (overlapping or delayed); speeds 0.8 / 1.0 / 1.2; records and plays back next to the model | N5–N1 | Listening speed, segmentation |
| 4 | **Pattern drills (口頭練習)** | Substitution and transformation aloud: conjugations (て形, ない形), 〜たい→〜たがる, plain↔polite, and sonkeigo/kenjōgo at N3–N1 | N5–N1 | Grammar sections |
| 5 | **Situational role-plays** | Scripted, branching dialogues mapped to each Can-do item (shop, station, phone to say you'll be late, scheduling, job interview, farewell speech); the learner speaks their turn, then hears the partner | N5–N1 | Listening 課題理解, register |
| 6 | **Read-aloud (音読)** | Reads a reading passage or paragraph aloud at the level's pace; optional recording | N5–N1 | Reading speed |
| 7 | **Retell and summarise** | Reads or listens, then retells in 30–90 s using given keywords; checklist of points covered | N3–N1 | 概要理解, 統合理解, 主張理解 |
| 8 | **Opinion and short speech** | 1–2 min on a prompt using a frame (主張→理由→例→まとめ) and connectors; prep timer, then speak | N2–N1 | Can-do 1–7; 主張理解 logic |

Plus a **pronunciation track** (cross-cutting):
- mora timing: long vowels, っ, ん;
- vowel devoicing;
- minimal pairs (perceive first, then produce): おばさん/おばあさん, きて/きって;
- pitch accent where a licensed dataset supports it.

And **spoken-phrase SRS**: cards whose front is a situation or an English cue
and whose back is the Japanese to *say*, reviewed in the existing queue.

### Feedback without fake precision

- **Core (always works):** model audio, side-by-side playback of the learner's
  recording, a written model answer with acceptable variants, and a short
  self-rating rubric. The rubric is *understood / natural / right register /
  right speed*.
- **Optional recognition:** a browser speech-recognition transcript, shown as
  "what the browser heard", plus a check that the key words were said.
  Recognition is not available in every browser and some send audio to a
  vendor's server, so it is opt-in, labelled, and never the sole basis of a
  pass/fail grade.
- **Pitch contour (later):** an on-device pitch trace of the recording next to
  the model's, for the pronunciation track only.
- **No LLM is required** for any of the above. The tutor may offer free
  conversation as an extra.

### Privacy

- Recordings stay on the device (IndexedDB) by default and are never uploaded
  without an explicit opt-in.
- Microphone access is requested only when the learner presses Record.
- Everything works without a microphone.

### Volume so candidates don't miss anything (targets per level)

| Level | 即時応答 drills | 発話表現 drills | Shadowing lines | Pattern drills | Role-plays | Retell / speech |
| --- | --- | --- | --- | --- | --- | --- |
| N5 | 120 | 80 | 300 | 150 | 12 (Can-do 17–20) | — |
| N4 | 120 | 80 | 300 | 150 | 14 | — |
| N3 | 120 | 60 | 300 | 150 | 16 | 12 retell |
| N2 | 120 | 30 (keigo) | 300 | 120 | 16 | 12 retell · 12 speeches |
| N1 | 120 | 30 (keigo) | 300 | 120 | 16 | 12 retell · 12 speeches |

Shadowing reuses the existing listening scripts (412 lines), reading
paragraphs and grammar examples before anything new is written. Every Can-do
speaking item gets at least one role-play at the levels where the official
list marks it as reachable.

## 4. Master implementation prompt

Copy this into an implementation task. Replace bracketed values only when
deliberately changing scope.

```text
You are building the Speaking (話す) section of the H-Bridge Japanese-learning
app (Next.js 14 App Router + Prisma/PostgreSQL). Treat
docs/SPEAKING_AUDIT_AND_SPEC.md as the source of truth; read it fully, then
inspect the Reading rebuild (src/lib/reading/**, docs/READING_RELEASE_*.md) and
the grammar release (src/lib/grammar/**) and reuse their patterns: content
contract + validator + content-lint test, review ledger + sign-off script +
visibility (drafts practisable and labelled, never in scored sets; preview
flag), idempotent importer that retires instead of deleting, attempts with
(userId, clientKey) idempotency, server actions with auth + ownership checks,
dashboards with one next action, jsdom + axe UI tests, scratch-DB integration
tests. Also inspect src/components/listening/ListeningExercise.tsx,
src/lib/useJapaneseSpeech.ts, src/lib/audioId.ts, scripts/generate-*-audio.py,
data/raw/listening-import.json, the Vocabulary model (pitchAccent) and the
SkillArea enum (SPEAKING) before changing anything.

Objective
Build [RELEASE: default S1] without breaking any other section. A learner must
be able to: open /speaking at their level → see the next thing to practise →
do a speaking item (listen → speak → compare → self-rate), with or without a
microphone → have the attempt saved → see progress per exercise type and the
Can-do items covered → review spoken phrases in the shared SRS queue.

Real-world standard (state it in the UI, enforce it in content)
- The JLPT has no speaking section. Speaking content serves (a) the tested
  spoken-response items — 発話表現 (N5, N4, N3) and 即時応答 (N5–N1) — and
  (b) the official JLPT Can-do Self-Evaluation List "Speaking" (20 items),
  which is a reference, not a syllabus. Never claim the JLPT tests speaking.
- Exercise types (controlled list): quick-response, verbal-expression,
  shadowing, pattern-drill, role-play, read-aloud, retell, speech; plus a
  pronunciation track (mora timing, devoicing, minimal pairs, pitch accent).
- Level fit: vocabulary, kanji and grammar at or below the item's level
  (reuse src/lib/reading/levels.ts and the reading validator's vocabulary and
  furigana checks); furigana on every kanji in Study views.
- Every item has: Japanese prompt (no English in prompts or model answers),
  model answer(s) with acceptable variants and register labels, model audio
  id (src/lib/audioId.ts, speaker "speaking"), English gloss for feedback,
  level, exercise type, Can-do item ids where relevant, grammar slugs.
- Exam-shaped multiple choice (for 即時応答 3 options, 発話表現 3 options) after
  the spoken attempt, Japanese only, balanced answer positions (no position
  above 40% for 3-option items per level), deterministic per-item shuffle,
  feedback on every option.
- Original content only; AI drafts carry provenance; human sign-off gates
  scored or "mastered" status. Do not fabricate editorial approval.

Hard requirements
1. Relational content: SpeakingItem (level, type, prompt segments with ruby +
   plain + gloss, model answers, variants, register, audio id, can-do ids,
   grammar links), SpeakingChoice rows for exam-shaped questions, role-play
   turns as ordered rows; migration + rollback SQL.
2. SpeakingAttempt (user, item, mode, started/finished, self-rating rubric:
   understood / natural / register / speed, optional recognition transcript
   and keyword coverage, chosen option + correctness for exam-shaped items,
   durations) with idempotency and ownership checks. Audio recordings are NOT
   stored on the server: keep them on the device (IndexedDB) unless the
   learner explicitly opts in; store only metadata server-side.
3. Works fully without a microphone, without speech recognition and offline
   from the server's point of view: listen → say → compare → self-rate.
   Microphone permission is requested only on Record; denial is handled with
   a plain message and the exercise continues.
4. Optional recognition via the browser's speech-recognition API, opt-in,
   labelled as "what the browser heard", noting that some browsers send audio
   to a vendor server; never the sole basis of a pass/fail.
5. Shadowing player: per-line model audio (generated MP3 or browser voice),
   0.8/1.0/1.2 speed, overlap and delayed modes, record-and-compare playback,
   A/B loop. Reuse listening scripts, reading paragraphs and grammar examples
   as sources before writing new lines.
6. Pattern drills generated from grammar point data where safe (conjugation
   tables already validated in src/lib/grammar/**); every generated item is
   checked by the validator and listed for sign-off.
7. Role-plays: scripted branching dialogues (no LLM), each mapped to a Can-do
   speaking item; partner lines play as audio; the learner's turn shows a
   hint, then model answers after speaking.
8. Pronunciation track: mora-timing and minimal-pair perception tasks before
   production; pitch accent only from a licensed dataset (e.g. Kanjium,
   CC BY-SA 4.0 — record attribution and check share-alike obligations before
   import); show accent as a pattern line over kana, never colour alone.
9. Spoken-phrase SRS: production cards (situation/English cue → say Japanese
   → reveal + audio → self-grade) in the existing review queue, added
   idempotently from any item.
10. /speaking dashboard: level selector (default learner level), resume card
    with one next action, progress per exercise type, Can-do coverage per
    level (items practised / rated "natural"), weak areas (max three, hidden
    until enough evidence), library with filters (type, Can-do, status).
11. Accessibility: lang="ja", semantic ruby, 44×44 targets, keyboard-only
    completion, live regions for timers and results (sparse), status by text
    + icon, reduced motion, 200% zoom, every speaking timer pausable and
    extendable or off (WCAG 2.2.1), captions/transcripts for all model audio,
    a non-speaking path for learners who cannot speak (type the answer, or
    choose it) so no one is blocked.
12. Validator command (npm run speaking:validate, --release) + content-lint
    test failing on: English in prompts/model answers, above-level
    vocabulary/kanji/grammar without gloss, missing model audio id, missing
    variants or register labels, unbalanced exam-shaped answers, missing
    feedback per option, broken role-play graphs (dead ends, unreachable
    turns), missing Can-do mapping for role-plays, duplicate items, missing
    sign-off (--release).
13. Adjacent fixes in Listening (same release): Japanese prompts for all 200
    questions, rebalanced answer positions, saved listening attempts — so the
    spoken-response items and their exam forms agree.
14. No LLM dependency for content, grading or feedback; keep server/client
    boundaries and design tokens; no client data-fetching layer.

Release slices
- S1: data model, attempts, /speaking dashboard, quick-response and
  verbal-expression drills (spoken attempt + exam form) and shadowing for
  N5–N3 at the volumes in §3, spoken-phrase SRS, Listening fixes, tests.
  Gate: N5–N3 pass the validator; a learner completes a quick-response set
  with and without a microphone and the attempts are saved; no English in
  prompts; answer positions balanced; shadowing works with generated audio
  and with the browser voice.
- S2: pattern drills, role-plays for every Can-do item at N5–N1, read-aloud,
  N2–N1 quick-response and keigo verbal-expression sets, retell (N3–N1) and
  speeches (N2–N1). Gate: every Can-do speaking item has ≥1 role-play at the
  levels where it applies; N2/N1 pass the validator.
- S3: pronunciation track (mora, devoicing, minimal pairs, pitch accent from
  a licensed dataset), optional recognition with keyword coverage, on-device
  pitch trace. Gate: pitch data attributed and license-checked; recognition
  is opt-in and every exercise still works without it.

Required deliverables
- Migration(s) + rollback SQL; importer (idempotent, retires, audit log);
  audio-lines script + generator (speaker "speaking"), sharing public/audio.
- Validator + content-lint test; review ledger + sign-off script.
- UI: dashboard, drill player (listen → speak → compare → rate → exam form),
  shadowing player, role-play player, pronunciation tasks, SRS card.
- Server actions/queries for attempts, progress, Can-do coverage, weak areas.
- Tests: unit (validator, role-play graph checks, balance, scoring of
  exam-shaped items, timers), integration on a scratch DB (attempt → progress;
  unauthenticated and cross-user writes fail; SRS add idempotent), UI with
  jsdom + axe (keyboard-only, microphone denied, no recognition, timer pause/
  extend, live regions), regression for every other section.
- docs/SPEAKING_RELEASE_<n>.md: migrations, changed files, tests run, content
  counts per level/type vs targets, Can-do coverage, editorial gaps, privacy
  notes, deploy/rollback steps.

Process
1. Inspect, then write a short checklist mapped to files; list ambiguities and
   the decisions taken.
2. Build the N4 vertical slice first (one quick-response set with audio →
   attempt → dashboard), then generalise.
3. Run typecheck, lint, unit, integration (scratch DB), UI tests, the
   validator and a production build after each slice; fix what you broke.
4. Do not claim completion until the release gate passes and every command
   is green. Report remaining editorial gaps honestly. Do not fabricate
   sign-offs.
```

## Sources

- [JLPT — Composition of Test Sections and Items (official)](https://www.jlpt.jp/e/guideline/testsections.html)
- [JLPT Can-do Self-Evaluation List "Speaking" (official)](https://www.jlpt.jp/e/about/candolist_speaking.html)
- [Kanjium pitch-accent data, CC BY-SA 4.0 (attribution as used by Yomichan)](https://git.foosoft.net/alex/yomichan/commit/d792d89f6d4c8c86082b446ad0e2d64aca668e20)
