/**
 * The text the listen-along player speaks, block by block (pure; unit-tested).
 *
 * The reader plays every non-table segment of a passage as one block, keyed
 * by audioId("reading", plain text) — see src/components/reading/ListenAlong.
 * scripts/reading-audio-lines.ts writes these lines for
 * scripts/generate-reading-audio.py, which bakes one neural-voice MP3 per
 * line into public/audio/. Audio is optional: without the files the browser
 * voice is used, and reading never depends on either.
 */
import { plainOf } from "./annotate";
import { isTable, type PackPassage } from "./contract";

export function readingAudioLines(passages: PackPassage[]): string[] {
  const lines = new Set<string>();
  for (const p of passages)
    for (const s of p.segments) {
      if (isTable(s)) continue;
      const plain = plainOf(s.jp).trim();
      if (plain) lines.add(plain);
    }
  return [...lines];
}
