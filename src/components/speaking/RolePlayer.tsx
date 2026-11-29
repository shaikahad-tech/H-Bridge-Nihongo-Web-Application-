"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import type { ResponseMode } from "@/lib/speaking/standards";
import type { SpeakingItemView, SpeakingLineView, SpeakingModelView } from "@/lib/speaking/types";
import { btnPrimary, btnQuiet, Gloss, Jp, ModelAnswer, type Audio, type ViewOptions } from "./parts";
import { PlayButton } from "./PlayButton";
import { Recorder } from "./Recorder";

interface LearnerTurn {
  key: string;
  hint: string;
  intents: { label: string; next: string | null; models: SpeakingModelView[] }[];
}

/** Rebuild the dialogue graph from the stored lines and model answers (pure). */
export function rolePlayGraph(item: Pick<SpeakingItemView, "lines" | "models">) {
  const partner = new Map<string, SpeakingLineView>();
  for (const l of item.lines) if (l.role === "PARTNER" && l.key) partner.set(l.key, l);
  const learner = new Map<string, LearnerTurn>();
  for (const m of item.models) {
    if (!m.lineKey) continue;
    const t = learner.get(m.lineKey) ?? { key: m.lineKey, hint: m.hint ?? "", intents: [] };
    const idx = m.intentIndex ?? 0;
    t.intents[idx] ??= { label: m.intentLabel ?? "", next: m.next, models: [] };
    t.intents[idx]!.models.push(m);
    learner.set(m.lineKey, t);
  }
  // The start is the one turn no other turn leads to.
  const targets = new Set<string>();
  for (const l of partner.values()) if (l.next) targets.add(l.next);
  for (const t of learner.values()) for (const it of t.intents) if (it?.next) targets.add(it.next);
  const keys = [...partner.keys(), ...learner.keys()];
  const start = keys.find((k) => !targets.has(k)) ?? keys[0] ?? null;
  return { partner, learner, start };
}

type Entry = { who: "partner"; line: SpeakingLineView } | { who: "learner"; model: SpeakingModelView; typed: string };

