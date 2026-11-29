"use client";

import { useState } from "react";
import { GUIDE_CHECKS, type GuideLevel } from "@/lib/grammar/guide-checks";

export function GuidePractice({ level }: { level: GuideLevel }) {
  const questions = GUIDE_CHECKS[level];
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const correct = questions.filter(q => answers[q.task] === q.answer).length;
  return <form className="space-y-5 rounded-lg border border-border bg-card p-5" onSubmit={e => {
    e.preventDefault();
    setSubmitted(true);
  }}>
    <h3 className="text-lg font-semibold">{level} practice check</h3>
    <p className="text-sm text-muted-foreground">Three original practice questions. Your score applies to this attempt only.</p>
    {questions.map(q => <fieldset key={q.task} className="space-y-2" disabled={submitted}>
      <legend className="font-semibold">{q.task}</legend>
      <p lang="ja">{q.prompt}</p>
      <div className="flex flex-wrap gap-2">{q.choices.map(choice => <label key={choice} className="inline-flex min-h-11 items-center gap-2 rounded-md border border-border px-3">
        <input required type="radio" name={q.task} checked={answers[q.task] === choice}
          onChange={() => setAnswers(previous => ({ ...previous, [q.task]: choice }))} />
        <span lang="ja">{choice}</span>
      </label>)}</div>
      {submitted && <p>{answers[q.task] === q.answer ? "Correct." : `Answer: ${q.answer}.`} {q.explanation}</p>}
    </fieldset>)}
    <p role="status">{submitted && `Score: ${correct} of ${questions.length}`}</p>
    {submitted ? <button type="button" className="min-h-11 underline" onClick={() => {
      setSubmitted(false);
      setAnswers({});
    }}>Try again</button> : <button type="submit" className="min-h-11 rounded-full bg-foreground px-5 text-background">Check answers</button>}
  </form>;
}
