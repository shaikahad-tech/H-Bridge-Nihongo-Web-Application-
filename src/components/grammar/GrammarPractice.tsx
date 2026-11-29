"use client";

import { useEffect, useId, useRef, useState, useTransition } from "react";
import Link from "next/link";
import { ArrowRight, CircleCheck, CircleX, LoaderCircle, RotateCcw, Undo2 } from "lucide-react";
import { submitGrammarAttempt, type SubmitAttemptResult } from "@/lib/actions/grammar";
import type { PracticeItemView, PointProgress } from "@/lib/grammar/queries";
import type { GradeResult } from "@/lib/grammar/practice";
import { cn } from "@/lib/cn";
import { JpText } from "./JpText";
import { PointStateBadge } from "./GrammarProgress";

type Context = "lesson" | "track-review" | "mixed" | "diagnostic" | "repair";
type Graded = Exclude<GradeResult, { ok: false }>;

const STAGE_LABEL: Record<PracticeItemView["stage"], string> = {
  recognition: "Recognise it",
  "guided-production": "Build it",
  contrast: "Tell them apart",
};

const ERROR_TEXT: Record<string, string> = {
  unauthenticated: "Sign in to save your practice.",
  "not-available": "This item is in editorial review and can't be practised yet.",
  "not-found": "This item is no longer available.",
  "invalid-response": "That answer couldn't be checked — please try again.",
  "invalid-input": "That answer couldn't be checked — please try again.",
};

interface ItemState {
  choice: string | null;
  order: string[];
  match: Record<string, string>;
  result: Graded | null;
}

const blank = (): ItemState => ({ choice: null, order: [], match: {}, result: null });

/**
 * Objective practice with feedback on every option (spec §2 learning reqs 2 & 4,
 * hard reqs 6–7). Native radios, buttons and selects carry the keyboard and
 * screen-reader semantics; status always has text and an icon, never colour
 * alone; nothing animates when reduced motion is requested.
 */
