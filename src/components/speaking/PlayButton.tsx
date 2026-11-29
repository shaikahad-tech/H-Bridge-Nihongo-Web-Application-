"use client";

import { Square, Volume2 } from "lucide-react";
import { cn } from "@/lib/cn";
import type { PlayableLine } from "./useLineAudio";

/** A labelled play/stop button for one line (44px target, text + icon). */
export function PlayButton({
  line,
  audio,
  label = "Listen",
  rate = 1,
  className,
  onEnded,
}: {
  line: PlayableLine;
  audio: { play: (l: PlayableLine, rate?: number) => Promise<void>; stop: () => void; playing: string | null; canPlay: (id: string) => boolean };
  label?: string;
  rate?: number;
  className?: string;
  onEnded?: () => void;
}) {
  const on = audio.playing === line.audioId;
  if (!audio.canPlay(line.audioId)) return null;
  return (
    <button
      type="button"
      onClick={async () => {
        if (on) return audio.stop();
        await audio.play(line, rate);
        onEnded?.();
      }}
      aria-pressed={on}
      className={cn(
        "inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-card px-4 text-[length:var(--text-sm)] font-semibold hover:bg-surface-1",
        className,
      )}
    >
      {on ? <Square size={16} aria-hidden="true" /> : <Volume2 size={16} aria-hidden="true" />}
      {on ? "Stop" : label}
    </button>
  );
}
