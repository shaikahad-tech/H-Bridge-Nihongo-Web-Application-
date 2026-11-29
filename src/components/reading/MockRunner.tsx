"use client";

import { useCallback, useEffect, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, CircleCheck, Send } from "lucide-react";
import { finishReadingMock, saveMockProgress } from "@/lib/actions/reading";
import { plainOf } from "@/lib/reading/annotate";
import { FORMAT_INFO } from "@/lib/reading/standards";
import type { MockRun } from "@/lib/reading/types";
import { cn } from "@/lib/cn";
import { PassageBody } from "./PassageBody";
import { ReadingBanner } from "./ReadingBanner";
import { ReadingQuestions } from "./ReadingQuestions";
import { ReadingText } from "./ReadingText";
import { ReadingTimer, useReadingTimer } from "./ReadingTimer";

type SaveState = "idle" | "saving" | "saved" | "error";

/**
 * A timed mock reading section under exam conditions: every passage of the
 * set in test order, one timer for the section (pause / extend / off), answers
 * saved as you go and graded only when you hand in.
 */
export function MockRunner({ run, instructions }: { run: MockRun; instructions: Record<string, { text: string; textExam: string }> }) {
  const router = useRouter();
  const [answers, setAnswers] = useState<Record<string, string>>(run.answers);
  const [index, setIndex] = useState(0);
  const [save, setSave] = useState<SaveState>("idle");
  const [confirm, setConfirm] = useState(false);
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();
  const timer = useReadingTimer(run.timeLimitSec, run.timerMode, run.elapsedSec);
  const perPassage = useRef<Record<string, number>>({});
  const lastElapsed = useRef(timer.state.elapsed);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const dirty = useRef(false);

  const current = run.passages[index]!;
  const questions = run.passages.flatMap((p) => p.passage.questions);
  const answered = questions.filter((q) => answers[q.id]).length;

  // Charge each active second to the passage on screen (speed per passage).
  useEffect(() => {
    const delta = timer.state.elapsed - lastElapsed.current;
    lastElapsed.current = timer.state.elapsed;
    if (delta > 0) perPassage.current[current.attemptId] = (perPassage.current[current.attemptId] ?? 0) + delta;
  }, [timer.state.elapsed, current.attemptId]);

  const payload = useCallback(
    () => ({
      mockId: run.id,
      answers: questions.map((q) => ({ questionId: q.id, answerId: answers[q.id] ?? null })),
      elapsedSec: timer.state.elapsed,
      timer: timer.state.mode,
      passageSeconds: perPassage.current,
    }),
    [run.id, questions, answers, timer.state.elapsed, timer.state.mode],
  );

  const persist = useCallback(async () => {
    setSave("saving");
    try {
      const r = await saveMockProgress(payload());
      if (r.ok && r.finished) router.replace(`/reading/mock/result/${run.id}`);
      setSave(r.ok ? "saved" : "error");
      if (r.ok) dirty.current = false;
    } catch {
      setSave("error");
    }
  }, [payload, router, run.id]);

  // Save shortly after each answer, every 30 s of reading, and when the tab is hidden.
  useEffect(() => {
    if (!dirty.current) return;
    const t = window.setTimeout(persist, 800);
    return () => window.clearTimeout(t);
  }, [answers, persist]);
  useEffect(() => {
    if (timer.state.elapsed > 0 && timer.state.elapsed % 30 === 0) void persist();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timer.state.elapsed]);
  useEffect(() => {
    const onHide = () => {
      if (document.visibilityState === "hidden") void persist();
    };
    document.addEventListener("visibilitychange", onHide);
    return () => document.removeEventListener("visibilitychange", onHide);
  }, [persist]);

  function go(i: number) {
    setIndex(i);
    requestAnimationFrame(() => headingRef.current?.focus());
  }

  function handIn() {
    if (answered < questions.length && !confirm) {
      setConfirm(true);
      return;
    }
    setConfirm(false);
    setError("");
    startTransition(async () => {
      try {
        const r = await finishReadingMock(payload());
        if (r.ok) router.push(`/reading/mock/result/${r.mockId}`);
        else setError("Your section couldn't be handed in. Your answers are saved — try again.");
      } catch {
        setError("Couldn't reach the server. Your answers are saved — try again.");
      }
    });
  }

  const p = current.passage;
  const instruction = instructions[p.format];
  return (
    <div>
      <header className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="eyebrow mb-1">
            {run.level} mock reading section {run.set}
            {run.preview ? " · preview" : ""}
          </p>
          <h1 ref={headingRef} tabIndex={-1} className="font-display text-[length:var(--text-xl)] font-semibold outline-none">
            <span lang="ja" className="jp">{FORMAT_INFO[p.format].ja}</span> · passage {index + 1} of {run.passages.length}
          </h1>
        </div>
        <p className="text-[length:var(--text-sm)] text-muted-foreground" aria-live="polite">
          {answered} of {questions.length} answered ·{" "}
          {save === "saving" ? "Saving…" : save === "saved" ? "Saved" : save === "error" ? "Not saved — will retry" : "Answers save as you go"}
        </p>
      </header>

      {run.preview ? <ReadingBanner preview className="mb-4" /> : null}
      <div className="mb-4">
        <ReadingTimer timer={timer} label="Section time" />
      </div>

      <nav aria-label="Passages in this section" className="mb-5 flex flex-wrap gap-2">
        {run.passages.map((x, i) => {
          const done = x.passage.questions.every((q) => answers[q.id]);
          return (
            <button
              key={x.attemptId}
              type="button"
              aria-current={i === index ? "step" : undefined}
              onClick={() => go(i)}
              className={cn(
                "inline-flex min-h-11 items-center gap-1.5 rounded-full border px-4 text-[length:var(--text-sm)]",
                i === index ? "border-transparent bg-foreground font-semibold text-background" : "border-border bg-card hover:bg-surface-1",
              )}
            >
              {done ? <CircleCheck size={14} aria-hidden="true" /> : null}
              {i + 1} <span lang="ja" className="jp">{FORMAT_INFO[x.passage.format].ja}</span>
              {done ? <span className="sr-only">(answered)</span> : null}
            </button>
          );
        })}
      </nav>

      {instruction ? (
        <ReadingText as="p" text={instruction.text} textExam={instruction.textExam} exam className="mb-4 rounded-lg bg-surface-1 px-4 py-3 text-[length:var(--text-base)]" />
      ) : null}

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
        <section aria-label={`Passage: ${plainOf(p.titleJa)}`} className={cn("min-w-0", p.parts ? "" : "rounded-lg border border-border bg-card p-5 sm:p-6")}>
          <PassageBody passage={p} exam furigana={false} allTranslations={false} />
        </section>
        <section aria-label="Questions" className="min-w-0 lg:sticky lg:top-6 lg:self-start">
          <ReadingQuestions
            questions={p.questions}
            answers={answers}
            onAnswer={(q, o) => {
              dirty.current = true;
              setAnswers((a) => ({ ...a, [q]: o }));
            }}
            result={null}
            exam
            furigana={false}
            disabled={pending}
            idPrefix={`m${index}`}
          />
          <div className="mt-5 flex flex-wrap gap-2">
            <button
              type="button"
              disabled={index === 0}
              onClick={() => go(index - 1)}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-card px-4 text-[length:var(--text-sm)] font-semibold hover:bg-surface-1 disabled:opacity-40"
            >
              <ArrowLeft size={16} aria-hidden="true" /> Previous
            </button>
            {index < run.passages.length - 1 ? (
              <button
                type="button"
                onClick={() => go(index + 1)}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-card px-4 text-[length:var(--text-sm)] font-semibold hover:bg-surface-1"
              >
                Next passage <ArrowRight size={16} aria-hidden="true" />
              </button>
            ) : null}
          </div>
        </section>
      </div>

      <div className="mt-8 border-t border-border pt-5">
        {confirm ? (
          <p className="mb-3 rounded-lg border border-border bg-warning-soft px-4 py-3 text-[length:var(--text-sm)]">
            {questions.length - answered} {questions.length - answered === 1 ? "question is" : "questions are"} unanswered and will count as wrong. Hand in anyway?
          </p>
        ) : null}
        <button
          type="button"
          onClick={handIn}
          disabled={pending}
          className="inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-6 text-[length:var(--text-base)] font-semibold text-accent-foreground hover:bg-accent-hover disabled:opacity-50"
        >
          <Send size={16} aria-hidden="true" /> {pending ? "Handing in…" : confirm ? "Hand in anyway" : "Hand in the section"}
        </button>
        <p role="alert" className="mt-2 text-[length:var(--text-sm)] text-danger">
          {error}
        </p>
      </div>
    </div>
  );
}
