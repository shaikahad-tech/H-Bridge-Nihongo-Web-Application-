#!/usr/bin/env python3
"""
Guard: assert no listening exercise uses kanji above its own JLPT level.

Same derived kanji-level source as the reading guard (scripts/kanji_level.py).
Scans script lines, the optional situation line, and any Japanese answer
choices (choiceFurigana). Exit code 1 if any violation is found.

Run: python3 scripts/check-listening-levels.py
"""
import json, re, sys, pathlib, collections
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from kanji_level import KLEVEL, ORD, I, KJ, strip_proper

ROOT = pathlib.Path(__file__).resolve().parent.parent
path = ROOT / "data/raw/listening-import.json"
data = json.load(open(path)) if path.exists() else []


def texts_of(p):
    out = []
    if p.get("situation"):
        out.append(p["situation"]["furigana"])
    for ln in p["script"]:
        out.append(ln["furigana"])
    for q in p["questions"]:
        for cf in q.get("choiceFurigana", []) or []:
            out.append(cf)
    return out


viol = collections.defaultdict(list)
for p in data:
    pi = I[p["jlpt"]]
    joined = "".join(
        re.sub(r"<rt>.*?</rt>", "", t).replace("<ruby>", "").replace("</ruby>", "")
        for t in texts_of(p)
    )
    for k in sorted(set(KJ.findall(strip_proper(joined)))):
        kl = KLEVEL.get(k)
        if kl and I[kl] > pi:
            viol[p["slug"]].append((k, kl))

total = sum(len(v) for v in viol.values())
print(f"exercises checked: {len(data)}")
print(f"above-level kanji: {total}")
for slug, items in viol.items():
    print(f"  {slug}: " + " ".join(f"{k}({kl})" for k, kl in items))
print("\n== ALL EXERCISES WITHIN LEVEL ==" if total == 0 else "\n== VIOLATIONS FOUND ==")
sys.exit(0 if total == 0 else 1)
