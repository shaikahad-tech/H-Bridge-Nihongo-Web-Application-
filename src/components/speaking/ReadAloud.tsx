"use client";

import { useEffect, useRef, useState } from "react";
import { ListenAlong } from "@/components/reading/ListenAlong";
import { READ_ALOUD_CPM, type ResponseMode } from "@/lib/speaking/standards";
import type { SpeakingItemView } from "@/lib/speaking/types";
import { btnPrimary, btnQuiet, Gloss, Jp, type ViewOptions } from "./parts";
import { Recorder } from "./Recorder";

/** 字/分 when reading `chars` characters in `seconds`. */
export const readAloudPace = (chars: number, seconds: number) => (seconds > 0 ? Math.round((chars / seconds) * 60) : 0);

/** 音読: hear the passage, then read it aloud at a steady pace — timed, and recorded if you like. */
export function ReadAloud({
  item,
  opts,
  mode,
  onRecorded,
  onReady,
  onProgress,
}: {
  item: SpeakingItemView;
  opts: ViewOptions;
  mode: ResponseMode;
  onRecorded: () => void;
  onReady: () => void;
  onProgress: (n: number) => void;
}) {
  const p = item.passage;
  const [current, setCurrent] = useState<number | null>(null);
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [seconds, setSeconds] = useState<number | null>(null);
  const [tick, setTick] = useState(0);
  const timer = useRef(0);
  useEffect(() => () => window.clearInterval(timer.current), []);

  if (!p) return <p className="text-[length:var(--text-sm)]">The passage for this exercise is not available.</p>;
  const target = READ_ALOUD_CPM[item.level];

  function start() {
    setSeconds(null);
    setStartedAt(Date.now());
    setTick(0);
    window.clearInterval(timer.current);
    timer.current = window.setInterval(() => setTick((t) => t + 1), 1000);
  }
  function done() {
    window.clearInterval(timer.current);
    if (startedAt) setSeconds(Math.max(1, Math.round((Date.now() - startedAt) / 1000)));
    setStartedAt(null);
    onProgress(1);
    onReady();
  }
  const pace = seconds ? readAloudPace(p.charCount, seconds) : null;

  return (
    <div className="space-y-5">
      <section className="flex flex-wrap items-center gap-3 rounded-xl border border-border bg-card p-4">
        <ListenAlong blocks={p.blocks.map((b, index) => ({ index, plain: b.plain }))} onCurrent={setCurrent} />
        <span className="text-[length:var(--text-sm)] text-muted-foreground">
          {p.charCount}字 · aim for about {target}字/分 ({Math.round((p.charCount / target) * 60)} s)
        </span>
      </section>

      <article className="space-y-3 rounded-xl border border-border bg-card p-5">
        <Jp line={{ text: p.titleJa, textExam: p.titleJa }} opts={opts} as="h3" className="text-[length:var(--text-lg)] font-semibold" />
        {p.blocks.map((b, i) => (
          <div key={i} className={current === i ? "rounded-md bg-surface-1" : undefined}>
            <Jp line={b} opts={opts} as="p" className="text-[length:var(--text-lg)] leading-loose" />
            {b.translation ? <Gloss text={b.translation} opts={opts} /> : null}
          </div>
        ))}
      </article>

      <section className="space-y-3 rounded-xl border border-border bg-card p-5">
        <h2 className="eyebrow">Read it aloud</h2>
        <div className="flex flex-wrap items-center gap-2">
          {startedAt ? (
            <button type="button" className={btnPrimary} onClick={done}>
              I&apos;ve finished · {tick}s
            </button>
          ) : (
            <button type="button" className={btnPrimary} onClick={start}>
              {seconds ? "Time me again" : "Start the clock"}
            </button>
          )}
          {seconds && !startedAt ? (
            <button type="button" className={btnQuiet} onClick={onReady}>
              Rate it
            </button>
          ) : null}
        </div>
        {mode === "spoken" ? <Recorder storageKey={`${item.slug}:read`} onRecorded={onRecorded} label="Record my reading" /> : null}
        {pace !== null ? (
          <p role="status" className="text-[length:var(--text-md)]">
            Your pace: <strong>{pace}字/分</strong> in {seconds}s —{" "}
            {pace < target * 0.8 ? "a little slow; read it again more smoothly." : pace > target * 1.3 ? "fast; make sure every sound is clear." : "a steady pace."}
          </p>
        ) : null}
      </section>
    </div>
  );
}
