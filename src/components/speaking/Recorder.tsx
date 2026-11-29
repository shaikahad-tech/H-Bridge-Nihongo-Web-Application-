"use client";

import { useEffect, useRef } from "react";
import { Mic, Square } from "lucide-react";
import { cn } from "@/lib/cn";
import type { PlayableLine } from "./useLineAudio";
import { useRecorder } from "./useRecorder";

/**
 * Record yourself, hear it back, and compare it with the model. Recording
 * stays on this device. When the microphone is refused or missing, the
 * learner is told and can keep going by speaking without recording.
 */
export function Recorder({
  storageKey,
  model,
  audio,
  onRecorded,
  label = "Record",
  compact = false,
}: {
  storageKey: string;
  model?: PlayableLine;
  audio?: { play: (l: PlayableLine, rate?: number) => Promise<void> };
  onRecorded?: () => void;
  label?: string;
  compact?: boolean;
}) {
  const r = useRecorder(storageKey);
  const mine = useRef<HTMLAudioElement | null>(null);
  const wasRecording = useRef(false);

  useEffect(() => {
    if (wasRecording.current && r.state === "idle" && r.hasRecording) onRecorded?.();
    wasRecording.current = r.state === "recording";
  }, [r.state, r.hasRecording, onRecorded]);

  const playMine = () =>
    new Promise<void>((resolve) => {
      if (!r.url) return resolve();
      const el = new Audio(r.url);
      mine.current = el;
      el.onended = () => resolve();
      el.onerror = () => resolve();
      el.play().catch(() => resolve());
    });

  const btn =
    "inline-flex min-h-11 items-center gap-2 rounded-full border border-border px-4 text-[length:var(--text-sm)] font-semibold disabled:opacity-50";

  return (
    <div className={cn("flex flex-wrap items-center gap-2", compact && "gap-1.5")}>
      {r.state === "recording" ? (
        <button type="button" onClick={r.stop} className={cn(btn, "bg-danger text-white")}>
          <Square size={16} aria-hidden="true" /> Stop · {r.seconds}s
        </button>
      ) : (
        <button
          type="button"
          onClick={r.start}
          disabled={r.state === "unsupported" || r.state === "requesting" || r.state === "denied"}
          className={cn(btn, "bg-accent text-accent-foreground")}
        >
          <Mic size={16} aria-hidden="true" /> {r.hasRecording ? "Record again" : label}
        </button>
      )}
      {r.hasRecording && r.state !== "recording" ? (
        <>
          <button type="button" onClick={() => void playMine()} className={cn(btn, "bg-card hover:bg-surface-1")}>
            Play mine
          </button>
          {model && audio ? (
            <button
              type="button"
              onClick={async () => {
                await playMine();
                await audio.play(model);
              }}
              className={cn(btn, "bg-card hover:bg-surface-1")}
            >
              Mine, then the model
            </button>
          ) : null}
        </>
      ) : null}
      <p role="status" aria-live="polite" className="w-full text-[length:var(--text-xs)] text-muted-foreground empty:hidden">
        {r.state === "requesting"
          ? "Waiting for microphone permission…"
          : r.state === "recording"
            ? "Recording — speak now."
            : r.state === "denied"
              ? "The microphone is blocked. You can still say it aloud without recording, or type your answer."
              : r.state === "unsupported"
                ? "Recording isn't available in this browser. Say it aloud, or type your answer."
                : r.state === "error"
                  ? "No microphone was found. Say it aloud, or type your answer."
                  : ""}
      </p>
    </div>
  );
}
