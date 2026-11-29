"use client";

import { useCallback, useEffect, useRef, useState, useTransition } from "react";
import Link from "next/link";
import { ArrowRight, BookMarked } from "lucide-react";
import { addSpeakingToReview, submitSpeakingAttempt } from "@/lib/actions/speaking";
import { cn } from "@/lib/cn";
import type { ResponseMode } from "@/lib/speaking/standards";
import type { SpeakingAttemptResult, SpeakingItemView } from "@/lib/speaking/types";
import { ExamOptions, ExchangeDrill } from "./ExchangeDrill";
import { btn, btnPrimary, btnQuiet, ModelAnswer, SpeakingBanner, type FuriganaMode, type ViewOptions } from "./parts";
import { PatternDrill } from "./PatternDrill";
import { PronunciationTask } from "./PronunciationTask";
import { ReadAloud } from "./ReadAloud";
import { RolePlayer } from "./RolePlayer";
import { EMPTY_RATING, SelfRating, type Rating } from "./SelfRating";
import { ShadowingPlayer } from "./ShadowingPlayer";
import { TalkTask } from "./TalkTask";
import { useLineAudio } from "./useLineAudio";

const ERROR_TEXT: Record<string, string> = {
  unauthenticated: "Sign in to save your practice.",
  "not-available": "This exercise is not available right now.",
  "not-found": "This exercise is no longer available.",
  "invalid-response": "Choose one of the three options first.",
  "invalid-input": "Your practice couldn't be saved — please try again.",
};

const newKey = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : `k-${Date.now()}-${Math.random().toString(36).slice(2)}`;

/**
 * One speaking exercise. The learner chooses how to answer — aloud
 * (recorded on this device or not), typed, or, for exam-style items, by
 * choosing only — works through the exercise, rates it with four checks and
 * saves. Exam-style items end with the three options, graded on the server.
 */
