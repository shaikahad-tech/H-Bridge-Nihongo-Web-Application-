"use client";

import { useMemo, useState } from "react";
import { CircleCheck, CircleX, RotateCcw } from "lucide-react";
import { shuffled } from "@/lib/reading/scoring";
import { cn } from "@/lib/cn";
import { JpText } from "@/components/grammar/JpText";

export interface QuizQuestion {
  prompt: string;
  choices: string[];
  answerIndex: number;
  explain?: string;
}

/**
 * A check-for-understanding at the end of a lesson. Grades immediately and
 * explains, so the learner leaves the lesson knowing whether they got it.
 * It does not schedule anything — the review queue does that.
 *
 * Choices are shuffled deterministically per question (seeded by the lesson
 * and question), so the authored position of the right answer — often the
 * same slot in older content — never gives it away, and a reload keeps the order.
 */
export function LessonQuiz({ questions, seed = "" }: { questions: QuizQuestion[]; seed?: string }) {
  const [picked, setPicked] = useState<Record<number, number>>({});
  const order = useMemo(() => questions.map((q, qi) => shuffled(q.choices.map((_, ci) => ci), `${seed}#${qi}`)), [questions, seed]);
  const answered = Object.keys(picked).length;
  const correct = questions.filter((q, i) => picked[i] === q.answerIndex).length;
  const done = answered === questions.length;

  return (
    <div className="surface p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h2 className="eyebrow">Check your understanding</h2>
        {answered > 0 ? (
          <div className="flex items-center gap-2">
            <span className="text-[length:var(--text-sm)] tabular-nums text-muted-foreground">
              {correct} of {questions.length} correct
            </span>
            <button
              type="button"
              onClick={() => setPicked({})}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 text-[length:var(--text-sm)] font-semibold text-muted-foreground hover:bg-surface-1 hover:text-foreground"
            >
              <RotateCcw size={14} aria-hidden="true" /> Reset
            </button>
          </div>
        ) : null}
      </div>

      <ol className="space-y-6">
        {questions.map((q, qi) => {
          const choice = picked[qi];
          const isAnswered = choice !== undefined;
          const right = choice === q.answerIndex;
          return (
            <li key={qi}>
              <fieldset className="min-w-0">
                <legend className="mb-2.5 text-[length:var(--text-base)] font-semibold">
                  <span className="mr-2 tabular-nums text-muted-foreground">{qi + 1}.</span>
                  <JpText text={q.prompt} />
                </legend>
                <div className="grid gap-2 sm:grid-cols-2">
                  {order[qi]!.map((ci) => {
                    const isRight = ci === q.answerIndex;
                    const isPicked = choice === ci;
                    return (
                      <button
                        key={ci}
                        type="button"
                        disabled={isAnswered}
                        aria-pressed={isPicked}
                        onClick={() => setPicked((p) => ({ ...p, [qi]: ci }))}
                        className={cn(
                          "flex min-h-11 items-center justify-between gap-2 rounded-lg border px-4 py-2 text-left text-[length:var(--text-base)] transition-colors disabled:cursor-default",
                          !isAnswered && "border-border bg-card hover:bg-surface-1",
                          isAnswered && isRight && "border-progress bg-progress-soft",
                          isAnswered && isPicked && !isRight && "border-danger bg-danger-soft",
                          isAnswered && !isRight && !isPicked && "border-border",
                        )}
                      >
                        <JpText text={q.choices[ci] ?? ""} />
                        {isAnswered && isRight ? (
                          <span className="inline-flex shrink-0 items-center gap-1 text-[length:var(--text-xs)] font-semibold text-progress">
                            <CircleCheck size={15} aria-hidden="true" /> Correct answer
                          </span>
                        ) : null}
                        {isAnswered && isPicked && !isRight ? (
                          <span className="inline-flex shrink-0 items-center gap-1 text-[length:var(--text-xs)] font-semibold text-danger">
                            <CircleX size={15} aria-hidden="true" /> Your answer
                          </span>
                        ) : null}
                      </button>
                    );
                  })}
                </div>
                <div role="status" aria-live="polite">
                  {isAnswered ? (
                    <p className="mt-2 text-[length:var(--text-sm)] leading-relaxed">
                      <span className={cn("font-semibold", right ? "text-progress" : "text-danger")}>{right ? "Correct." : "Not quite."}</span>{" "}
                      {q.explain ? <JpText text={q.explain} className="text-muted-foreground" /> : null}
                    </p>
                  ) : null}
                </div>
              </fieldset>
            </li>
          );
        })}
      </ol>

      {done ? (
        <p className="mt-5 border-t border-border pt-4 text-[length:var(--text-sm)] text-foreground">
          {correct === questions.length
            ? "All correct."
            : `${correct} of ${questions.length} correct. Re-read the sentences above, then reset and try again.`}
        </p>
      ) : null}
    </div>
  );
}
