"""Check listening coverage, question structure and optional playback assets."""
import argparse
from collections import Counter
import json
from pathlib import Path
import runpy

collect_clips = runpy.run_path(str(Path(__file__).with_name("generate-listening-audio.py")))["collect_clips"]

ROOT = Path(__file__).resolve().parent.parent
FORMATS = {
    "N5": ("課題理解", "ポイント理解", "発話表現", "即時応答"),
    "N4": ("課題理解", "ポイント理解", "発話表現", "即時応答"),
    "N3": ("課題理解", "ポイント理解", "概要理解", "発話表現", "即時応答"),
    "N2": ("課題理解", "ポイント理解", "概要理解", "即時応答", "統合理解"),
    "N1": ("課題理解", "ポイント理解", "概要理解", "即時応答", "統合理解"),
}

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--audio", action="store_true", help="Require a file for every spoken clip")
    args = parser.parse_args()
    corpus = json.loads((ROOT / "data/raw/listening-import.json").read_text())
    counts = Counter()
    slugs = set()
    errors = []
    for exercise in corpus:
        slug, level, kind = (exercise[key] for key in ("slug", "jlpt", "listeningType"))
        counts[level, kind] += 1
        if slug in slugs or kind not in FORMATS.get(level, ()):
            errors.append(f"{slug}: repeated slug or unexpected level/format")
        slugs.add(slug)
        if not exercise["script"] or not exercise["questions"]:
            errors.append(f"{slug}: empty script or question set")
        lines = [*exercise["script"], *([exercise["situation"]] if exercise.get("situation") else [])]
        if any(not all(line.get(field, "").strip() for field in ("speaker", "furigana", "english")) for line in lines):
            errors.append(f"{slug}: incomplete line or translation")
        for index, question in enumerate(exercise["questions"], 1):
            choices = question["choices"]
            expected = 3 if kind in ("発話表現", "即時応答") else 4
            if len(set(choices)) != expected or len(choices) != expected or not 0 <= question["answerIndex"] < len(choices):
                errors.append(f"{slug} question {index}: invalid options or answer key")
            if any(not question.get(field, "").strip() for field in ("prompt", "promptEn", "promptFurigana", "explain")):
                errors.append(f"{slug} question {index}: missing prompt, translation or explanation")
            if any(len(question.get(field, [])) != expected or not all(question[field]) for field in ("choiceFurigana", "choiceGloss")):
                errors.append(f"{slug} question {index}: incomplete option support")
    for level, formats in FORMATS.items():
        missing = [kind for kind in formats if not counts[level, kind]]
        if missing:
            errors.append(f"{level}: missing {', '.join(missing)}")
        print(level, " · ".join(f"{kind} {counts[level, kind]}" for kind in formats))
    if args.audio:
        directory = ROOT / "public/audio"
        manifest_path = directory / "manifest.json"
        manifest = json.loads(manifest_path.read_text()) if manifest_path.exists() else {}
        formats = dict.fromkeys(manifest, "mp3") if isinstance(manifest, list) else manifest
        clips = collect_clips()
        missing = [clip for clip in clips if formats.get(clip) not in {"mp3", "m4a"} or
                   not (path := directory / f"{clip}.{formats[clip]}").is_file() or not path.stat().st_size]
        print(f"Audio clips present: {len(clips) - len(missing)}/{len(clips)}")
        if missing:
            errors.append(f"{len(missing)} missing or empty audio clips")
    for error in errors:
        print(error)
    return int(bool(errors))

if __name__ == "__main__":
    raise SystemExit(main())