export function SpeakingPlayer({ item }: { item: SpeakingItemView }) {
  const examShaped = item.kind === "quick-response" || item.kind === "verbal-expression";
  const [opts, setOpts] = useState<ViewOptions>({ furigana: "all", english: true });
  const [mode, setMode] = useState<ResponseMode>("spoken");
  const [ready, setReady] = useState(false);
  const [recorded, setRecorded] = useState(false);
  const [prompts, setPrompts] = useState(0);
  const [keywords, setKeywords] = useState<{ hits: number; total: number } | null>(null);
  const [rating, setRating] = useState<Rating>(EMPTY_RATING);
  const [choiceId, setChoiceId] = useState<string | null>(null);
  const [result, setResult] = useState<SpeakingAttemptResult | null>(null);
  const [error, setError] = useState("");
  const [inReview, setInReview] = useState(item.inReview);
  const [round, setRound] = useState(0);
  const [pending, startTransition] = useTransition();
  const audio = useLineAudio();
  const clientKey = useRef(newKey());
  const startedAt = useRef(Date.now());
  const resultRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (result) resultRef.current?.focus();
  }, [result]);

  const onReady = useCallback(() => setReady(true), []);
  const onRecorded = useCallback(() => setRecorded(true), []);
  const onProgress = useCallback((n: number) => setPrompts(n), []);

  function restart(nextMode = mode) {
    audio.stop();
    setMode(nextMode);
    setReady(false);
    setRecorded(false);
    setPrompts(0);
    setKeywords(null);
    setRating(EMPTY_RATING);
    setChoiceId(null);
    setResult(null);
    setError("");
    clientKey.current = newKey();
    startedAt.current = Date.now();
    setRound((r) => r + 1);
  }

  function save() {
    setError("");
    startTransition(async () => {
      const res = await submitSpeakingAttempt({
        slug: item.slug,
        clientKey: clientKey.current,
        startedAt: startedAt.current,
        seconds: Math.round((Date.now() - startedAt.current) / 1000),
        responseMode: mode,
        recorded,
        rating,
        choiceId: examShaped ? choiceId : null,
        keywords,
        promptsDone: examShaped ? 1 : Math.min(prompts, item.promptCount),
      });
      if (res.ok) setResult(res.result);
      else setError(ERROR_TEXT[res.error] ?? "Something went wrong.");
    });
  }

  const shared = { item, opts, audio, mode, onRecorded, onReady, onProgress };
  const body = (() => {
    switch (item.kind) {
      case "quick-response":
      case "verbal-expression":
        return <ExchangeDrill {...shared} />;
      case "shadowing":
        return <ShadowingPlayer {...shared} />;
      case "pattern":
        return <PatternDrill {...shared} />;
      case "role-play":
        return <RolePlayer {...shared} />;
      case "read-aloud":
        return <ReadAloud {...shared} />;
      case "retell":
      case "speech":
        return <TalkTask {...shared} onKeywords={setKeywords} />;
      case "pronunciation":
        return <PronunciationTask {...shared} />;
    }
  })();

  const modes: { value: ResponseMode; label: string }[] = [
    { value: "spoken", label: "Speak" },
    { value: "typed", label: "Type" },
    ...(examShaped ? [{ value: "chosen" as const, label: "Choose only" }] : []),
  ];

  return (
    <div className="space-y-6">
      {item.draft ? <SpeakingBanner /> : null}

      <section aria-label="Practice settings" className="flex flex-wrap items-end gap-4">
        <fieldset>
          <legend className="mb-1 text-[length:var(--text-xs)] font-semibold text-muted-foreground">Answer by</legend>
          <div className="flex gap-1">
            {modes.map((m) => (
              <button key={m.value} type="button" aria-pressed={mode === m.value} onClick={() => restart(m.value)} className={cn(btnQuiet, mode === m.value && "bg-accent text-accent-foreground")}>
                {m.label}
              </button>
            ))}
          </div>
        </fieldset>
        <label className="text-[length:var(--text-xs)] font-semibold text-muted-foreground">
          Furigana
          <select
            value={opts.furigana}
            onChange={(e) => setOpts({ ...opts, furigana: e.target.value as FuriganaMode })}
            className="ml-2 min-h-11 rounded-full border border-border bg-card px-3 text-[length:var(--text-sm)] text-foreground"
          >
            <option value="all">All</option>
            <option value="exam">Like the test</option>
            <option value="none">None</option>
          </select>
        </label>
        <label className="flex min-h-11 items-center gap-2 text-[length:var(--text-sm)]">
          <input type="checkbox" className="h-5 w-5" checked={opts.english} onChange={(e) => setOpts({ ...opts, english: e.target.checked })} />
          English
        </label>
        {item.kind !== "read-aloud" && ![...item.lines, ...item.models, ...item.choices].some(line => audio.canPlay(line.audioId)) ? <p className="text-[length:var(--text-xs)] text-muted-foreground">Japanese audio is unavailable for this exercise on this device. You can practise with the text.</p> : null}
      </section>

      <div key={round}>{body}</div>

      {ready ? (
        <section aria-labelledby="sp-finish" className="space-y-4">
          <h2 id="sp-finish" className="font-display text-[length:var(--text-lg)] font-semibold">
            {result ? "Saved" : "Finish"}
          </h2>
          {examShaped ? <ExamOptions item={item} opts={opts} audio={audio} value={choiceId} onChange={setChoiceId} result={result} /> : null}
          {!result ? (
            <>
              <SelfRating value={rating} onChange={setRating} spoken={mode !== "chosen"} />
              <div className="flex flex-wrap items-center gap-3">
                <button type="button" className={btnPrimary} onClick={save} disabled={pending || (examShaped && !choiceId)}>
                  {examShaped ? "Check and save" : "Save"}
                </button>
                {examShaped && !choiceId ? <span className="text-[length:var(--text-sm)] text-muted-foreground">Choose an option to check.</span> : null}
              </div>
              {error ? (
                <p role="alert" className="text-[length:var(--text-sm)] font-semibold text-danger">
                  {error}
                </p>
              ) : null}
            </>
          ) : (
            <div className="space-y-3 rounded-xl border border-border bg-card p-5">
              <h3 ref={resultRef} tabIndex={-1} className="text-[length:var(--text-md)] font-semibold">
                {result.comfortable
                  ? "Comfortable — all four checks" + (result.isCorrect ? " and the best reply." : ".")
                  : result.isCorrect === false
                    ? "Not quite — see why each option is or isn't the best reply above."
                    : "Saved. Go again until all four checks are true."}
              </h3>
              {mode === "chosen" && examShaped ? item.models.map((m, i) => <ModelAnswer key={i} model={m} opts={opts} audio={audio} index={item.models.length > 1 ? i : undefined} />) : null}
              <div className="flex flex-wrap gap-2">
                <button type="button" className={btnQuiet} onClick={() => restart()}>
                  Practise again
                </button>
                {item.reviewable ? (
                  <button
                    type="button"
                    className={btnQuiet}
                    disabled={inReview}
                    onClick={async () => {
                      const r = await addSpeakingToReview({ slug: item.slug });
                      if (r.ok) setInReview(true);
                    }}
                  >
                    <BookMarked size={16} aria-hidden="true" /> {inReview ? "In your review" : "Add to review"}
                  </button>
                ) : null}
                {item.next ? (
                  <Link href={`/speaking/${item.next.slug}`} className={cn(btn, "bg-accent text-accent-foreground")}>
                    Next: {item.next.title} <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                ) : (
                  <Link href={`/speaking?level=${item.level.toLowerCase()}`} className={btnQuiet}>
                    Back to Speaking
                  </Link>
                )}
              </div>
            </div>
          )}
        </section>
      ) : null}
    </div>
  );
}
