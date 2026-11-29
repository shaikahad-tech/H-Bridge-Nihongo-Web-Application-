#!/usr/bin/env python3
"""
Guard: assert no reading passage uses kanji above its own JLPT level.

Kanji levels are DERIVED (scripts/kanji_level.py) rather than taken from the
`kanji-data` jlpt lists, which are unreliable — they grade 暑 (暑い) as N1,
好 (好き) as N3, and omit 分/無/誰 entirely. The derived table uses, in order:
  1. the JLPT vocabulary list — a kanji is learnable at the easiest level of
     any JLPT word containing it;
  2. the app's own grammar syllabus — kanji in a level's grammar titles or
     structures is by definition material for that level;
  3. KANJIDIC2's old-JLPT grade as a last-resort fallback.
Proper nouns (東京/京都/…) are stripped before analysis, as is standard for
graded readers: they are glossed, not learned as kanji.

Exit code 1 if any violation is found.  Run: python3 scripts/check-reading-levels.py
"""
import json, re, sys, pathlib, collections
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kanji_level import KLEVEL, ORD, I, KJ, strip_proper

ROOT = pathlib.Path(__file__).resolve().parent.parent
data = []
for f in [
    "data/raw/reading-import-n5n4.json",
    "data/raw/reading-import-n3n2n1.json",
    "data/raw/reading-import-formats.json",
]:
    p = ROOT / f
    if p.exists():
        data += json.load(open(p))

def plain(p):
    # Include the second text (統合理解) when present.
    paras = p["paragraphs"] + p.get("paragraphsB", [])
    return "".join(
        re.sub(r"<rt>.*?</rt>", "", q["furigana"]).replace("<ruby>", "").replace("</ruby>", "")
        for q in paras
    )

viol = collections.defaultdict(list)
for p in data:
    pi = I[p["jlpt"]]
    for k in sorted(set(KJ.findall(strip_proper(plain(p))))):
        kl = KLEVEL.get(k)
        if kl and I[kl] > pi:
            viol[p["slug"]].append((k, kl))

total = sum(len(v) for v in viol.values())
print(f"passages checked: {len(data)}")
print(f"above-level kanji: {total}")
for slug, items in viol.items():
    print(f"  {slug}: " + " ".join(f"{k}({kl})" for k, kl in items))
print("\n== ALL PASSAGES WITHIN LEVEL ==" if total == 0 else "\n== VIOLATIONS FOUND ==")
sys.exit(0 if total == 0 else 1)
