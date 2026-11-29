"use client";

import { useEffect, useRef, useState } from "react";
import { CheckCircle2, XCircle } from "lucide-react";
import { cn } from "@/lib/cn";
import { RESPONSE_SECONDS, type ResponseMode } from "@/lib/speaking/standards";
import type { SpeakingAttemptResult, SpeakingItemView } from "@/lib/speaking/types";
import { btnPrimary, btnQuiet, Gloss, Jp, ModelAnswer, type Audio, type ViewOptions } from "./parts";
import { PlayButton } from "./PlayButton";
import { Recorder } from "./Recorder";

/**
 * 即時応答 / 発話表現 as a speaking drill:
 *   1. hear the line (or read the situation),
 *   2. reply within a few seconds — aloud (recorded or not), typed, or skip,
 *   3. compare with the model answers,
 * then the three exam-style options (see ExamOptions).
 */
export function ExchangeDrill({
  item,
  opts,
  audio,
  mode,
  onRecorded,
  onReady,
}: {
  item: SpeakingItemView;
  opts: ViewOptions;
  audio: Audio;
  mode: ResponseMode;
  onRecorded: () => void;
  onReady: () => void;
}) {
  const qr = item.kind === "quick-response";
  const prompt = item.lines.find((l) => l.role === (qr ? "CUE" : "SITUATION"))!;
  const [step, setStep] = useState<"listen" | "reply" | "compare">(mode === "chosen" ? "compare" : "listen");
  const [countdown, setCountdown] = useState<number | null>(null);
  const [typed, setTyped] = useState("");
  const [showCue, setShowCue] = useState(!qr);
  const timer = useRef(0);

  useEffect(() => () => window.clearInterval(timer.current), []);
  useEffect(() => {
    if (mode === "chosen") onReady();
  }, [mode, onReady]);

  function startReply() {
    setStep("reply");
    setCountdown(RESPONSE_SECONDS[item.level]);
    window.clearInterval(timer.current);
    timer.current = window.setInterval(() => setCountdown((c) => (c !== null && c > 0 ? c - 1 : 0)), 1000);
  }

  function compare() {
    window.clearInterval(timer.current);
    setCountdown(null);
    setStep("compare");
    setShowCue(true);
    onReady();
  }

  return (
    <div className="space-y-5">
      <section aria-labelledby="ex-prompt" className="rounded-xl border border-border bg-card p-5">
        <h2 id="ex-prompt" className="eyebrow mb-2">
          {qr ? "You hear" : "The situation"}
        </h2>
        <div className="flex flex-wrap items-center gap-2">
          <PlayButton line={prompt} audio={audio} label={qr ? "Play the line" : "Listen"} onEnded={() => step === "listen" && mode !== "chosen" && startReply()} />
          {qr && !showCue ? (
            <button type="button" className={btnQuiet} onClick={() => setShowCue(true)}>
              Show the text
            </button>
          ) : null}
          {step === "listen" ? (
            <button type="button" className={btnQuiet} onClick={startReply}>
              I&apos;m ready to answer
            </button>
          ) : null}
        </div>
        {showCue ? (
          <div className="mt-3">
            {prompt.speaker ? <span className="mr-2 text-[length:var(--text-xs)] font-semibold text-muted-foreground" lang="ja">{prompt.speaker}：</span> : null}
            <Jp line={prompt} opts={opts} as="p" className="inline text-[length:var(--text-lg)]" />
            <Gloss text={prompt.gloss} opts={opts} className="mt-1" />
          </div>
        ) : (
          <p className="mt-3 text-[length:var(--text-sm)] text-muted-foreground">Listen first — like the test, the line is heard, not read.</p>
        )}
      </section>

      {step === "reply" ? (
        <section aria-labelledby="ex-reply" className="rounded-xl border border-border bg-card p-5">
          <h2 id="ex-reply" className="eyebrow mb-2">
            Your reply
          </h2>
          <p aria-live="polite" className="mb-3 text-[length:var(--text-sm)]">
            {countdown ? `Answer now — ${countdown}s` : "Take your time, then compare."}
          </p>
          {mode === "spoken" ? (
            <Recorder storageKey={`${item.slug}:reply`} onRecorded={onRecorded} label="Record my reply" />
          ) : (
            <label className="block">
              <span className="mb-1 block text-[length:var(--text-sm)] font-semibold">Type what you would say</span>
              <textarea
                lang="ja"
                value={typed}
                onChange={(e) => setTyped(e.target.value)}
                rows={2}
                className="w-full rounded-lg border border-border bg-background px-3 py-2 text-[length:var(--text-md)]"
              />
            </label>
          )}
          <button type="button" className={cn(btnPrimary, "mt-3")} onClick={compare}>
            Compare with the model
          </button>
        </section>
      ) : null}

      {step === "compare" ? (
        <section aria-labelledby="ex-models" className="space-y-3">
          <h2 id="ex-models" className="eyebrow">
            {mode === "chosen" ? "What people say" : "Compare"}
          </h2>
          {typed ? (
            <p className="rounded-lg border border-border p-3 text-[length:var(--text-sm)]">
              You wrote: <span lang="ja" className="jp text-[length:var(--text-md)]">{typed}</span>
            </p>
          ) : null}
          {mode === "chosen" ? (
            <p className="text-[length:var(--text-sm)] text-muted-foreground">Choose the option first; the model answers appear after you check.</p>
          ) : (
            <>
              {item.models.map((m, i) => (
                <ModelAnswer key={i} model={m} opts={opts} audio={audio} index={item.models.length > 1 ? i : undefined} />
              ))}
              {mode === "spoken" ? <Recorder storageKey={`${item.slug}:reply`} model={item.models[0]} audio={audio} onRecorded={onRecorded} label="Record my reply" /> : null}
            </>
          )}
        </section>
      ) : null}
    </div>
  );
}

