# Listening audio

The listening player speaks each line with the browser's built-in voices by
default. Those vary by machine and on some setups buzz, so you can bake real
neural-voice MP3s that the app plays instead — identical quality everywhere.

## Generate the neural audio (run on your own machine)

```bash
pip install edge-tts          # one time; free Microsoft neural voices, needs internet
python scripts/generate-listening-audio.py
```

This writes one MP3 per spoken line and answer choice into `public/audio/`,
plus `public/audio/manifest.json`. The app checks that manifest and prefers a
file whenever it exists, falling back to browser speech otherwise. Re-run after
adding exercises — existing clips are skipped, so it's incremental.

- Voices: `ja-JP-NanamiNeural` (female speakers) and `ja-JP-KeitaNeural` (male),
  chosen per line from the speaker label. Change `VOICE_F` / `VOICE_M` at the
  top of the script to use others (`edge-tts --list-voices | grep ja-JP`).
- The filename for each clip is a content hash computed identically in
  `src/lib/audioId.ts` and the script, so the app and the files always agree.

## Rebuild the corpus

```bash
python scripts/build-listening.py          # writes data/raw/listening-import.json
python scripts/check-listening-levels.py    # guard: 0 above-level kanji
```

The former PostgreSQL admin import endpoint has been retired. The live
Listening Room reads the published Firestore catalogue. See
`docs/FIRESTORE_CUTOVER.md` before changing published content.

Exercises live in `scripts/build-listening.py` (original set) and
`scripts/listening_extra.py` (the expanded bank) — 8 per format per level,
184 total.

## Reading listen-along audio

The Reading section's Study mode has an optional "Listen" button that reads
the passage aloud paragraph by paragraph, highlighting the paragraph being
read. It uses neural MP3s when they exist and the browser's Japanese voice
otherwise; reading never depends on audio.

```bash
npm run reading:audio-lines              # writes data/raw/reading-audio-lines.json
python scripts/generate-reading-audio.py  # one MP3 per paragraph → public/audio/
```

Clips use the speaker label `reading` and the same content-hash ids as the
listening clips (`src/lib/audioId.ts`), so they share `public/audio/` and its
`manifest.json` (rebuilt from every MP3 in the folder). Re-run both commands
after editing passages; unchanged paragraphs keep their files.

## Listening corpus checks

Generate the Japanese neural MP3s with `python scripts/generate-listening-audio.py`, then run `python scripts/check-listening-corpus.py --audio`. The generator includes Japanese instructions and choices as well as the dialogues. The manifest is published incrementally, and completed clips are reused on subsequent runs. Store or distribute the generated files with the app to make the same audio available on other installations.
