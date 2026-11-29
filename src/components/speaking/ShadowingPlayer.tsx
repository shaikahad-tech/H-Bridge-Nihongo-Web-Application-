"use client";

import { useEffect, useRef, useState } from "react";
import { Repeat } from "lucide-react";
import { cn } from "@/lib/cn";
import type { ResponseMode } from "@/lib/speaking/standards";
import type { SpeakingItemView } from "@/lib/speaking/types";
import { btnPrimary, btnQuiet, Gloss, Jp, type Audio, type ViewOptions } from "./parts";
import { PlayButton } from "./PlayButton";
import { Recorder } from "./Recorder";

const RATES = [
  { value: 0.8, label: "0.8×" },
  { value: 1, label: "1.0×" },
  { value: 1.2, label: "1.2×" },
];

/** Pause after a line in "repeat" style: long enough to say it (≈ 0.25 s a character, at least 1.5 s). */
export const repeatGapMs = (plain: string, rate: number) => Math.max(1500, Math.round((plain.replace(/\s/g, "").length * 250) / rate));

const sleep = (ms: number) => new Promise((r) => window.setTimeout(r, ms));

/**
 * Shadowing: speak along with the model (overlap) or right after it
 * (repeat), at 0.8×, 1.0× or 1.2×, one line or an A–B stretch on a loop, and
 * record a line to compare with the model.
 */
export function ShadowingPlayer({
  item,
  opts,
  audio,
  mode,
  onRecorded,
  onProgress,
  onReady,
}: {
  item: SpeakingItemView;
  opts: ViewOptions;
  audio: Audio;
  mode: ResponseMode;
  onRecorded: () => void;
  onProgress: (n: number) => void;
  onReady: () => void;
}) {
  const lines = item.lines;
  const [rate, setRate] = useState(1);
  const [style, setStyle] = useState<"overlap" | "repeat">("overlap");
  const [showText, setShowText] = useState(true);
  const [a, setA] = useState(0);
  const [b, setB] = useState(lines.length - 1);
  const [loop, setLoop] = useState(false);
  const [running, setRunning] = useState(false);
  const [current, setCurrent] = useState<number | null>(null);
  const [done, setDone] = useState<Set<number>>(new Set());
  const stopRef = useRef(false);

  useEffect(() => onProgress(done.size), [done, onProgress]);
  useEffect(() => () => void (stopRef.current = true), []);

  async function run(from: number, to: number) {
    stopRef.current = false;
    setRunning(true);
    do {
      for (let i = from; i <= to && !stopRef.current; i++) {
        setCurrent(i);
        await audio.play(lines[i]!, rate);
        if (stopRef.current) break;
        if (style === "repeat") await sleep(repeatGapMs(lines[i]!.plain, rate));
        setDone((d) => new Set(d).add(i));
      }
    } while (loop && !stopRef.current);
    setCurrent(null);
    setRunning(false);
  }

  function stop() {
    stopRef.current = true;
    audio.stop();
    setRunning(false);
    setCurrent(null);
  }

  return (
    <div className="space-y-5">
      <section aria-label="Shadowing settings" className="flex flex-wrap items-end gap-4 rounded-xl border border-border bg-card p-4">
        <fieldset>
          <legend className="mb-1 text-[length:var(--text-xs)] font-semibold text-muted-foreground">Speed</legend>
          <div className="flex gap-1">
            {RATES.map((r) => (
              <button key={r.value} type="button" aria-pressed={rate === r.value} onClick={() => setRate(r.value)} className={cn(btnQuiet, rate === r.value && "bg-accent text-accent-foreground")}>
                {r.label}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="mb-1 text-[length:var(--text-xs)] font-semibold text-muted-foreground">Style</legend>
          <div className="flex gap-1">
            <button type="button" aria-pressed={style === "overlap"} onClick={() => setStyle("overlap")} className={cn(btnQuiet, style === "overlap" && "bg-accent text-accent-foreground")}>
              Speak along
            </button>
            <button type="button" aria-pressed={style === "repeat"} onClick={() => setStyle("repeat")} className={cn(btnQuiet, style === "repeat" && "bg-accent text-accent-foreground")}>
              Repeat after
            </button>
          </div>
        </fieldset>
        <label className="flex min-h-11 items-center gap-2 text-[length:var(--text-sm)]">
          <input type="checkbox" className="h-5 w-5" checked={showText} onChange={(e) => setShowText(e.target.checked)} />
          Show the text
        </label>
        <div className="flex flex-wrap items-end gap-2">
          <label className="text-[length:var(--text-xs)] font-semibold text-muted-foreground">
            From
            <select value={a} onChange={(e) => setA(Math.min(Number(e.target.value), b))} className="ml-1 min-h-11 rounded-full border border-border bg-card px-3 text-[length:var(--text-sm)]">
              {lines.map((_, i) => (
                <option key={i} value={i}>
                  {i + 1}
                </option>
              ))}
            </select>
          </label>
          <label className="text-[length:var(--text-xs)] font-semibold text-muted-foreground">
            to
            <select value={b} onChange={(e) => setB(Math.max(Number(e.target.value), a))} className="ml-1 min-h-11 rounded-full border border-border bg-card px-3 text-[length:var(--text-sm)]">
              {lines.map((_, i) => (
                <option key={i} value={i}>
                  {i + 1}
                </option>
              ))}
            </select>
          </label>
          <label className="flex min-h-11 items-center gap-2 text-[length:var(--text-sm)]">
            <input type="checkbox" className="h-5 w-5" checked={loop} onChange={(e) => setLoop(e.target.checked)} />
            <Repeat size={14} aria-hidden="true" /> Loop
          </label>
        </div>
        {running ? (
          <button type="button" className={btnPrimary} onClick={stop}>
            Stop
          </button>
        ) : (
          <button type="button" className={btnPrimary} onClick={() => void run(a, b)} disabled={!lines.slice(a, b + 1).every(line => audio.canPlay(line.audioId))}>
            Play lines {a + 1}–{b + 1}
          </button>
        )}
      </section>

      <ol className="space-y-2" aria-label="Lines">
        {lines.map((l, i) => (
          <li key={i} aria-current={current === i ? "true" : undefined} className={cn("rounded-lg border p-3", current === i ? "border-accent bg-surface-1" : "border-border")}>
            <div className="flex flex-wrap items-center gap-2">
              <span className="w-6 text-[length:var(--text-sm)] font-semibold text-muted-foreground">{i + 1}</span>
              <PlayButton line={l} audio={audio} rate={rate} label="Play" onEnded={() => setDone((d) => new Set(d).add(i))} />
              {done.has(i) ? <span className="text-[length:var(--text-xs)] font-semibold text-muted-foreground">✓ practised</span> : null}
            </div>
            {showText ? (
              <div className="mt-2">
                {l.speaker ? <span lang="ja" className="mr-2 text-[length:var(--text-xs)] font-semibold text-muted-foreground">{l.speaker}</span> : null}
                <Jp line={l} opts={opts} as="p" className="inline text-[length:var(--text-md)]" />
                <Gloss text={l.gloss} opts={opts} />
              </div>
            ) : null}
            {mode === "spoken" ? (
              <div className="mt-2">
                <Recorder storageKey={`${item.slug}:line:${i}`} model={l} audio={audio} onRecorded={onRecorded} label="Record this line" compact />
              </div>
            ) : null}
          </li>
        ))}
      </ol>

      <button type="button" className={btnPrimary} onClick={onReady}>
        I&apos;ve finished — rate it
      </button>
    </div>
  );
}
