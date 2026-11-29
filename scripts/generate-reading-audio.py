#!/usr/bin/env python3
"""
Generate neural-voice audio for the Reading section's listen-along — run this
on YOUR machine (it needs internet for Microsoft's free neural voices).

Prerequisites (one time):
    pip install edge-tts

Run from the project root:
    npm run reading:audio-lines          # writes data/raw/reading-audio-lines.json
    python scripts/generate-reading-audio.py

Output:
    public/audio/<id>.mp3          one per passage paragraph (speaker "reading")
    public/audio/manifest.json     rebuilt from every MP3 in the folder, so the
                                   listening clips stay listed too

Ids are computed exactly like src/lib/audioId.ts (FNV-1a over the plain text,
speaker "reading"). Existing clips are skipped, so re-running is incremental.
Audio is optional: without these files the reader uses the browser's voice.
"""
import asyncio
import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / "data/raw/reading-audio-lines.json"
OUT = ROOT / "public/audio"
VOICE = "ja-JP-NanamiNeural"
RATE = "-5%"  # a little slower than native, for reading along


def plain_for_speech(text: str) -> str:
    """Mirror of src/lib/audioId.ts plainForSpeech()."""
    s = re.sub(r"<rt>.*?</rt>", "", text)
    s = re.sub(r"<[^>]+>", "", s)
    s = re.sub(r"\s+", " ", s).strip()
    return s


def audio_id(speaker: str, text: str) -> str:
    """Mirror of src/lib/audioId.ts audioId() — FNV-1a 64-bit, hex."""
    s = f"{speaker}\u0001{plain_for_speech(text)}"
    h = 0xCBF29CE484222325
    for ch in s:
        h ^= ord(ch)
        h = (h * 0x100000001B3) & 0xFFFFFFFFFFFFFFFF
    return format(h, "016x")


async def main() -> int:
    try:
        import edge_tts
    except ImportError:
        print("edge-tts is not installed. Run:\n    pip install edge-tts", file=sys.stderr)
        return 2
    if not SRC.exists():
        print(f"missing {SRC} — run `npm run reading:audio-lines` first", file=sys.stderr)
        return 2

    data = json.loads(SRC.read_text(encoding="utf-8"))
    speaker = data["speaker"]
    clips = {audio_id(speaker, line): plain_for_speech(line) for line in data["lines"]}
    OUT.mkdir(parents=True, exist_ok=True)
    print(f"{len(clips)} unique reading clips")

    made = skipped = failed = 0
    for i, (cid, text) in enumerate(sorted(clips.items()), 1):
        dest = OUT / f"{cid}.mp3"
        if dest.exists() and dest.stat().st_size > 0:
            skipped += 1
            continue
        try:
            await edge_tts.Communicate(text, VOICE, rate=RATE).save(str(dest))
            made += 1
        except Exception as e:  # noqa: BLE001 — keep going, report at end
            failed += 1
            print(f"  ! {cid}: {e}", file=sys.stderr)
        if i % 25 == 0 or i == len(clips):
            print(f"  {i}/{len(clips)}  (new {made}, skipped {skipped}, failed {failed})")

    (OUT / "manifest.json").write_text(
        json.dumps(sorted(p.stem for p in OUT.glob("*.mp3")), ensure_ascii=False), encoding="utf-8"
    )
    print(f"\ndone: {made} new, {skipped} existing, {failed} failed")
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(asyncio.run(main()))
