# Reading Release 3 — look-up, review, listen-along, speed

Implementation summary for `docs/READING_AUDIT_AND_SPEC.md` §7, release R3.
Built on Releases 1 and 2. No new migration (the tables from
`20261007120000_reading_rebuild` already carry tokens, glossary links and
attempt timing).

## Release gate

| Gate (spec §7, R3) | Status | Evidence |
| --- | --- | --- |
| Glossary words add to review idempotently | Met | `learner-loop.integration.test.ts`: "adds a glossary word to vocabulary review, idempotently (release gate R3)" and the same for a word tapped in the text — the second add reports `alreadySaved`, one review item exists, words not in the passage and signed-out requests are refused |
| Audio optional | Met | `ListenAlong.test.tsx`: plays generated files when present, otherwise the browser voice, otherwise says audio isn't available; the reader never waits for audio |

## What shipped

- **Tap-a-word look-up** (Study mode): every content word in the text is a
  target (`ReadingToken` rows from the committed word boundaries). The panel
  shows the dictionary form, reading, the passage's own gloss when there is
  one, and the dictionary meaning when the word is linked to a Vocabulary
  row. Keyboard and screen-reader users get the same look-ups from a
  per-paragraph word list. Exam mode turns look-up off.
- **Vocabulary SRS**: "Add to review" puts the linked Vocabulary word into
  the shared review queue through the same action Vocabulary uses
  (`addReadingWordToReview` → `addVocabularyToReview`), idempotently.
- **Word finding for kana-heavy text**: N5/N4 phrases are resolved by
  `src/lib/reading/kana-words.ts` (particles peeled in every possible way,
  conjugation undone — including たら/たり, conditionals, passive and potential
  — and the easiest listed word chosen). Ties, names and grammar get no
  look-up rather than a wrong one; katakana matches only katakana spellings.
  A word that can't be resolved is reported to the editor
  (`vocab.unresolved`).
- **Listen-along**: Study mode's "Listen" button reads the passage paragraph
  by paragraph and highlights the paragraph being read, at natural or slow
  speed. Neural MP3s, when generated, are used first; otherwise the browser's
  Japanese voice. To generate them on your machine:
  `npm run reading:audio-lines` then `python scripts/generate-reading-audio.py`
  (see `scripts/AUDIO.md`; ids are shared with `src/lib/audioId.ts` and checked
  against the Python implementation in `audio-lines.test.ts`).
- **Speed analytics**: each attempt stores seconds and characters; the
  dashboard shows the median 字/分 per format beside the level's exam pace,
  without pressure messaging; the learner's overall reading speed (median of
  recent attempts) is kept for Profile.

## Changed files (this release)

`src/lib/reading/kana-words.ts` (+ test), `src/lib/reading/levels.ts`
(katakana-only matching, polite-prefix fallback, no rendaku un-voicing for
kana spellings) (+ test), `scripts/reading-tokens.ts` (counters and weekday
marks after dates, purpose 〜に), `src/lib/reading/audio-lines.ts` (+ test),
`scripts/reading-audio-lines.ts`, `scripts/generate-reading-audio.py`,
`scripts/AUDIO.md`, `src/components/reading/ListenAlong.test.tsx`,
`src/lib/reading/learner-loop.integration.test.ts`, `package.json` (scripts
`reading:furigana`, `reading:audio-lines`).

## Tests run (2026-10-07)

Same pass as Releases 1 and 2: typecheck, lint, 44 test files / 354 tests,
validator, production build — all green.

## Deploy

No schema change. After `npm run reading:import`, words link to Vocabulary
rows that exist at import time; after a later vocabulary import, run
`npm run reading:import -- --force` to relink. Audio files are optional and
can be generated any time.

## Gaps (honest status)

- No neural audio files were generated in this workspace (it has no internet
  access for the voice service); until you run the script, listen-along uses
  the browser's voice.
- Look-up meanings come from the Vocabulary table. Words not in it show only
  the passage gloss, or no meaning; 148 validator warnings list unlisted or
  unresolved words for the editor.
- Not checked in a real browser here (jsdom, axe and server rendering only);
  a manual pass with VoiceOver and keyboard is still to do.