/**
 * The three exam-style options. Like the test they are heard, numbered 1–3;
 * the text can be shown in Study. After checking, every option shows its text,
 * English and why it is right or wrong.
 */
export function ExamOptions({
  item,
  opts,
  audio,
  value,
  onChange,
  result,
}: {
  item: SpeakingItemView;
  opts: ViewOptions;
  audio: Audio;
  value: string | null;
  onChange: (id: string) => void;
  result: SpeakingAttemptResult | null;
}) {
  const [showText, setShowText] = useState(false);
  const [playingAll, setPlayingAll] = useState(false);
  const checked = !!result;

  async function playAll() {
    setPlayingAll(true);
    for (const c of item.choices) await audio.play(c);
    setPlayingAll(false);
  }

  return (
    <fieldset className="rounded-xl border border-border bg-card p-5" disabled={checked}>
      <legend className="px-1 text-[length:var(--text-md)] font-semibold">Exam check: which reply is best?</legend>
      <div className="mb-3 flex flex-wrap gap-2">
        <button type="button" className={btnQuiet} onClick={() => void playAll()} disabled={playingAll || !item.choices.every(choice => audio.canPlay(choice.audioId))}>
          Play 1 · 2 · 3
        </button>
        {!checked ? (
          <button type="button" className={btnQuiet} onClick={() => setShowText((s) => !s)} aria-pressed={showText}>
            {showText ? "Hide the text" : "Show the text"}
          </button>
        ) : null}
      </div>
      <ul className="space-y-2">
        {item.choices.map((c, i) => {
          const fb = result?.feedback.find((f) => f.choiceId === c.id);
          return (
            <li key={c.id} className={cn("rounded-lg border p-3", fb?.isCorrect ? "border-success bg-success-soft" : fb && value === c.id ? "border-danger bg-danger-soft" : "border-border")}>
              <div className="flex flex-wrap items-center gap-3">
                <label className="flex min-h-11 cursor-pointer items-center gap-2">
                  <input type="radio" name={`opt-${item.slug}`} className="h-5 w-5" checked={value === c.id} onChange={() => onChange(c.id)} />
                  <span className="font-semibold">{i + 1}</span>
                </label>
                <PlayButton line={c} audio={audio} label={`Hear ${i + 1}`} />
                {fb ? (
                  <span className="inline-flex items-center gap-1 text-[length:var(--text-sm)] font-semibold">
                    {fb.isCorrect ? <CheckCircle2 size={16} aria-hidden="true" /> : <XCircle size={16} aria-hidden="true" />}
                    {fb.isCorrect ? "Best reply" : value === c.id ? "Your choice — not the best" : "Not the best"}
                  </span>
                ) : null}
              </div>
              {showText || checked ? <Jp line={c} opts={opts} as="p" className="mt-2 text-[length:var(--text-md)]" /> : null}
              {checked ? (
                <>
                  <p className="text-[length:var(--text-sm)] text-muted-foreground">{c.gloss}</p>
                  <p className="mt-1 text-[length:var(--text-sm)]">{fb?.feedback}</p>
                </>
              ) : null}
            </li>
          );
        })}
      </ul>
    </fieldset>
  );
}
