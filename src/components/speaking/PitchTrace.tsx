"use client";

import { useEffect, useState } from "react";
import { audioManifest } from "@/lib/listeningAudio";
import { pitchTrace, toSemitones, trimTrace } from "@/lib/speaking/pitch-trace";
import { loadRecording } from "./recordings";

type Trace = (number | null)[];

async function traceOf(data: ArrayBuffer): Promise<Trace | null> {
  try {
    const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return null;
    const ctx = new Ctx();
    const buf = await ctx.decodeAudioData(data);
    void ctx.close();
    return toSemitones(trimTrace(pitchTrace(buf.getChannelData(0), { sampleRate: buf.sampleRate })));
  } catch {
    return null;
  }
}

function path(trace: Trace, w: number, h: number): string {
  const n = Math.max(trace.length - 1, 1);
  const y = (st: number) => h / 2 - Math.max(-8, Math.min(8, st)) * (h / 18);
  let d = "";
  let pen = false;
  trace.forEach((v, i) => {
    if (v === null) {
      pen = false;
      return;
    }
    d += `${pen ? "L" : "M"}${((i / n) * w).toFixed(1)},${y(v).toFixed(1)} `;
    pen = true;
  });
  return d.trim();
}

/**
 * Your pitch next to the model's, as lines over time (semitones around each
 * voice's own middle, so any voice compares). A picture to compare by eye —
 * nothing is scored. The model line needs the generated MP3; the browser
 * voice can't be traced.
 */
export function PitchTrace({ recordingKey, version, modelAudioId }: { recordingKey: string; version: number; modelAudioId: string }) {
  const [mine, setMine] = useState<Trace | null>(null);
  const [model, setModel] = useState<Trace | null>(null);
  const [status, setStatus] = useState("");

  useEffect(() => {
    let live = true;
    void (async () => {
      // The recorder stores the clip as it stops; give the write a moment.
      if (version) await new Promise((r) => window.setTimeout(r, 300));
      const blob = await loadRecording(recordingKey);
      if (!blob) return;
      setStatus("Tracing your pitch…");
      const t = await traceOf(await blob.arrayBuffer());
      if (!live) return;
      setMine(t);
      setStatus(t ? "" : "Couldn't trace this recording.");
    })();
    return () => void (live = false);
  }, [recordingKey, version]);

  useEffect(() => {
    let live = true;
    void (async () => {
      const files = await audioManifest();
      if (!files.has(modelAudioId)) return;
      const res = await fetch(`/audio/${modelAudioId}.mp3`).catch(() => null);
      if (!res?.ok) return;
      const t = await traceOf(await res.arrayBuffer());
      if (live) setModel(t);
    })();
    return () => void (live = false);
  }, [modelAudioId]);

  if (!mine && !model) return status ? <p className="text-[length:var(--text-xs)] text-muted-foreground">{status}</p> : null;
  const W = 280;
  const H = 90;
  return (
    <figure className="mt-2">
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height={H} role="img" aria-label="Pitch over time: your recording and the model" className="max-w-sm rounded-md border border-border bg-background">
        <line x1="0" y1={H / 2} x2={W} y2={H / 2} stroke="var(--color-border)" strokeWidth="1" />
        {model ? <path d={path(model, W, H)} fill="none" stroke="var(--color-muted-foreground)" strokeWidth="2" strokeDasharray="5 4" /> : null}
        {mine ? <path d={path(mine, W, H)} fill="none" stroke="var(--color-accent-strong, var(--color-foreground))" strokeWidth="2.5" /> : null}
      </svg>
      <figcaption className="mt-1 text-[length:var(--text-xs)] text-muted-foreground">
        Solid line: you{model ? " · dashed line: the model" : " (the model line appears once the audio files are generated)"}. Higher = higher pitch.
      </figcaption>
    </figure>
  );
}
