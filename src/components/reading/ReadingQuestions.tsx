"use client";

import { CircleCheck, CircleMinus, CircleX, Search } from "lucide-react";
import { cn } from "@/lib/cn";
import { JpText } from "@/components/grammar/JpText";
import { QUESTION_TYPE_INFO } from "@/lib/reading/standards";
import type { AttemptResult, GradedQuestion, ReaderQuestion } from "@/lib/reading/types";
import { ReadingText } from "./ReadingText";

const optionNumber = (i: number) => String(i + 1);

/**
 * The questions, as the test asks them: Japanese prompt, four numbered
 * options, native radio buttons (arrow keys move, Space selects). After
 * checking, every option shows why it is right or wrong, and "Show in the
 * text" highlights the proving span.
 */
export function ReadingQuestions({
  questions,
  answers,
  onAnswer,
  result,
  exam,
  furigana,
  disabled = false,
  activeProof,
  onShowProof,
  idPrefix = "rq",
}: {
  questions: ReaderQuestion[];
  answers: Record<string, string>;
  onAnswer: (questionId: string, optionId: string) => void;
  result: AttemptResult | null;
  exam: boolean;
  furigana: boolean;
  disabled?: boolean;
  activeProof?: string | null;
  onShowProof?: (questionId: string) => void;
  idPrefix?: string;
}) {
  if (result) {
    return (
      <ol className="space-y-5">
        {result.questions.map((q, i) => (
          <li key={q.id}>
            <GradedCard q={q} n={i + 1} exam={exam} furigana={furigana} active={activeProof === q.id} onShowProof={onShowProof} />
          </li>
        ))}
      </ol>
    );
  }
  return (
    <ol className="space-y-5">
      {questions.map((q, i) => (
        <li key={q.id}>
          <fieldset disabled={disabled} className="min-w-0 rounded-lg border border-border bg-card p-4 sm:p-5">
            <legend className="sr-only">Question {i + 1}</legend>
            <div className="mb-3 flex items-start gap-3">
              <span aria-hidden="true" className="mt-0.5 inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-surface-2 px-2 text-[length:var(--text-sm)] font-semibold tabular-nums">
                {i + 1}
              </span>
              <ReadingText
                text={q.prompt}
                textExam={q.promptExam}
                exam={exam}
                furigana={furigana}
                as="p"
                className="text-[length:var(--text-base)] font-semibold leading-relaxed"
                id={`${idPrefix}-${q.id}-prompt`}
              />
            </div>
            <div role="radiogroup" aria-labelledby={`${idPrefix}-${q.id}-prompt`} className="grid gap-2">
              {q.options.map((o, j) => {
                const chosen = answers[q.id] === o.id;
                return (
                  <label
                    key={o.id}
                    className={cn(
                      "flex min-h-11 cursor-pointer items-start gap-3 rounded-lg border px-4 py-2.5 transition-colors",
                      chosen ? "border-accent bg-accent-soft" : "border-border bg-card hover:bg-surface-1",
                    )}
                  >
                    <input
                      type="radio"
                      name={`${idPrefix}-${q.id}`}
                      value={o.id}
                      checked={chosen}
                      onChange={() => onAnswer(q.id, o.id)}
                      className="mt-1.5 h-4 w-4 shrink-0 accent-[var(--color-accent)]"
                    />
                    <span aria-hidden="true" className="mt-0.5 w-4 shrink-0 text-[length:var(--text-sm)] font-semibold tabular-nums text-muted-foreground">
                      {optionNumber(j)}
                    </span>
                    <span className="sr-only">Option {optionNumber(j)}: </span>
                    <ReadingText text={o.text} textExam={o.textExam} exam={exam} furigana={furigana} className="text-[length:var(--text-base)] leading-relaxed" />
                  </label>
                );
              })}
            </div>
          </fieldset>
        </li>
      ))}
    </ol>
  );
}

