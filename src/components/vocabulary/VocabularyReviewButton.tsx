"use client";

import { useState, useTransition } from "react";
import { Check, LoaderCircle, Plus } from "lucide-react";
import { addVocabularyToReview } from "@/lib/actions/review";
import { cn } from "@/lib/cn";

export function VocabularyReviewButton({
  vocabularyId,
  saved = false,
  className,
}: {
  vocabularyId: number;
  saved?: boolean;
  className?: string;
}) {
  const [isSaved, setIsSaved] = useState(saved);
  const [error, setError] = useState(false);
  const [pending, startTransition] = useTransition();

  function save() {
    startTransition(async () => {
      try {
        const result = await addVocabularyToReview(vocabularyId);
        if (result.ok) {
          setIsSaved(true);
          setError(false);
        } else {
          setError(true);
        }
      } catch {
        setError(true);
      }
    });
  }

  return (
    <button
      type="button"
      onClick={save}
      disabled={pending || isSaved}
      className={cn(
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-border px-4 text-[length:var(--text-sm)] font-semibold transition-colors disabled:cursor-default",
        isSaved
          ? "bg-[color-mix(in_srgb,var(--color-quaternary)_15%,transparent)] text-foreground"
          : "bg-accent text-accent-foreground hover:bg-accent-hover",
        className,
      )}
    >
      {pending ? <LoaderCircle size={16} className="animate-spin" /> : isSaved ? <Check size={16} /> : <Plus size={16} />}
      {pending ? "Saving…" : isSaved ? "In your review queue" : error ? "Try saving again" : "Add to review"}
    </button>
  );
}
