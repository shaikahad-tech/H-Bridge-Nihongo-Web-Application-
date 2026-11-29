"use client";

import { useState } from "react";
import type { PointProgress, PracticeItemView } from "@/lib/grammar/queries";
import { GrammarPractice } from "./GrammarPractice";
import { GrammarReviewButton } from "./GrammarReviewButton";

/**
 * Sections 6 and 7 of the point page (spec §3): the check for understanding,
 * then "Add to review" with the current state — sharing one progress state so
 * the badge updates as soon as the check is passed.
 */
export function PointLearningPanel({
  slug,
  items,
  initial,
  next,
  tutor,
}: {
  slug: string;
  items: PracticeItemView[];
  initial: PointProgress;
  next: { href: string; label: string } | null;
  tutor?: React.ReactNode;
}) {
  const [progress, setProgress] = useState<PointProgress>(initial);
  return (
    <>
      <div id="practice" className="scroll-mt-24">
        <GrammarPractice
          items={items}
          context="lesson"
          finishHref={next?.href}
          finishLabel={next?.label}
          onProgress={(p) => setProgress(p)}
        />
      </div>
      <section aria-labelledby="keep-heading" className="rounded-lg border border-border bg-card p-5 sm:p-6">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <h2 id="keep-heading" className="font-display text-[length:var(--text-lg)] font-semibold">
            Keep it
          </h2>
          {tutor}
        </div>
        <GrammarReviewButton
          key={`${progress.state}-${progress.complete}-${progress.checkPassed}`}
          slug={slug}
          initial={{
            inReview: progress.inReview,
            skipped: progress.skipped,
            state: progress.state,
            complete: progress.complete,
            checkPassed: progress.checkPassed,
          }}
        />
        {progress.inReview && progress.mastery !== null ? (
          <p className="mt-2 text-[length:var(--text-xs)] text-muted-foreground">
            Review mastery: <span className="font-semibold text-foreground tabular-nums">{Math.round(progress.mastery * 100)}%</span>
          </p>
        ) : null}
      </section>
    </>
  );
}