function GradedCard({
  q,
  n,
  exam,
  furigana,
  active,
  onShowProof,
}: {
  q: GradedQuestion;
  n: number;
  exam: boolean;
  furigana: boolean;
  active: boolean;
  onShowProof?: (questionId: string) => void;
}) {
  const blank = q.chosenId === null;
  return (
    <article aria-labelledby={`gq-${q.id}`} className="rounded-lg border border-border bg-card p-4 sm:p-5">
      <div className="mb-3 flex flex-wrap items-start gap-3">
        <span aria-hidden="true" className="mt-0.5 inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-surface-2 px-2 text-[length:var(--text-sm)] font-semibold tabular-nums">
          {n}
        </span>
        <div className="min-w-0 flex-1">
          <h3 id={`gq-${q.id}`} className="text-[length:var(--text-base)] font-semibold leading-relaxed">
            <span className="sr-only">Question {n}: </span>
            <ReadingText text={q.prompt} exam={exam} furigana={furigana} />
          </h3>
          <p className="mt-1 flex flex-wrap items-center gap-2 text-[length:var(--text-sm)]">
            {q.correct ? (
              <span className="inline-flex items-center gap-1.5 font-semibold text-progress">
                <CircleCheck size={18} aria-hidden="true" /> Correct
              </span>
            ) : blank ? (
              <span className="inline-flex items-center gap-1.5 font-semibold text-muted-foreground">
                <CircleMinus size={18} aria-hidden="true" /> Not answered
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 font-semibold text-danger">
                <CircleX size={18} aria-hidden="true" /> Incorrect
              </span>
            )}
            <span className="text-muted-foreground">
              · <span lang="ja">{QUESTION_TYPE_INFO[q.type].ja}</span> ({QUESTION_TYPE_INFO[q.type].en})
            </span>
          </p>
        </div>
      </div>
      <ul className="grid gap-2">
        {q.options.map((o, j) => {
          const chosen = q.chosenId === o.id;
          return (
            <li
              key={o.id}
              className={cn(
                "rounded-lg border px-4 py-2.5",
                o.isCorrect ? "border-progress bg-progress-soft" : chosen ? "border-danger bg-danger-soft" : "border-border bg-card",
              )}
            >
              <div className="flex flex-wrap items-start gap-x-3 gap-y-1">
                <span className="mt-0.5 w-4 shrink-0 text-[length:var(--text-sm)] font-semibold tabular-nums text-muted-foreground">{optionNumber(j)}</span>
                <ReadingText text={o.text} exam={exam} furigana={furigana} className="min-w-0 flex-1 text-[length:var(--text-base)] leading-relaxed" />
                {o.isCorrect ? (
                  <span className="inline-flex items-center gap-1 text-[length:var(--text-xs)] font-semibold text-progress">
                    <CircleCheck size={14} aria-hidden="true" /> Correct answer
                  </span>
                ) : null}
                {chosen && !o.isCorrect ? (
                  <span className="inline-flex items-center gap-1 text-[length:var(--text-xs)] font-semibold text-danger">
                    <CircleX size={14} aria-hidden="true" /> Your answer
                  </span>
                ) : null}
                {chosen && o.isCorrect ? <span className="sr-only">(your answer)</span> : null}
              </div>
              <JpText as="p" text={o.feedback} className="mt-1 pl-7 text-[length:var(--text-sm)] leading-relaxed text-foreground" />
            </li>
          );
        })}
      </ul>
      <p className="mt-3 text-[length:var(--text-sm)] leading-relaxed">
        <span className="font-semibold">Why: </span>
        <JpText text={q.explanation} />
      </p>
      {onShowProof && q.proofs.length ? (
        <button
          type="button"
          aria-pressed={active}
          onClick={() => onShowProof(q.id)}
          className={cn(
            "mt-3 inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-[length:var(--text-sm)] font-semibold",
            active ? "border-accent bg-accent-soft text-link" : "border-border bg-card hover:bg-surface-1",
          )}
        >
          <Search size={16} aria-hidden="true" /> {active ? "Shown in the text" : "Show in the text"}
        </button>
      ) : null}
    </article>
  );
}