export function GrammarPractice({
  items,
  context,
  heading = "Check your understanding",
  finishHref,
  finishLabel = "Continue",
  showTargets = false,
  onProgress,
}: {
  items: PracticeItemView[];
  context: Context;
  heading?: string;
  finishHref?: string;
  finishLabel?: string;
  showTargets?: boolean;
  onProgress?: (p: PointProgress, slug: string) => void;
}) {
  const [queue, setQueue] = useState<PracticeItemView[]>(items);
  const [index, setIndex] = useState(0);
  const [states, setStates] = useState<Record<string, ItemState>>({});
  const [progress, setProgress] = useState<PointProgress | null>(null);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const [pending, startTransition] = useTransition();
  const headingId = useId();
  const nextRef = useRef<HTMLButtonElement>(null);
  const summaryRef = useRef<HTMLHeadingElement>(null);
  const promptRef = useRef<HTMLSpanElement>(null);
  const moved = useRef(false);

  const item = queue[index];
  const st = (item && states[item.id]) || blank();
  const set = (patch: Partial<ItemState>) => item && setStates((s) => ({ ...s, [item.id]: { ...(s[item.id] ?? blank()), ...patch } }));

  // After checking, the verdict is announced (live region) and focus lands on
  // "Next", so Enter carries on and Shift+Tab reaches the feedback.
  useEffect(() => {
    if (st.result) nextRef.current?.focus();
  }, [st.result]);
  useEffect(() => {
    if (done) summaryRef.current?.focus();
  }, [done]);
  // Moving to the next question puts focus on its prompt (not on first load).
  useEffect(() => {
    if (moved.current) promptRef.current?.focus();
    moved.current = true;
  }, [index, queue]);

  if (!items.length)
    return (
      <p className="rounded-lg border border-border bg-surface-1 px-4 py-3 text-[length:var(--text-sm)] text-muted-foreground">
        No practice items yet.
      </p>
    );

  const ready =
    !!item &&
    (item.kind === "match"
      ? item.pairs.every((p) => !!st.match[p.questionId])
      : item.kind === "order"
        ? st.order.length > 0
        : !!st.choice);

  function check() {
    if (!item || !ready || st.result) return;
    const response =
      item.kind === "match"
        ? { kind: "match" as const, pairs: item.pairs.map((p) => ({ questionId: p.questionId, answerId: st.match[p.questionId]! })) }
        : item.kind === "order"
          ? { kind: "order" as const, answerIds: st.order }
          : { kind: "choice" as const, answerId: st.choice! };
    setError("");
    startTransition(async () => {
      let r: SubmitAttemptResult;
      try {
        r = await submitGrammarAttempt({ exerciseId: item.id, context, response });
      } catch {
        setError("Couldn't reach the server. Check your connection and try again.");
        return;
      }
      if (!r.ok) {
        setError(ERROR_TEXT[r.error] ?? "Something went wrong. Please try again.");
        return;
      }
      set({ result: r.result });
      setProgress(r.progress);
      onProgress?.(r.progress, r.grammarSlug);
    });
  }

  function next() {
    if (index + 1 < queue.length) setIndex(index + 1);
    else setDone(true);
  }

  const results = queue.map((q) => states[q.id]?.result).filter((r): r is Graded => !!r);
  const correctCount = results.filter((r) => r.correct).length;

  if (done) {
    const missed = queue.filter((q) => states[q.id]?.result && !states[q.id]!.result!.correct);
    return (
      <section aria-labelledby={headingId} className="rounded-lg border border-border bg-card p-6">
        <h2 id={headingId} ref={summaryRef} tabIndex={-1} className="font-display text-[length:var(--text-lg)] font-semibold">
          {correctCount === queue.length ? "All correct" : `${correctCount} of ${queue.length} correct`}
        </h2>
        {progress && context === "lesson" ? (
          <div className="mt-3 flex flex-wrap items-center gap-2 text-[length:var(--text-sm)]">
            <span className="text-muted-foreground">This point is now</span>
            <PointStateBadge state={progress.state} complete={progress.complete} />
          </div>
        ) : null}
        <div className="mt-5 flex flex-wrap gap-2">
          {missed.length ? (
            <button
              type="button"
              onClick={() => {
                setQueue(missed);
                setStates((s) => {
                  const copy = { ...s };
                  for (const m of missed) delete copy[m.id];
                  return copy;
                });
                setIndex(0);
                setDone(false);
              }}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-card px-5 text-[length:var(--text-sm)] font-semibold hover:bg-surface-1"
            >
              <RotateCcw size={16} aria-hidden="true" /> Try the {missed.length === 1 ? "missed one" : `${missed.length} missed ones`} again
            </button>
          ) : null}
          {finishHref ? (
            <Link
              href={finishHref}
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-5 text-[length:var(--text-sm)] font-semibold text-accent-foreground hover:bg-accent-hover"
            >
              {finishLabel} <ArrowRight size={16} aria-hidden="true" />
            </Link>
          ) : null}
        </div>
      </section>
    );
  }

  if (!item) return null;
  const groupName = `opt-${item.id}`;

  return (
    <section aria-labelledby={headingId} className="rounded-lg border border-border bg-card p-5 sm:p-6">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <h2 id={headingId} className="font-display text-[length:var(--text-lg)] font-semibold">
          {heading}
        </h2>
        <p className="text-[length:var(--text-sm)] font-semibold text-muted-foreground tabular-nums">
          Question {index + 1} of {queue.length}
        </p>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (st.result) next();
          else check();
        }}
      >
        <fieldset disabled={!!st.result || pending} className="min-w-0">
          <legend className="mb-3 w-full">
            <span className="mb-1 block text-[length:var(--text-2xs)] font-semibold uppercase tracking-wide text-muted-foreground">
              {STAGE_LABEL[item.stage]}
            </span>
            <span ref={promptRef} tabIndex={-1} className="block outline-none">
              <JpText as="span" text={item.prompt} className="block text-[length:var(--text-base)] font-semibold leading-relaxed" />
            </span>
            {item.question && item.kind !== "order" ? (
              <JpText as="span" text={item.question} className="mt-2 block text-[length:var(--text-lg)] leading-relaxed" />
            ) : null}
            {item.kind === "order" ? (
              <span className="mt-2 block text-[length:var(--text-sm)] text-muted-foreground">
                Meaning: <span className="font-semibold text-foreground">{item.question}</span>
              </span>
            ) : null}
          </legend>

          {item.kind === "mcq" || item.kind === "cloze" ? (
            <div className="grid gap-2">
              {item.options.map((o, i) => {
                const fb = st.result?.kind === "choice" ? st.result.options.find((x) => x.id === o.id) : undefined;
                const chosen = st.choice === o.id;
                return (
                  <label
                    key={o.id}
                    className={cn(
                      "flex min-h-11 cursor-pointer items-start gap-3 rounded-lg border px-4 py-3 transition-colors",
                      chosen ? "border-accent bg-accent-soft" : "border-border bg-card hover:bg-surface-1",
                      fb?.isCorrect && "border-progress bg-progress-soft",
                      fb && fb.chosen && !fb.isCorrect && "border-danger bg-danger-soft",
                    )}
                  >
                    <input
                      type="radio"
                      name={groupName}
                      value={o.id}
                      checked={chosen}
                      onChange={() => set({ choice: o.id })}
                      className="mt-1 h-4 w-4 shrink-0 accent-[var(--color-accent)]"
                    />
                    <span className="min-w-0 flex-1">
                      <span className="flex items-start gap-2">
                        <span className="sr-only">Option {i + 1}: </span>
                        <JpText text={o.text} className="text-[length:var(--text-base)]" />
                        {fb ? <OutcomeTag correct={fb.isCorrect} chosen={fb.chosen} /> : null}
                      </span>
                      {fb ? <JpText as="span" text={fb.feedback} className="mt-1 block text-[length:var(--text-sm)] leading-relaxed text-foreground" /> : null}
                    </span>
                  </label>
                );
              })}
            </div>
          ) : null}

          {item.kind === "order" ? <OrderBuilder item={item} state={st} onChange={(order) => set({ order })} /> : null}

          {item.kind === "match" ? (
            <div className="grid gap-3">
              {item.pairs.map((p) => {
                const fb = st.result?.kind === "match" ? st.result.pairs.find((x) => x.questionId === p.questionId) : undefined;
                return (
                  <div key={p.questionId} className="grid gap-1.5 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] sm:items-center sm:gap-3">
                    <label htmlFor={`${p.questionId}-sel`} className="text-[length:var(--text-base)] font-semibold">
                      <JpText text={p.left} />
                    </label>
                    <div>
                      <select
                        id={`${p.questionId}-sel`}
                        value={st.match[p.questionId] ?? ""}
                        onChange={(e) => set({ match: { ...st.match, [p.questionId]: e.target.value } })}
                        className="min-h-11 w-full rounded-lg border border-border bg-card px-3 text-[length:var(--text-base)]"
                        lang="ja"
                      >
                        <option value="" disabled>
                          Choose…
                        </option>
                        {item.options.map((o) => (
                          <option key={o.id} value={o.id}>
                            {/* A native select can't show ruby: give the reading in brackets. */}
                            {o.text.replace(/\[([^\]]*)\]/g, "（$1）")}
                          </option>
                        ))}
                      </select>
                      {fb ? (
                        <p className="mt-1 flex items-start gap-2 text-[length:var(--text-sm)] leading-relaxed">
                          <OutcomeTag correct={fb.correct} chosen />
                          <JpText text={fb.feedback} />
                        </p>
                      ) : null}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : null}
        </fieldset>

        {st.result ? (
          <div role="status" aria-live="polite" className="mt-5 rounded-lg border border-border bg-surface-1 px-4 py-3">
            <p className="flex items-center gap-2 text-[length:var(--text-base)] font-semibold">
              {st.result.correct ? (
                <CircleCheck size={20} aria-hidden="true" className="text-progress" />
              ) : (
                <CircleX size={20} aria-hidden="true" className="text-danger" />
              )}
              {st.result.correct ? "Correct" : "Not quite"}
            </p>
            {st.result.kind === "order" && !st.result.correct ? (
              <p className="mt-2 text-[length:var(--text-sm)]">
                Correct order: <JpText text={st.result.expected.map((t) => t.text).join(" ")} className="font-semibold" />
              </p>
            ) : null}
            <p className="mt-2 text-[length:var(--text-sm)] leading-relaxed">
              <span className="font-semibold">Why: </span>
              <JpText text={st.result.explanation} />
            </p>
            {showTargets && item.target ? (
              <p className="mt-2 text-[length:var(--text-sm)]">
                This practised{" "}
                <Link href={`/grammar/${encodeURIComponent(item.target.slug)}`} className="font-semibold text-link underline-offset-4 hover:underline">
                  <span lang="ja">{item.target.title}</span>
                </Link>
                {item.contrast ? (
                  <>
                    {" "}vs{" "}
                    <Link href={`/grammar/${encodeURIComponent(item.contrast.slug)}`} className="font-semibold text-link underline-offset-4 hover:underline">
                      <span lang="ja">{item.contrast.title}</span>
                    </Link>
                  </>
                ) : null}
                .
              </p>
            ) : null}
          </div>
        ) : null}

        {error ? (
          <p role="alert" className="mt-4 rounded-lg border border-danger bg-danger-soft px-4 py-2 text-[length:var(--text-sm)] font-semibold text-foreground">
            {error}
          </p>
        ) : null}

        <div className="mt-5 flex flex-wrap items-center gap-3">
          {st.result ? (
            <button
              ref={nextRef}
              type="submit"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-6 text-[length:var(--text-sm)] font-semibold text-accent-foreground hover:bg-accent-hover"
            >
              {index + 1 < queue.length ? "Next question" : "See results"} <ArrowRight size={16} aria-hidden="true" />
            </button>
          ) : (
            <button
              type="submit"
              disabled={!ready || pending}
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-6 text-[length:var(--text-sm)] font-semibold text-accent-foreground hover:bg-accent-hover disabled:opacity-50"
            >
              {pending ? <LoaderCircle size={16} aria-hidden="true" className="animate-spin motion-reduce:animate-none" /> : null}
              Check answer
            </button>
          )}
          {!ready && !st.result ? (
            <span className="text-[length:var(--text-xs)] text-muted-foreground">
              {item.kind === "order" ? "Tap words in order to build the sentence." : item.kind === "match" ? "Match every item first." : "Choose an answer first."}
            </span>
          ) : null}
        </div>
      </form>
    </section>
  );
}

function OutcomeTag({ correct, chosen }: { correct: boolean; chosen: boolean }) {
  if (correct)
    return (
      <span className="inline-flex shrink-0 items-center gap-1 text-[length:var(--text-2xs)] font-semibold uppercase tracking-wide">
        <CircleCheck size={14} aria-hidden="true" className="text-progress" /> {chosen ? "Right" : "Answer"}
      </span>
    );
  if (chosen)
    return (
      <span className="inline-flex shrink-0 items-center gap-1 text-[length:var(--text-2xs)] font-semibold uppercase tracking-wide">
        <CircleX size={14} aria-hidden="true" className="text-danger" /> Your choice
      </span>
    );
  return null;
}

/** Guided sentence building: tap words into place; tap a placed word to take it back. */
function OrderBuilder({ item, state, onChange }: { item: PracticeItemView; state: ItemState; onChange: (order: string[]) => void }) {
  const [announce, setAnnounce] = useState("");
  const byId = new Map(item.options.map((o) => [o.id, o]));
  const placed = state.order;
  const bank = item.options.filter((o) => !placed.includes(o.id));
  const fb = state.result?.kind === "order" ? state.result : null;
  const plain = (t: string) => t.replace(/\[[^\]]*\]/g, "");

  return (
    <div className="grid gap-4">
      <div>
        <p className="mb-2 text-[length:var(--text-xs)] font-semibold uppercase tracking-wide text-muted-foreground">Your sentence</p>
        <ol className="flex min-h-14 flex-wrap items-center gap-2 rounded-lg border border-dashed border-border-strong bg-surface-1 p-2" aria-label="Your sentence">
          {placed.length ? (
            placed.map((id, i) => {
              const o = byId.get(id)!;
              const wrongFrom = fb && fb.firstWrong !== null && i >= fb.firstWrong;
              return (
                <li key={id}>
                  <button
                    type="button"
                    onClick={() => {
                      onChange(placed.filter((x) => x !== id));
                      setAnnounce(`Removed ${plain(o.text)}.`);
                    }}
                    className={cn(
                      "inline-flex min-h-11 items-center gap-1.5 rounded-lg border bg-card px-3 text-[length:var(--text-base)]",
                      wrongFrom ? "border-danger" : "border-border",
                    )}
                    aria-label={`${plain(o.text)}, position ${i + 1}. Remove`}
                  >
                    <JpText text={o.text} />
                    {!fb ? <Undo2 size={14} aria-hidden="true" className="text-muted-foreground" /> : null}
                  </button>
                </li>
              );
            })
          ) : (
            <li className="px-2 text-[length:var(--text-sm)] text-muted-foreground">Tap words below to place them here.</li>
          )}
        </ol>
      </div>
      {!fb ? (
        <div>
          <p className="mb-2 text-[length:var(--text-xs)] font-semibold uppercase tracking-wide text-muted-foreground">Words</p>
          <ul className="flex flex-wrap gap-2" aria-label="Words to choose from">
            {bank.map((o) => (
              <li key={o.id}>
                <button
                  type="button"
                  onClick={() => {
                    onChange([...placed, o.id]);
                    setAnnounce(`Added ${plain(o.text)}, position ${placed.length + 1}.`);
                  }}
                  className="inline-flex min-h-11 items-center rounded-lg border border-border bg-card px-3 text-[length:var(--text-base)] hover:bg-surface-1"
                >
                  <JpText text={o.text} />
                </button>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <ul className="grid gap-1.5 text-[length:var(--text-sm)]" aria-label="Feedback on each word">
          {fb.tokens.map((t) => (
            <li key={t.id} className="flex items-start gap-2">
              <span className="shrink-0 font-semibold">
                <JpText text={t.text} />
                {!t.isCorrect ? <span className="ml-1 text-muted-foreground">(not needed)</span> : null}:
              </span>
              <JpText text={t.feedback} />
            </li>
          ))}
        </ul>
      )}
      <p className="sr-only" role="status" aria-live="polite">
        {announce}
      </p>
    </div>
  );
}
