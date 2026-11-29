/**
 * Tokyo pitch-accent patterns (pure; unit-tested).
 *
 * An accent number says after which mora the pitch falls (the 0–n notation
 * of NHK and Kanjium): 0 = 平板 (no fall, the particle stays high),
 * 1 = 頭高 (high then low), 2…n−1 = 中高, n = 尾高 (falls on the particle).
 * The first mora is low unless the accent is 1.
 */
const SMALL = "ゃゅょぁぃぅぇぉャュョァィゥェォ";

/** Split kana into morae: きょう → きょ・う, がっこう → が・っ・こ・う. */
export function morae(kana: string): string[] {
  const out: string[] = [];
  for (const ch of kana) {
    if (SMALL.includes(ch) && out.length) out[out.length - 1] += ch;
    else out.push(ch);
  }
  return out;
}

export type Pitch = "H" | "L";
export interface AccentPattern {
  morae: string[];
  /** One mark per mora. */
  pitch: Pitch[];
  /** The pitch of a following particle (が・を・は). */
  particle: Pitch;
  name: "heiban" | "atamadaka" | "nakadaka" | "odaka";
  nameJa: string;
}

export function accentPattern(kana: string, accent: number): AccentPattern {
  const m = morae(kana);
  const n = m.length;
  if (!Number.isInteger(accent) || accent < 0 || accent > n) throw new Error(`accent ${accent} is outside 0–${n} for ${kana}`);
  const pitch: Pitch[] = m.map((_, i) => {
    if (accent === 1) return i === 0 ? "H" : "L";
    if (i === 0) return "L";
    if (accent === 0) return "H";
    return i < accent ? "H" : "L";
  });
  const particle: Pitch = accent === 0 ? "H" : "L";
  const name = accent === 0 ? "heiban" : accent === 1 ? "atamadaka" : accent === n ? "odaka" : "nakadaka";
  const nameJa = { heiban: "平板型", atamadaka: "頭高型", nakadaka: "中高型", odaka: "尾高型" }[name];
  return { morae: m, pitch, particle, name, nameJa };
}
