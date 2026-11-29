#!/usr/bin/env python3
"""
Generate bundled kana stroke-order data for the writing trainer.

Reads KanjiVG (@madcat/kanjivg, already in node_modules) and extracts one SVG
<path> per stroke — in correct stroke order, in a 109×109 box — for the 46
gojūon hiragana and 46 katakana. Bundling the result as a TS module means the
writing pad needs no runtime CDN fetch and works fully offline.

Output: src/lib/content/data/kana-strokes.ts

Run: python3 scripts/gen-kana-strokes.py
"""
import re, json, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
VG = ROOT / "node_modules/@madcat/kanjivg/dist/main"

# Complete single-character kana for both syllabaries: gojūon + dakuten +
# handakuten + small kana (the small kana that are actually hand-written).
HIRA = list(
    "あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん"  # 46 gojūon
    "がぎぐげござじずぜぞだぢづでどばびぶべぼ"  # 20 dakuten
    "ぱぴぷぺぽ"  # 5 handakuten
    "ゃゅょっぁぃぅぇぉ"  # 9 small
)
KATA = list(
    "アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン"  # 46 gojūon
    "ガギグゲゴザジズゼゾダヂヅデドバビブベボ"  # 20 dakuten
    "パピプペポ"  # 5 handakuten
    "ャュョッァィゥェォ"  # 9 small
    "ヴ"  # vu
)


def strokes_for(ch: str):
    code = "%05x" % ord(ch)
    f = VG / f"{code}.svg"
    if not f.exists():
        return None
    paths = re.findall(r'<path[^>]*\sd="([^"]+)"', f.read_text())
    return paths or None


def main():
    out = {}
    missing = []
    for ch in HIRA + KATA:
        s = strokes_for(ch)
        if not s:
            missing.append(ch)
            continue
        out[ch] = s
    if missing:
        raise SystemExit(f"Missing KanjiVG data for: {missing}")

    ts = ROOT / "src/lib/content/data/kana-strokes.ts"
    lines = [
        "// AUTO-GENERATED — stroke-order paths for the 46 gojūon of each syllabary.",
        "// Source: KanjiVG (@madcat/kanjivg), one <path> per stroke, 109×109 box.",
        "// Regenerate via scripts/gen-kana-strokes.py. Do not edit by hand.",
        "",
        "export interface KanaStroke {",
        "  strokes: string[];",
        "  viewBox: number;",
        "}",
        "",
        "export const KANA_STROKES: Record<string, KanaStroke> = {",
    ]
    for ch in HIRA + KATA:
        strokes_js = ", ".join(json.dumps(p, ensure_ascii=False) for p in out[ch])
        lines.append(f"  {json.dumps(ch, ensure_ascii=False)}: {{ viewBox: 109, strokes: [{strokes_js}] }},")
    lines.append("};")
    lines.append("")
    ts.write_text("\n".join(lines))
    print(f"wrote {ts} — {len(out)} kana ({len(HIRA)} hiragana + {len(KATA)} katakana)")


if __name__ == "__main__":
    main()
