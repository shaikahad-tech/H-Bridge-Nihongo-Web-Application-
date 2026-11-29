import json, re
import pathlib
ROOT=str(pathlib.Path(__file__).resolve().parent.parent)
ORD=["N5","N4","N3","N2","N1"]; I={l:i for i,l in enumerate(ORD)}
KJ=re.compile(r"[一-鿿]")

# Proper nouns are conventionally exempt in graded readers (they're glossed,
# not "learned" as kanji). Stripped before analysis.
PROPER=["東京","京都","大阪","日本語","日本","富士山","関西","中国","英語"]

def build():
    lvl={}
    # (1) JLPT vocabulary: a kanji is learnable at the easiest level of any word using it
    for e in json.load(open(f"{ROOT}/data/raw/jlpt-vocab.json")):
        lv=e["jlpt"]
        for k in KJ.findall(e["word"] or ""):
            if k not in lvl or I[lv]<I[lvl[k]]: lvl[k]=lv
    # (2) the app's own grammar syllabus: kanji used in a level's grammar
    #     titles/structures is by definition material for that level
    for src,lv_key in [("grammar-import-n5n4.json",None),("grammar-import-n3.json",None),
                       ("grammar-import-n2.json",None),("grammar-import-n1.json",None)]:
        for e in json.load(open(f"{ROOT}/data/raw/{src}")):
            lv=e["jlpt"]
            for field in ("title","structure"):
                for k in KJ.findall(e.get(field) or ""):
                    if k not in lvl or I[lv]<I[lvl[k]]: lvl[k]=lv
    # (3) fallback: the kanji's list level. data/raw/kanjidic2.json carries the
    #     five-level list (jlpt 5 = N5 … 1 = N1, from the kanji-data package),
    #     not KANJIDIC2's old four grades, so map all five directly.
    MAP={5:"N5",4:"N4",3:"N3",2:"N2",1:"N1"}
    for e in json.load(open(f"{ROOT}/data/raw/kanjidic2.json")):
        k=e["literal"]; j=e.get("jlpt")
        if k not in lvl and j in MAP: lvl[k]=MAP[j]
    return lvl

KLEVEL=build()
def strip_proper(t):
    for w in PROPER: t=t.replace(w,"")
    return t
if __name__=="__main__":
    for k,w in [("思","と思う"),("顔","顔"),("末","週末"),("礎","基礎"),("頑","頑張る")]:
        print(f"  {k} ({w}) -> {KLEVEL.get(k)}")
