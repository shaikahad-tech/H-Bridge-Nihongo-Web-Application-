"use client";

import { useEffect, useRef, useState } from "react";
import { ListenAlong } from "@/components/reading/ListenAlong";
import { cn } from "@/lib/cn";
import { keywordHits } from "@/lib/speaking/recognition";
import { TALK_SECONDS, type ResponseMode } from "@/lib/speaking/standards";
import type { SpeakingItemView } from "@/lib/speaking/types";
import { btnPrimary, btnQuiet, Gloss, Jp, ModelAnswer, type Audio, type ViewOptions } from "./parts";
import { PlayButton } from "./PlayButton";
import { Recorder } from "./Recorder";
import { useRecognition } from "./useRecognition";

/**
 * 要約・説明 (retell) and スピーチ (short speech): prepare against a clock,
 * speak against a clock, then compare with the model and tick the points
 * covered. Optional recognition counts the keywords heard — a hint, not a grade.
 */
export function TalkTask({
  item,
  opts,
  audio,
  mode,
  onRecorded,
  onReady,
  onKeywords,
}: {
  item: SpeakingItemView;
  opts: ViewOptions;
  audio: Audio;
  mode: ResponseMode;
  onRecorded: () => void;
  onReady: () => void;
  onKeywords: (k: { hits: number; total: number } | null) => void;
}) {
  const kind = item.kind === "speech" ? "speech" : "retell";
  const timing = TALK_SECONDS[kind][item.level] ?? { prep: 30, speak: 60 };
  const by = (role: string) => item.lines.filter((l) => l.role === role);
  const source = by("SOURCE");
  const task = by(kind === "speech" ? "PROMPT" : "TASK")[0];
  const keywords = by("KEYWORD");
  const points = by("POINT");
  const frame = by("FRAME");
  const connectors = by("CONNECTOR");
  const [phase, setPhase] = useState<"source" | "prepare" | "speak" | "review">(kind === "retell" ? "source" : "prepare");
  const [clock, setClock] = useState(0);
  const [covered, setCovered] = useState<Set<number>>(new Set());
  const [useRec, setUseRec] = useState(false);
  const [current, setCurrent] = useState<number | null>(null);
  const recog = useRecognition();
  const timer = useRef(0);

  useEffect(() => () => window.clearInterval(timer.current), []);
  function startClock() {
    setClock(0);
    window.clearInterval(timer.current);
    timer.current = window.setInterval(() => setClock((c) => c + 1), 1000);
  }
  function go(next: typeof phase) {
    window.clearInterval(timer.current);
    setPhase(next);
    if (next === "prepare" || next === "speak") startClock();
    if (next === "speak" && useRec) recog.start();
    if (next === "review") {
      if (recog.listening) recog.stop();
      onReady();
    }
  }
  const heard = useRec ? keywordHits(recog.transcript, keywords.map((k) => k.text)) : [];
  useEffect(() => {
    if (phase === "review") onKeywords(useRec && keywords.length ? { hits: heard.length, total: keywords.length } : null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, recog.transcript]);

  const list = (title: string, lines: typeof keywords, cls = "") =>
    lines.length ? (
      <div>
        <h3 className="eyebrow mb-1">{title}</h3>
        <ul className={cn("flex flex-wrap gap-2", cls)}>
          {lines.map((l, i) => (
            <li key={i} className={cn("rounded-full border border-border px-3 py-1", heard.includes(i) && title === "Keywords" && "border-success bg-success-soft")}>
              <Jp line={l} opts={opts} />
              {opts.english ? <span className="ml-1 text-[length:var(--text-xs)] text-muted-foreground">{l.gloss}</span> : null}
              {heard.includes(i) && title === "Keywords" ? <span className="ml-1 text-[length:var(--text-xs)] font-semibold">✓ heard</span> : null}
            </li>
          ))}
        </ul>
      </div>
    ) : null;

  return (
    <div className="space-y-5">
      {kind === "retell" ? (
        <section aria-labelledby="tt-source" className="space-y-3 rounded-xl border border-border bg-card p-5">
          <h2 id="tt-source" className="eyebrow">
            Read or listen first
          </h2>
          {item.passage ? (
            <>
              <ListenAlong blocks={item.passage.blocks.map((b, index) => ({ index, plain: b.plain }))} onCurrent={setCurrent} />
              {phase === "source" || phase === "prepare"
                ? item.passage.blocks.map((b, i) => (
                    <div key={i} className={current === i ? "rounded-md bg-surface-1" : undefined}>
                      <Jp line={b} opts={opts} as="p" className="text-[length:var(--text-md)] leading-loose" />
                      {b.translation ? <Gloss text={b.translation} opts={opts} /> : null}
                    </div>
                  ))
                : <p className="text-[length:var(--text-sm)] text-muted-foreground">The text is hidden while you speak.</p>}
            </>
          ) : (
            <ol className="space-y-2">
              {source.map((l, i) => (
                <li key={i} className="flex flex-wrap items-start gap-2">
                  <PlayButton line={l} audio={audio} label="Hear" className="min-h-9 px-3" />
                  {phase === "source" || phase === "prepare" ? (
                    <div>
                      <Jp line={l} opts={opts} as="p" className="text-[length:var(--text-md)]" />
                      <Gloss text={l.gloss} opts={opts} />
                    </div>
                  ) : null}
                </li>
              ))}
            </ol>
          )}
          {phase === "source" ? (
            <button type="button" className={btnPrimary} onClick={() => go("prepare")}>
              I&apos;ve got it — prepare
            </button>
          ) : null}
        </section>
      ) : null}

      {task ? (
        <section className="rounded-xl border border-border bg-card p-5">
          <h2 className="eyebrow mb-1">{kind === "speech" ? "Your topic" : "Your task"}</h2>
          <Jp line={task} opts={opts} as="p" className="text-[length:var(--text-lg)]" />
          <Gloss text={task.gloss} opts={{ ...opts, english: true }} />
        </section>
      ) : null}

      {phase !== "source" ? (
        <section className="space-y-3 rounded-xl border border-border bg-card p-5">
          {list("Structure", frame, "flex-col items-start")}
          {list("Connectors", connectors)}
          {list("Keywords", keywords)}
        </section>
      ) : null}

      {phase === "prepare" ? (
        <section className="space-y-3 rounded-xl border border-border bg-card p-5">
          <p aria-live="polite" className="text-[length:var(--text-md)] font-semibold">
            Prepare: {Math.max(timing.prep - clock, 0)}s left {clock >= timing.prep ? "— time to speak" : ""}
          </p>
          {recog.supported && mode === "spoken" ? (
            <label className="flex min-h-11 items-start gap-3 text-[length:var(--text-sm)]">
              <input type="checkbox" className="mt-1 h-5 w-5" checked={useRec} onChange={(e) => setUseRec(e.target.checked)} />
              <span>
                Count the keywords I say (optional). Uses your browser&apos;s speech recognition, which may send audio to the browser maker; this app keeps only the
                number of keywords heard — never the words or the audio.
              </span>
            </label>
          ) : null}
          <button type="button" className={btnPrimary} onClick={() => go("speak")}>
            Start speaking
          </button>
        </section>
      ) : null}

      {phase === "speak" ? (
        <section className="space-y-3 rounded-xl border border-accent bg-card p-5">
          <p aria-live="polite" className="text-[length:var(--text-md)] font-semibold">
            Speak: {clock}s of about {timing.speak}s
          </p>
          {mode === "spoken" ? <Recorder storageKey={`${item.slug}:talk`} onRecorded={onRecorded} label="Record" /> : <p className="text-[length:var(--text-sm)]">Say it aloud, or jot notes, then compare.</p>}
          {recog.listening ? <p className="text-[length:var(--text-xs)] text-muted-foreground">Listening for keywords…</p> : null}
          {recog.error ? <p className="text-[length:var(--text-xs)] text-muted-foreground">{recog.error}</p> : null}
          <button type="button" className={btnPrimary} onClick={() => go("review")}>
            I&apos;ve finished
          </button>
        </section>
      ) : null}

      {phase === "review" ? (
        <section className="space-y-3">
          {item.models.map((m, i) => (
            <ModelAnswer key={i} model={m} opts={opts} audio={audio} />
          ))}
          {mode === "spoken" ? <Recorder storageKey={`${item.slug}:talk`} model={item.models[0]} audio={audio} onRecorded={onRecorded} label="Record again" /> : null}
          {points.length ? (
            <fieldset className="rounded-xl border border-border bg-card p-5">
              <legend className="px-1 text-[length:var(--text-sm)] font-semibold">Which points did you cover?</legend>
              {points.map((p, i) => (
                <label key={i} className="flex min-h-11 items-start gap-3">
                  <input
                    type="checkbox"
                    className="mt-1 h-5 w-5"
                    checked={covered.has(i)}
                    onChange={(e) => setCovered((c) => {
                      const n = new Set(c);
                      if (e.target.checked) n.add(i);
                      else n.delete(i);
                      return n;
                    })}
                  />
                  <span>
                    <Jp line={p} opts={opts} />
                    <Gloss text={p.gloss} opts={opts} />
                  </span>
                </label>
              ))}
              <p className="mt-1 text-[length:var(--text-sm)]" aria-live="polite">
                {covered.size} of {points.length} points
              </p>
            </fieldset>
          ) : null}
          {useRec && keywords.length ? (
            <p className="text-[length:var(--text-sm)]">
              Keywords heard: {heard.length} of {keywords.length} (recognition can miss words — it&apos;s a hint, not a score).
            </p>
          ) : null}
          <button type="button" className={btnQuiet} onClick={() => go(kind === "retell" ? "source" : "prepare")}>
            Try again
          </button>
        </section>
      ) : null}
    </div>
  );
}
