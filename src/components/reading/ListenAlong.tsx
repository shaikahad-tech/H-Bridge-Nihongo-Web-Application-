"use client";

import { useEffect, useRef, useState } from "react";
import { Square, Volume2 } from "lucide-react";
import { audioId } from "@/lib/audioId";
import { audioManifest, playClipFile } from "@/lib/listeningAudio";
import { useJapaneseSpeech } from "@/lib/useJapaneseSpeech";

/** The speaker label reading clips are generated under (scripts/generate-reading-audio.py). */
export const READING_SPEAKER = "reading";

/**
 * Listen while reading (optional — reading never depends on audio). Plays the
 * passage block by block, highlighting the block being read. Uses the
 * neural-voice MP3 when scripts/generate-reading-audio.py has made one, the
 * browser's Japanese voice otherwise, and says so when neither exists.
 */
export function ListenAlong({
  blocks,
  onCurrent,
}: {
  blocks: { index: number; plain: string }[];
  onCurrent: (index: number | null) => void;
}) {
  const speech = useJapaneseSpeech();
  const [playing, setPlaying] = useState(false);
  const [rate, setRate] = useState(1);
  const [files, setFiles] = useState<Set<string> | null>(null);
  const stopRef = useRef(false);
  const elRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    let live = true;
    audioManifest().then((m) => live && setFiles(m));
    return () => {
      live = false;
      stopRef.current = true;
      elRef.current?.pause();
    };
  }, []);

  const hasFiles = !!files && blocks.some((b) => files.has(audioId(READING_SPEAKER, b.plain)));
  const available = hasFiles || speech.supported;

  async function play() {
    stopRef.current = false;
    setPlaying(true);
    for (const b of blocks) {
      if (stopRef.current) break;
      onCurrent(b.index);
      const id = audioId(READING_SPEAKER, b.plain);
      let ok = false;
      if (files?.has(id)) ok = await playClipFile(id, rate, (el) => (elRef.current = el));
      if (!ok && !stopRef.current && speech.supported) await speech.speak(b.plain, { rate: 0.95 * rate });
    }
    onCurrent(null);
    setPlaying(false);
  }

  function stop() {
    stopRef.current = true;
    elRef.current?.pause();
    speech.cancel();
    onCurrent(null);
    setPlaying(false);
  }

  if (!available)
    return <p className="text-[length:var(--text-xs)] text-muted-foreground">Audio isn&apos;t available in this browser — reading works the same without it.</p>;

  return (
    <div className="inline-flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={playing ? stop : play}
        className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-card px-4 text-[length:var(--text-sm)] font-semibold hover:bg-surface-1"
      >
        {playing ? <Square size={16} aria-hidden="true" /> : <Volume2 size={16} aria-hidden="true" />}
        {playing ? "Stop" : "Listen"}
      </button>
      <label className="inline-flex min-h-11 items-center gap-2 text-[length:var(--text-sm)]">
        <span className="text-muted-foreground">Speed</span>
        <select value={rate} onChange={(e) => setRate(Number(e.target.value))} className="min-h-11 rounded-full border border-border bg-card px-3">
          <option value={0.8}>Slow</option>
          <option value={1}>Natural</option>
        </select>
      </label>
      {!hasFiles && speech.ready && speech.quality === "standard" ? (
        <span className="text-[length:var(--text-xs)] text-muted-foreground">Using your browser&apos;s basic voice.</span>
      ) : null}
    </div>
  );
}
