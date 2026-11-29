"use client";

import { useEffect, useMemo, useRef, useState, useTransition } from "react";
import Link from "next/link";
import { ArrowRight, BookMarked, Eye, EyeOff, Languages, RotateCcw, Type } from "lucide-react";
import { submitReadingAttempt } from "@/lib/actions/reading";
import { plainOf } from "@/lib/reading/annotate";
import { charsPerMinute, FORMAT_INFO, type TimerMode } from "@/lib/reading/standards";
import { clock } from "@/lib/reading/timer";
import type { AttemptResult, ReaderMode, ReaderPassage } from "@/lib/reading/types";
import { cn } from "@/lib/cn";
import { JlptBadge } from "@/components/ui/Badge";
import { ListenAlong } from "./ListenAlong";
import { PassageBody } from "./PassageBody";
import { ReadingBanner } from "./ReadingBanner";
import { ReadingQuestions } from "./ReadingQuestions";
import { ReadingText } from "./ReadingText";
import { ReadingTimer, useReadingTimer } from "./ReadingTimer";
import { WordLookup } from "./WordLookup";

const ERROR_TEXT: Record<string, string> = {
  unauthenticated: "Sign in to save your reading.",
  "not-available": "This passage is not available right now.",
  "not-found": "This passage is no longer available.",
  "invalid-response": "Answer every question before checking (Study mode).",
  "invalid-input": "Your answers couldn't be checked — please try again.",
};

const newKey = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : `k-${Date.now()}-${Math.random().toString(36).slice(2)}`;

/**
 * Read a passage in Study or Exam mode, answer, check on the server, then see
 * every option's feedback with the proving span highlighted.
 *
 *   Study — furigana toggle, translations per paragraph, glossary, tap-a-word
 *           (+ add to review), optional listen-along.
 *   Exam  — the test's furigana rule, no translations or glossary, a paced
 *           timer that can be paused, extended or turned off, answers checked
 *           at the end — then the Study view with highlights.
 */