/** A branching role-play: the partner speaks, you choose what to do and say it, then compare. */
export function RolePlayer({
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
  const graph = useMemo(() => rolePlayGraph(item), [item]);
  const scenario = item.lines.find((l) => l.role === "SCENARIO");
  const [turn, setTurn] = useState<string | null>(null);
  const [log, setLog] = useState<Entry[]>([]);
  const [intent, setIntent] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [typed, setTyped] = useState("");
  const [spoken, setSpoken] = useState(0);
  const [ended, setEnded] = useState(false);
  const live = useRef(true);

  useEffect(() => () => void (live.current = false), []);
  useEffect(() => onProgress(spoken), [spoken, onProgress]);

  // Partner turns play, then move on by themselves (one visit per turn change).
  const visit = useRef(0);
  useEffect(() => {
    if (!turn) return;
    const p = graph.partner.get(turn);
    if (!p) return;
    const mine = ++visit.current;
    setLog((l) => (l.length && l[l.length - 1]!.who === "partner" && (l[l.length - 1] as { line: SpeakingLineView }).line === p ? l : [...l, { who: "partner", line: p }]));
    void (async () => {
      await audio.play(p);
      if (!live.current || mine !== visit.current) return;
      if (p.next) setTurn(p.next);
      else finish();
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [turn]);

  function finish() {
    setTurn(null);
    setEnded(true);
    onReady();
  }

  const learner = turn ? graph.learner.get(turn) : undefined;
  useEffect(() => {
    setIntent(learner && learner.intents.length === 1 ? 0 : null);
    setRevealed(false);
    setTyped("");
  }, [learner]);

  function continueOn() {
    if (!learner || intent === null) return;
    const it = learner.intents[intent]!;
    setLog((l) => [...l, { who: "learner", model: it.models[0]!, typed }]);
    setSpoken((n) => n + 1);
    if (it.next) setTurn(it.next);
    else finish();
  }

  return (
    <div className="space-y-5">
      <section className="rounded-xl border border-border bg-card p-5">
        <h2 className="eyebrow mb-2">Your role</h2>
        {scenario ? (
          <>
            <Jp line={scenario} opts={opts} as="p" className="text-[length:var(--text-md)]" />
            <Gloss text={scenario.gloss} opts={{ ...opts, english: true }} />
          </>
        ) : null}
        {item.partner ? (
          <p className="mt-2 text-[length:var(--text-sm)]">
            You talk to: <Jp line={{ text: item.partner, textExam: item.partner }} opts={opts} />
          </p>
        ) : null}
        {!turn && !ended && log.length === 0 ? (
          <button type="button" className={cn(btnPrimary, "mt-4")} onClick={() => setTurn(graph.start)}>
            Start the conversation
          </button>
        ) : null}
      </section>

      {log.length ? (
        <ol className="space-y-2" aria-label="Conversation so far" aria-live="polite">
          {log.map((e, i) => (
            <li key={i} className={cn("max-w-[85%] rounded-xl border border-border p-3", e.who === "learner" ? "ml-auto bg-surface-1" : "bg-card")}>
              {e.who === "partner" ? (
                <>
                  <div className="flex items-center justify-between gap-2">
                    <span lang="ja" className="text-[length:var(--text-xs)] font-semibold text-muted-foreground">
                      {e.line.speaker ?? "相手"}
                    </span>
                    <PlayButton line={e.line} audio={audio} label="Again" className="min-h-9 px-3" />
                  </div>
                  <Jp line={e.line} opts={opts} as="p" className="mt-1 text-[length:var(--text-md)]" />
                  <Gloss text={e.line.gloss} opts={opts} />
                </>
              ) : (
                <>
                  <span className="text-[length:var(--text-xs)] font-semibold text-muted-foreground">You (model)</span>
                  <Jp line={e.model} opts={opts} as="p" className="mt-1 text-[length:var(--text-md)]" />
                  {e.typed ? <p className="text-[length:var(--text-xs)] text-muted-foreground">You wrote: <span lang="ja">{e.typed}</span></p> : null}
                </>
              )}
            </li>
          ))}
        </ol>
      ) : null}

      {learner ? (
        <section aria-labelledby="rp-you" className="rounded-xl border border-accent bg-card p-5">
          <h2 id="rp-you" className="eyebrow mb-1">
            Your turn
          </h2>
          <p className="text-[length:var(--text-md)] font-semibold">{learner.hint}</p>
          {learner.intents.length > 1 ? (
            <fieldset className="mt-3">
              <legend className="mb-1 text-[length:var(--text-sm)] text-muted-foreground">What do you want to do?</legend>
              <div className="flex flex-wrap gap-2">
                {learner.intents.map((it, k) => (
                  <button key={k} type="button" aria-pressed={intent === k} disabled={revealed} onClick={() => setIntent(k)} className={cn(btnQuiet, intent === k && "bg-accent text-accent-foreground")}>
                    {it.label}
                  </button>
                ))}
              </div>
            </fieldset>
          ) : null}
          {intent !== null ? (
            <div className="mt-4 space-y-3">
              {mode === "spoken" ? (
                <Recorder storageKey={`${item.slug}:turn:${learner.key}`} model={revealed ? learner.intents[intent]!.models[0] : undefined} audio={audio} onRecorded={onRecorded} label="Record my line" compact />
              ) : (
                <label className="block">
                  <span className="mb-1 block text-[length:var(--text-sm)] font-semibold">Type what you would say</span>
                  <input lang="ja" value={typed} onChange={(e) => setTyped(e.target.value)} className="min-h-11 w-full rounded-lg border border-border bg-background px-3 text-[length:var(--text-md)]" />
                </label>
              )}
              {revealed ? (
                <div className="space-y-2">
                  {learner.intents[intent]!.models.map((m, k) => (
                    <ModelAnswer key={k} model={m} opts={opts} audio={audio} index={learner.intents[intent]!.models.length > 1 ? k : undefined} />
                  ))}
                  <button type="button" className={btnPrimary} onClick={continueOn}>
                    Continue
                  </button>
                </div>
              ) : (
                <button type="button" className={btnPrimary} onClick={() => setRevealed(true)}>
                  Compare with the model
                </button>
              )}
            </div>
          ) : null}
        </section>
      ) : null}

      {ended ? <p className="text-[length:var(--text-sm)] font-semibold" role="status">The conversation is over — rate how it went below.</p> : null}
    </div>
  );
}
