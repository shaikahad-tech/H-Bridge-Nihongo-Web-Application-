#!/usr/bin/env python3
"""
Generate neural-voice model audio for the Speaking section — run this on YOUR
machine (it needs internet for Microsoft's free neural voices).

Prerequisites (one time):
    pip install edge-tts

Run from the project root:
    npm run speaking:audio-lines         # writes data/raw/speaking-audio-lines.json
    python scripts/generate-speaking-audio.py

Output:
    public/audio/<id>.mp3          one per unique line (speaker label "speaking")
    public/audio/manifest.json     rebuilt from every MP3 in the folder, so the
                                   listening and reading clips stay listed too

Ids are computed exactly like src/lib/audioId.ts (FNV-1a over the plain text,
speaker "speaking"). Existing clips are skipped, so re-running is incremental.
Lines whose on-screen role suggests a man (男, 店長, 部長 …) use a male voice;
everything else uses Nanami. Shadowing at 0.8×/1.2× is done by the player, not
by extra files.
"""
import asyncio
import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / "data/raw/speaking-audio-lines.json"
OUT = ROOT / "public/audio"
VOICE_F = "ja-JP-NanamiNeural"
VOICE_M = "ja-JP-KeitaNeural"
MALE_HINT = ("男", "父", "兄", "弟", "夫", "息子", "B")
MALE_ROLES = {"店長", "部長", "課長", "社長", "駅員", "医者", "警官", "面接官"}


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


def voice_for(role: str) -> str:
    if role and (any(h in role for h in MALE_HINT) or role in MALE_ROLES):
        return VOICE_M
    return VOICE_F


async def main() -> int:
    try:
        import edge_tts
    except ImportError:
        print("edge-tts is not installed. Run:\n    pip install edge-tts", file=sys.stderr)
        return 2
    if not SRC.exists():
        print(f"missing {SRC} — run `npm run speaking:audio-lines` first", file=sys.stderr)
        return 2

    data = json.loads(SRC.read_text(encoding="utf-8"))
    speaker = data["speaker"]
    clips = {}
    for line in data["lines"]:
        clips.setdefault(audio_id(speaker, line["text"]), (plain_for_speech(line["text"]), line.get("role", "")))
    OUT.mkdir(parents=True, exist_ok=True)
    print(f"{len(clips)} unique speaking clips")

    made = skipped = failed = consecutive_failures = 0
    for i, (cid, (text, role)) in enumerate(sorted(clips.items()), 1):
        dest = OUT / f"{cid}.mp3"
        if dest.exists() and dest.stat().st_size > 0:
            skipped += 1
            continue
        temporary = dest.with_suffix(".speaking-part")
        try:
            spoken = re.sub(r"(?<=[^\x00-\x7f])\s+|\s+(?=[^\x00-\x7f])", "", text)
            request = edge_tts.Communicate(spoken, voice_for(role), connect_timeout=6, receive_timeout=15)
            await asyncio.wait_for(request.save(str(temporary)), timeout=25)
            if not temporary.stat().st_size:
                raise ValueError("Empty clip")
            temporary.replace(dest)
            made += 1
            consecutive_failures = 0
        except Exception as e:  # noqa: BLE001 — keep going, report at end
            temporary.unlink(missing_ok=True)
            failed += 1
            consecutive_failures += 1
            print(f"  ! {cid}: {type(e).__name__}", file=sys.stderr)
            if consecutive_failures >= 3:
                print("Stopped after three consecutive synthesis failures. Completed audio is available.", file=sys.stderr)
                break
        if i % 25 == 0 or i == len(clips):
            print(f"  {i}/{len(clips)}  (new {made}, skipped {skipped}, failed {failed})")

    manifest = OUT / "manifest.speaking.tmp"
    manifest.write_text(
        json.dumps(sorted(p.stem for p in OUT.glob("*.mp3") if p.stat().st_size)), encoding="utf-8"
    )
    manifest.replace(OUT / "manifest.json")
    print(f"\ndone: {made} new, {skipped} existing, {failed} failed")
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(asyncio.run(main()))
