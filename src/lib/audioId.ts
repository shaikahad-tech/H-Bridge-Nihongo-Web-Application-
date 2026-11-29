/**
 * Stable identifier for a spoken line, shared by the player and the offline
 * audio generator (scripts/generate-listening-audio.py).
 *
 * Both sides must produce byte-identical ids, so the hash is a plain FNV-1a
 * over UTF-16 code units — every character in the corpus is in the BMP, so a
 * Python implementation iterating code points matches exactly. The id names the
 * pre-generated MP3 (public/audio/<id>.mp3); when that file is absent the app
 * falls back to browser speech, so the id only ever has to be consistent, never
 * secure.
 */

/** Strip ruby annotation and tags so only the spoken base text remains. */
export function plainForSpeech(furigana: string): string {
  return furigana
    .replace(/<rt>.*?<\/rt>/g, "")
    .replace(/<[^>]+>/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function audioId(speaker: string, furigana: string): string {
  const s = `${speaker}\u0001${plainForSpeech(furigana)}`;
  let h = 0xcbf29ce484222325n;
  const prime = 0x100000001b3n;
  const mask = 0xffffffffffffffffn;
  for (let i = 0; i < s.length; i++) {
    h ^= BigInt(s.charCodeAt(i));
    h = (h * prime) & mask;
  }
  return h.toString(16).padStart(16, "0");
}