export function PassageReader({
  passage,
  initialMode,
  initialResult = null,
  instruction,
}: {
  passage: ReaderPassage;
  initialMode: ReaderMode;
  initialResult?: AttemptResult | null;
  instruction: { text: string; textExam: string };
}) {
  const [mode, setMode] = useState<ReaderMode>(initialResult?.mode ?? initialMode);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [result, setResult] = useState<AttemptResult | null>(initialResult);
  const [furigana, setFurigana] = useState(passage.furiganaDefault);
  const [allTranslations, setAllTranslations] = useState(false);
  const [large, setLarge] = useState(false);
  const [activeProof, setActiveProof] = useState<string | null>(null);
  const [lookup, setLookup] = useState<{ index: number; origin: HTMLElement | null } | null>(null);
  const [saved, setSaved] = useState<Set<number>>(() => new Set(passage.inReview));
  const [current, setCurrent] = useState<number | null>(null);
  const [error, setError] = useState("");
  const [confirmBlank, setConfirmBlank] = useState(false);
  const [announce, setAnnounce] = useState("");
  const [pending, startTransition] = useTransition();
  const clientKey = useRef(newKey());
  const startedAt = useRef(Date.now());
  const timer = useReadingTimer(passage.paceSeconds, mode === "exam" ? "paced" : "untimed");
  const resultRef = useRef<HTMLHeadingElement>(null);

  const exam = mode === "exam" && !result; // after checking, the Study view
  const answered = passage.questions.filter((q) => answers[q.id]).length;
  const proofs = useMemo(() => (result && activeProof ? (result.questions.find((q) => q.id === activeProof)?.proofs ?? []) : []), [result, activeProof]);

  useEffect(() => {
    if (result && !initialResult) resultRef.current?.focus();
  }, [result, initialResult]);

  function switchMode(next: ReaderMode) {
    if (next === mode || result) return;
    setMode(next);
    timer.reset(passage.paceSeconds, next === "exam" ? "paced" : "untimed");
    startedAt.current = Date.now();
    setConfirmBlank(false);
  }

  function restart() {
    setResult(null);
    setAnswers({});
    setActiveProof(null);
    setError("");
    setConfirmBlank(false);
    clientKey.current = newKey();
    startedAt.current = Date.now();
    timer.reset(passage.paceSeconds, mode === "exam" ? "paced" : "untimed");
    setAnnounce("Starting again.");
  }

  function check() {
    setError("");
    if (mode === "study" && answered < passage.questions.length) {
      setError("Answer every question, then check.");
      return;
    }
    if (mode === "exam" && answered < passage.questions.length && !confirmBlank) {
      setConfirmBlank(true);
      return;
    }
    setConfirmBlank(false);
    const timerMode: TimerMode | null = mode === "exam" ? timer.state.mode : null;
    startTransition(async () => {
      try {
        const r = await submitReadingAttempt({
          slug: passage.slug,
          mode,
          clientKey: clientKey.current,
          startedAt: startedAt.current,
          seconds: Math.max(1, timer.state.elapsed),
          timer: timerMode,
          answers: passage.questions.map((q) => ({ questionId: q.id, answerId: answers[q.id] ?? null })),
        });
        if (!r.ok) {
          setError(ERROR_TEXT[r.error] ?? "Something went wrong. Please try again.");
          return;
        }
        timer.pause();
        setResult(r.result);
        setActiveProof(null);
        setAnnounce(`Checked: ${r.result.correct} of ${r.result.total} correct.`);
      } catch {
        setError("Couldn't reach the server. Your answers are still here — try again.");
      }
    });
  }

  function showProof(questionId: string) {
    const next = activeProof === questionId ? null : questionId;
    setActiveProof(next);
    if (!next) return;
    const q = result?.questions.find((x) => x.id === questionId);
    const first = q?.proofs[0];
    setAnnounce(first ? "Highlighted in the passage." : "");
    requestAnimationFrame(() => {
      const el = first ? document.querySelector(`[data-segment="${first.segmentIndex}"]`) : null;
      const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
      el?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
    });
  }

  const blocks = passage.segments.filter((s) => s.text && s.kind !== "table").map((s) => ({ index: s.index, plain: plainOf(s.text!) }));
  const entry = lookup ? passage.lookups[lookup.index] : null;

  return (
    <div>
      <header className="mb-6">
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <JlptBadge level={passage.level} />
          <span lang="ja" className="jp text-[length:var(--text-sm)] font-semibold">
            {FORMAT_INFO[passage.format].ja}
          </span>
          <span className="text-[length:var(--text-sm)] text-muted-foreground">
            {FORMAT_INFO[passage.format].en} · {passage.charCount}字 · {passage.questionCount} {passage.questionCount === 1 ? "question" : "questions"} · exam pace {clock(passage.paceSeconds)}
          </span>
        </div>
        <h1 className="font-display text-[length:var(--text-2xl)] font-semibold tracking-tight">
          <ReadingText text={passage.titleJa} textExam={passage.titleJaExam} furigana={furigana} exam={exam} className="block" />
          <span className="mt-1 block text-[length:var(--text-md)] font-normal text-muted-foreground">{passage.title}</span>
        </h1>
        <p className="mt-2 max-w-prose text-[length:var(--text-base)] text-muted-foreground">{passage.purpose}</p>
        {passage.history.attempts ? (
          <p className="mt-1 text-[length:var(--text-sm)] text-muted-foreground">
            Read {passage.history.attempts} {passage.history.attempts === 1 ? "time" : "times"}
            {passage.history.best ? ` · best ${passage.history.best.correct} of ${passage.history.best.total}` : ""}
          </p>
        ) : null}
      </header>

      {passage.draft ? <ReadingBanner preview={passage.preview} className="mb-5" /> : null}

      {/* Mode switch (before checking) */}
      {!result ? (
        <div role="group" aria-label="Reading mode" className="mb-4 inline-flex rounded-full border border-border bg-surface-1 p-1">
          {(["study", "exam"] as const).map((m) => (
            <button
              key={m}
              type="button"
              aria-pressed={mode === m}
              onClick={() => switchMode(m)}
              className={cn(
                "inline-flex min-h-11 items-center rounded-full px-5 text-[length:var(--text-sm)] font-semibold",
                mode === m ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {m === "study" ? "Study mode" : "Exam mode"}
            </button>
          ))}
        </div>
      ) : null}
      <p className="mb-4 text-[length:var(--text-sm)] text-muted-foreground">
        {exam
          ? "Exam conditions: readings only for kanji above this level, no translations or glossary. Answers are checked at the end."
          : result
            ? "Every option is explained below. Use “Show in the text” to see the sentence that proves the answer."
            : "Study mode: furigana, translations per paragraph, the glossary and word lookup are on hand."}
      </p>

      {/* Toolbar */}
      <div className="mb-5 flex flex-wrap items-center gap-2">
        {!exam ? (
          <>
            <button
              type="button"
              aria-pressed={furigana}
              onClick={() => setFurigana((f) => !f)}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-card px-4 text-[length:var(--text-sm)] font-semibold hover:bg-surface-1"
            >
              {furigana ? <Eye size={16} aria-hidden="true" /> : <EyeOff size={16} aria-hidden="true" />} Furigana
            </button>
            <button
              type="button"
              aria-pressed={allTranslations}
              onClick={() => setAllTranslations((t) => !t)}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-card px-4 text-[length:var(--text-sm)] font-semibold hover:bg-surface-1"
            >
              <Languages size={16} aria-hidden="true" /> All translations
            </button>
          </>
        ) : null}
        <button
          type="button"
          aria-pressed={large}
          onClick={() => setLarge((l) => !l)}
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-card px-4 text-[length:var(--text-sm)] font-semibold hover:bg-surface-1"
        >
          <Type size={16} aria-hidden="true" /> Larger text
        </button>
        {!exam && blocks.length ? <ListenAlong blocks={blocks} onCurrent={setCurrent} /> : null}
      </div>

      {exam ? (
        <div className="mb-5 space-y-3">
          <ReadingTimer timer={timer} label="Exam pace" />
          <ReadingText as="p" text={instruction.text} textExam={instruction.textExam} exam className="rounded-lg bg-surface-1 px-4 py-3 text-[length:var(--text-base)]" />
        </div>
      ) : null}

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
        <section aria-label="Passage" className={cn("min-w-0", passage.parts ? "" : "rounded-lg border border-border bg-card p-5 sm:p-6")}>
          <PassageBody
            passage={passage}
            exam={exam}
            furigana={furigana}
            allTranslations={allTranslations}
            proofs={proofs}
            lookup={!exam}
            onLookup={(index, origin) => setLookup({ index, origin })}
            currentSegment={current}
            size={large ? "lg" : "md"}
          />
          {!exam && passage.glossary.length ? <Glossary passage={passage} furigana={furigana} saved={saved} onLookup={(i, o) => setLookup({ index: i, origin: o })} /> : null}
          {!exam && passage.grammar.length ? (
            <div className="mt-5 border-t border-border pt-4">
              <h2 className="mb-2 text-[length:var(--text-sm)] font-semibold">Grammar in this passage</h2>
              <ul className="flex flex-wrap gap-2">
                {passage.grammar.map((g) => (
                  <li key={g.slug}>
                    {g.linked ? (
                      <Link href={`/grammar/${encodeURIComponent(g.slug)}`} lang="ja" className="jp inline-flex min-h-11 items-center rounded-full border border-border px-3 text-[length:var(--text-sm)] hover:bg-surface-1">
                        {g.title}
                      </Link>
                    ) : (
                      <span lang="ja" className="jp inline-flex min-h-11 items-center rounded-full border border-border px-3 text-[length:var(--text-sm)] text-muted-foreground">
                        {g.title}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </section>

        <section aria-labelledby="questions-heading" className="min-w-0 lg:sticky lg:top-6 lg:self-start">
          {result ? (
            <ResultSummary result={result} headingRef={resultRef} onRestart={restart} next={passage.next} />
          ) : (
            <h2 id="questions-heading" className="mb-3 font-display text-[length:var(--text-lg)] font-semibold">
              Questions <span className="text-[length:var(--text-sm)] font-normal text-muted-foreground">({answered} of {passage.questions.length} answered)</span>
            </h2>
          )}
          {result ? <h2 id="questions-heading" className="sr-only">Answers and explanations</h2> : null}
          <ReadingQuestions
            questions={passage.questions}
            answers={answers}
            onAnswer={(q, o) => setAnswers((a) => ({ ...a, [q]: o }))}
            result={result}
            exam={exam}
            furigana={exam ? false : furigana}
            disabled={pending}
            activeProof={activeProof}
            onShowProof={showProof}
          />
          {!result ? (
            <div className="mt-5">
              {confirmBlank ? (
                <p className="mb-3 rounded-lg border border-border bg-warning-soft px-4 py-3 text-[length:var(--text-sm)]">
                  {passage.questions.length - answered} {passage.questions.length - answered === 1 ? "question is" : "questions are"} unanswered — they will count as wrong. Check anyway?
                </p>
              ) : null}
              <button
                type="button"
                onClick={check}
                disabled={pending}
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-6 text-[length:var(--text-base)] font-semibold text-accent-foreground hover:bg-accent-hover disabled:opacity-50"
              >
                {pending ? "Checking…" : confirmBlank ? "Check anyway" : "Check answers"}
              </button>
              <p role="alert" className="mt-2 text-[length:var(--text-sm)] text-danger">
                {error}
              </p>
            </div>
          ) : null}
        </section>
      </div>

      <nav aria-label="More passages" className="mt-10 flex flex-wrap justify-between gap-3 border-t border-border pt-5">
        {passage.prev ? (
          <Link href={`/reading/${passage.prev.slug}`} className="inline-flex min-h-11 items-center text-[length:var(--text-sm)] font-semibold text-link hover:underline">
            ← <span lang="ja" className="jp mx-1">{plainOf(passage.prev.titleJa)}</span>
          </Link>
        ) : (
          <span />
        )}
        <Link href={`/reading?level=${passage.level}`} className="inline-flex min-h-11 items-center text-[length:var(--text-sm)] font-semibold text-link hover:underline">
          <BookMarked size={16} aria-hidden="true" className="mr-1.5" /> {passage.level} reading
        </Link>
        {passage.next ? (
          <Link href={`/reading/${passage.next.slug}`} className="inline-flex min-h-11 items-center text-[length:var(--text-sm)] font-semibold text-link hover:underline">
            <span lang="ja" className="jp mx-1">{plainOf(passage.next.titleJa)}</span> →
          </Link>
        ) : (
          <span />
        )}
      </nav>

      <p role="status" aria-live="polite" className="sr-only">
        {announce}
      </p>

      {lookup && entry ? (
        <WordLookup
          entry={entry}
          slug={passage.slug}
          saved={!!entry.vocabularyId && saved.has(entry.vocabularyId)}
          onSaved={(id) => setSaved((s) => new Set(s).add(id))}
          origin={lookup.origin}
          onClose={() => setLookup(null)}
        />
      ) : null}
    </div>
  );
}

function ResultSummary({
  result,
  headingRef,
  onRestart,
  next,
}: {
  result: AttemptResult;
  headingRef: React.RefObject<HTMLHeadingElement>;
  onRestart: () => void;
  next: ReaderPassage["next"];
}) {
  const faster = result.cpm >= result.paceCpm;
  return (
    <div className="mb-5 rounded-lg border border-border bg-surface-1 p-4">
      <h2 ref={headingRef} tabIndex={-1} className="font-display text-[length:var(--text-lg)] font-semibold outline-none">
        {result.correct} of {result.total} correct
      </h2>
      <dl className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1 text-[length:var(--text-sm)]">
        <dt className="text-muted-foreground">Time</dt>
        <dd className="tabular-nums">{clock(result.seconds)}</dd>
        <dt className="text-muted-foreground">Your speed</dt>
        <dd className="tabular-nums">{result.cpm} 字/分</dd>
        <dt className="text-muted-foreground">Exam pace</dt>
        <dd className="tabular-nums">
          {result.paceCpm} 字/分 ({clock(result.paceSeconds)})
        </dd>
      </dl>
      <p className="mt-2 text-[length:var(--text-sm)] text-muted-foreground">
        {faster ? "At or above exam pace." : "Below exam pace for now — speed comes with practice; accuracy first."}
        {result.overTime ? " This attempt went over the time limit." : ""}
        {result.mode === "exam" && result.timerMode === "untimed" ? " Timer was off." : ""}
      </p>
      {result.outdated ? (
        <p className="mt-2 text-[length:var(--text-sm)]">This passage has been revised since this attempt, so a question may read differently now.</p>
      ) : null}
      <div className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={onRestart}
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-card px-4 text-[length:var(--text-sm)] font-semibold hover:bg-surface-1"
        >
          <RotateCcw size={16} aria-hidden="true" /> Read again
        </button>
        {next ? (
          <Link href={`/reading/${next.slug}`} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-4 text-[length:var(--text-sm)] font-semibold text-accent-foreground hover:bg-accent-hover">
            Next passage <ArrowRight size={16} aria-hidden="true" />
          </Link>
        ) : null}
      </div>
    </div>
  );
}

function Glossary({
  passage,
  furigana,
  saved,
  onLookup,
}: {
  passage: ReaderPassage;
  furigana: boolean;
  saved: Set<number>;
  onLookup: (index: number, origin: HTMLElement) => void;
}) {
  return (
    <details className="mt-5 border-t border-border pt-4">
      <summary className="inline-flex min-h-11 cursor-pointer items-center text-[length:var(--text-sm)] font-semibold">Glossary ({passage.glossary.length})</summary>
      <dl className="mt-2 grid gap-2">
        {passage.glossary.map((g) => {
          const lookupIndex = passage.lookups.findIndex((l) => l.base === g.word || (l.reading === g.reading && l.vocabularyId === g.vocabularyId));
          return (
            <div key={g.id} className="flex flex-wrap items-baseline gap-x-3">
              <dt lang="ja" className="jp text-[length:var(--text-base)] font-semibold">
                {furigana ? (
                  <ruby>
                    {g.word}
                    <rp>(</rp>
                    <rt>{g.reading}</rt>
                    <rp>)</rp>
                  </ruby>
                ) : (
                  g.word
                )}
              </dt>
              <dd className="text-[length:var(--text-sm)]">
                {g.meaning}
                {g.vocabularyId && saved.has(g.vocabularyId) ? <span className="ml-2 text-[length:var(--text-xs)] font-semibold text-progress">In review</span> : null}
                {lookupIndex >= 0 && passage.lookups[lookupIndex]?.vocabularyId ? (
                  <button
                    type="button"
                    onClick={(e) => onLookup(lookupIndex, e.currentTarget)}
                    className="ml-2 inline-flex min-h-11 items-center px-1 text-[length:var(--text-xs)] font-semibold text-link hover:underline"
                  >
                    Details<span className="sr-only"> for {g.word}</span>
                  </button>
                ) : null}
              </dd>
            </div>
          );
        })}
      </dl>
    </details>
  );
}
