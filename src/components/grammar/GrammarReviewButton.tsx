"use client";

import { useState, useTransition } from "react";
import { Check, LoaderCircle, Plus, SkipForward, Undo2 } from "lucide-react";
import { setGrammarReview } from "@/lib/actions/grammar";
import type { PointState } from "@/lib/grammar/progress";
import { cn } from "@/lib/cn";
import { PointStateBadge } from "./GrammarProgress";

type Status = { inReview: boolean; skipped: boolean; state: PointState; complete: boolean; checkPassed: boolean };

const ERROR_TEXT: Record<string, string> = {
  unauthenticated: "Sign in to save grammar to your review queue.",
  "not-available": "This point is still in editorial review, so it can't be reviewed yet.",
  "not-found": "This grammar point no longer exists.",
};

/**
 * Add to review / skip / remove, plus the point's current state. Completion
 * needs the check passed AND a review decision (spec §2 learning req 7), so
 * the copy says exactly what is still missing.
 */
export function GrammarReviewButton({ slug, initial, className }: { slug: string; initial: Status; className?: string }) {
  const [status, setStatus] = useState<Status>(initial);
  const [message, setMessage] = useState<string>("");
  const [pending, startTransition] = useTransition();

  function run(intent: "add" | "skip" | "remove") {
    startTransition(async () => {
      try {
        const r = await setGrammarReview({ slug, intent });
        if (!r.ok) {
          setMessage(ERROR_TEXT[r.error] ?? "Something went wrong. Please try again.");
          return;
        }
        setStatus({ inReview: r.inReview, skipped: r.skipped, state: r.progress.state, complete: r.progress.complete, checkPassed: r.progress.checkPassed });
        setMessage(
          intent === "add"
            ? "Added to your review queue."
            : intent === "skip"
              ? "Skipped for now — you can add it to review any time."
              : "Removed from review. Your history is kept if you add it again.",
        );
      } catch {
        setMessage("Couldn't reach the server. Check your connection and try again.");
      }
    });
  }

  const hint = status.complete
    ? "Complete."
    : !status.checkPassed
      ? status.inReview || status.skipped
        ? "Finish the check above to complete this point."
        : "Finish the check above, then add it to review (or skip it) to complete this point."
      : "Check passed — add it to review, or skip it, to complete this point.";

  return (
    <div className={cn("flex flex-col gap-3", className)}>
      <div className="flex flex-wrap items-center gap-2">
        <PointStateBadge state={status.state} complete={status.complete} />
        {status.inReview ? (
          <span className="inline-flex items-center gap-1 text-[length:var(--text-xs)] font-semibold text-foreground">
            <Check size={14} aria-hidden="true" className="text-progress" /> In your review queue
          </span>
        ) : status.skipped ? (
          <span className="text-[length:var(--text-xs)] font-semibold text-muted-foreground">Skipped for now</span>
        ) : null}
      </div>
      <div className="flex flex-wrap gap-2">
        {!status.inReview ? (
          <button
            type="button"
            onClick={() => run("add")}
            disabled={pending}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-accent px-5 text-[length:var(--text-sm)] font-semibold text-accent-foreground transition-colors hover:bg-accent-hover disabled:opacity-60"
          >
            {pending ? <LoaderCircle size={16} aria-hidden="true" className="animate-spin motion-reduce:animate-none" /> : <Plus size={16} aria-hidden="true" />}
            Add to review
          </button>
        ) : (
          <button
            type="button"
            onClick={() => run("remove")}
            disabled={pending}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-border bg-card px-5 text-[length:var(--text-sm)] font-semibold text-foreground transition-colors hover:bg-surface-1 disabled:opacity-60"
          >
            <Undo2 size={16} aria-hidden="true" /> Remove from review
          </button>
        )}
        {!status.inReview && !status.skipped ? (
          <button
            type="button"
            onClick={() => run("skip")}
            disabled={pending}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-border bg-card px-5 text-[length:var(--text-sm)] font-semibold text-foreground transition-colors hover:bg-surface-1 disabled:opacity-60"
          >
            <SkipForward size={16} aria-hidden="true" /> Skip for now
          </button>
        ) : null}
      </div>
      <p className="text-[length:var(--text-xs)] text-muted-foreground">{hint}</p>
      <p role="status" aria-live="polite" className="min-h-[1.25rem] text-[length:var(--text-sm)] font-semibold text-foreground">
        {message}
      </p>
    </div>
  );
}
