/**
 * Write the model-audio lines of every speaking item (dev-time).
 *
 *   npm run speaking:audio-lines      → data/raw/speaking-audio-lines.json
 *   python scripts/generate-speaking-audio.py
 *
 * Only lines with the speaker label "speaking" are written: lines reused
 * from Listening keep their own label and MP3 (scripts/generate-listening-audio.py).
 * Audio is optional; without it the app uses the browser's Japanese voice.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { SPEAKING_ITEMS } from "../src/lib/speaking/content";
import { itemAudioLines } from "../src/lib/speaking/units";

const out = resolve(process.cwd(), "data/raw/speaking-audio-lines.json");
mkdirSync(resolve(process.cwd(), "data/raw"), { recursive: true });
const seen = new Map<string, { text: string; role?: string }>();
let reused = 0;
for (const item of SPEAKING_ITEMS)
  for (const l of itemAudioLines(item)) {
    if (l.speaker !== "speaking") {
      reused++;
      continue;
    }
    if (!seen.has(l.plain)) seen.set(l.plain, { text: l.plain, ...(l.role ? { role: l.role } : {}) });
  }
const lines = [...seen.values()];
writeFileSync(out, `${JSON.stringify({ speaker: "speaking", lines }, null, 1)}\n`);
console.log(`${lines.length} lines → ${out} (${reused} reused lines keep their Listening audio)`);
