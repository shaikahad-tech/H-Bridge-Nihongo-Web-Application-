#!/usr/bin/env python3
"""
Generate neural-voice audio for every listening line — run this on YOUR machine.

Why local: the app normally speaks with the browser's built-in voices, whose
quality varies per computer (and on some machines buzzes). This bakes real
Microsoft neural voices (Nanami / Keita) into MP3 files the app plays instead,
so the audio is studio-quality and identical everywhere. The app automatically
prefers these files when present and falls back to browser speech otherwise.

Prerequisites (one time):
    pip install edge-tts
    # edge-tts streams from Microsoft's free neural endpoint and needs internet.

Run from the project root:
    python scripts/generate-listening-audio.py
    # then restart / rebuild the app. Re-run after adding exercises; existing
    # clips are skipped, so it's incremental.

Output:
    public/audio/<id>.mp3          one per unique spoken line & answer choice
    public/audio/manifest.json     the ids the app checks before using a file

The <id> here is computed the SAME way as src/lib/audioId.ts (FNV-1a over the
plain spoken text), so the app and this script always agree on filenames.
"""
import asyncio
import json
import pathlib
import os
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / "data/raw/listening-import.json"
OUT = ROOT / "public/audio"

# Microsoft neural Japanese voices. Nanami (female) and Keita (male) are the
# clearest general-purpose pair; change here if you prefer others from
# `edge-tts --list-voices | grep ja-JP`.
VOICE_F = "ja-JP-NanamiNeural"
VOICE_M = "ja-JP-KeitaNeural"
RATE = "+0%"  # playback controls provide slower or faster practice

FEMALE_HINT = "女母妹姉娘"
MALE_HINT = "男父兄弟息"
FEMALE_ROLES = {"A", "アナウンス", "放送", "店員", "係", "choice", "女性", "受付"}
MALE_ROLES = {"B", "店長", "男性", "部長", "課長"}


def plain_for_speech(furi: str) -> str:
    """Mirror of src/lib/audioId.ts plainForSpeech()."""
    s = re.sub(r"<rt>.*?</rt>", "", furi)
    s = re.sub(r"<[^>]+>", "", s)
    s = re.sub(r"\s+", " ", s).strip()
    return s


def audio_id(speaker: str, furi: str) -> str:
    """Mirror of src/lib/audioId.ts audioId() — FNV-1a 64-bit, hex."""
    s = f"{speaker}\u0001{plain_for_speech(furi)}"
    h = 0xCBF29CE484222325
    for ch in s:
        h ^= ord(ch)
        h = (h * 0x100000001B3) & 0xFFFFFFFFFFFFFFFF
    return format(h, "016x")


def voice_for(speaker: str) -> str:
    if any(c in speaker for c in FEMALE_HINT):
        return VOICE_F
    if any(c in speaker for c in MALE_HINT):
        return VOICE_M
    if speaker in MALE_ROLES or "先生" in speaker:
        return VOICE_M
    if speaker in FEMALE_ROLES:
        return VOICE_F
    return VOICE_F


def collect_clips():
    """Every unique (id, speaker, text) across situations, scripts, choices."""
    data = json.loads(SRC.read_text(encoding="utf-8"))
    clips = {}
    for ex in data:
        lines = list(ex.get("script", []))
        if ex.get("situation"):
            lines.append(ex["situation"])
        for ln in lines:
            cid = audio_id(ln["speaker"], ln["furigana"])
            clips.setdefault(cid, (ln["speaker"], plain_for_speech(ln["furigana"])))
        for q in ex.get("questions", []):
            prompt = q.get("promptFurigana") or q["prompt"]
            cid = audio_id("prompt", prompt)
            clips.setdefault(cid, ("prompt", plain_for_speech(prompt)))
            cfs = q.get("choiceFurigana")
            if not cfs:
                continue
            for cf in cfs:
                cid = audio_id("choice", cf)
                clips.setdefault(cid, ("choice", plain_for_speech(cf)))
    return clips


async def synth(communicate_cls, text, voice, dest):
    c = communicate_cls(text, voice, rate=RATE, connect_timeout=8, receive_timeout=20)
    await c.save(str(dest))


async def main():
    try:
        import edge_tts
    except ImportError:
        print("edge-tts is not installed. Run:\n    pip install edge-tts", file=sys.stderr)
        return 2

    if not SRC.exists():
        print(f"missing {SRC} — run scripts/build-listening.py first", file=sys.stderr)
        return 2

    OUT.mkdir(parents=True, exist_ok=True)
    clips = collect_clips()
    print(f"{len(clips)} unique clips", flush=True)
    jobs = asyncio.Semaphore(max(1, min(8, int(os.environ.get("LISTENING_AUDIO_WORKERS", "4")))))
    ready = {p.stem for p in OUT.glob("*.mp3") if p.stat().st_size}
    failed = []
    consecutive_failures = 0
    halted = False

    def publish_manifest():
        path = OUT / "manifest.json"
        temporary = OUT / "manifest.tmp"
        temporary.write_text(json.dumps(sorted(ready)), encoding="utf-8")
        temporary.replace(path)

    async def make(cid, speaker, text):
        nonlocal consecutive_failures, halted
        if cid in ready:
            return
        async with jobs:
            if halted:
                return
            destination = OUT / f"{cid}.mp3"
            temporary = OUT / f"{cid}.part"
            for attempt in range(3):
                try:
                    # Authored spaces support learner reading. Japanese speech
                    # uses punctuation and prosody for phrase boundaries.
                    spoken = re.sub(r"(?<=[^\x00-\x7f])\s+|\s+(?=[^\x00-\x7f])", "", text)
                    await synth(edge_tts.Communicate, spoken, voice_for(speaker), temporary)
                    if not temporary.stat().st_size:
                        raise ValueError("empty audio")
                    temporary.replace(destination)
                    ready.add(cid)
                    consecutive_failures = 0
                    if len(ready) % 25 == 0:
                        publish_manifest()
                        print(f"{len(ready)}/{len(clips)} clips ready", flush=True)
                    return
                except Exception as exc:
                    temporary.unlink(missing_ok=True)
                    if attempt < 2:
                        await asyncio.sleep(2 ** attempt)
                    else:
                        failed.append(cid)
                        consecutive_failures += 1
                        halted = consecutive_failures >= 8
                        print(f"  ! {cid}: {type(exc).__name__}", file=sys.stderr, flush=True)

    await asyncio.gather(*(make(cid, *entry) for cid, entry in clips.items()))
    publish_manifest()
    complete = sum(cid in ready for cid in clips)
    print(f"{complete}/{len(clips)} ready, {len(failed)} failed", flush=True)
    if halted:
        print("Generation paused after repeated connection failures. Completed clips are available.")
    return int(complete != len(clips))


if __name__ == "__main__":
    sys.exit(asyncio.run(main()))
