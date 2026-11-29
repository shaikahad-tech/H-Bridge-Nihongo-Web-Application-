/**
 * Write the listen-along lines of every reading passage (dev-time).
 *
 *   npm run reading:audio-lines      → data/raw/reading-audio-lines.json
 *   python scripts/generate-reading-audio.py
 *
 * See scripts/AUDIO.md. Audio is optional; the reader works without it.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { readingAudioLines } from "../src/lib/reading/audio-lines";
import { READING_PASSAGES } from "../src/lib/reading/content";

const out = resolve(process.cwd(), "data/raw/reading-audio-lines.json");
mkdirSync(resolve(process.cwd(), "data/raw"), { recursive: true });
const lines = readingAudioLines(READING_PASSAGES);
writeFileSync(out, `${JSON.stringify({ speaker: "reading", lines }, null, 1)}\n`);
console.log(`${lines.length} lines → ${out}`);
