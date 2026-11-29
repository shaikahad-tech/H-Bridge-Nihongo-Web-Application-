"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import Link from "next/link";
import { BookmarkPlus, Check, X } from "lucide-react";
import { addReadingWordToReview } from "@/lib/actions/reading";
import type { LookupEntry } from "@/lib/reading/types";
import { JlptBadge } from "@/components/ui/Badge";

/**
 * Tap-a-word: the dictionary form, its reading and meaning, and "Add to
 * review" (idempotent — saving twice never resets the card). A non-modal
 * panel: focus moves to it, Escape closes it and returns focus to the word
 * or button that opened it.
 */
export function WordLookup({
  entry,
  slug,
  saved,
  onSaved,
  origin,
  onClose,
}: {
  entry: LookupEntry;
  slug: string;
  saved: boolean;
  onSaved: (vocabularyId: number) => void;
  origin: HTMLElement | null;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [pending, start] = useTransition();
  const [error, setError] = useState("");

  useEffect(() => {
    ref.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [entry]);

  function close() {
    onClose();
    // Return focus to a focusable opener (a word button); a tapped word in the text is not focusable.
    if (origin && origin.tagName === "BUTTON") origin.focus();
  }

  function add() {
    if (!entry.vocabularyId) return;
    setError("");
    start(async () => {
      try {
        const r = await addReadingWordToReview({ slug, vocabularyId: entry.vocabularyId });
        if (r.ok) onSaved(entry.vocabularyId!);
        else setError("Couldn't add this word right now.");
      } catch {
        setError("Couldn't reach the server. Try again.");
      }
    });
  }

  const meaning = entry.meanings.length ? entry.meanings.join("; ") : entry.gloss;
  return (
    <div
      ref={ref}
      role="dialog"
      aria-modal="false"
      aria-labelledby="word-lookup-title"
      tabIndex={-1}
      className="fixed inset-x-3 bottom-3 z-40 rounded-lg border border-border bg-card p-4 shadow-lg outline-none sm:inset-x-auto sm:right-6 sm:w-[22rem]"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 id="word-lookup-title" lang="ja" className="jp text-[length:var(--text-2xl)] font-semibold leading-tight">
            {entry.base}
          </h2>
          <p lang="ja" className="jp text-[length:var(--text-base)] text-muted-foreground">
            {entry.reading}
          </p>
        </div>
        <button type="button" onClick={close} aria-label="Close word" className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full hover:bg-surface-1">
          <X size={18} aria-hidden="true" />
        </button>
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-2">
        {entry.level ? <JlptBadge level={entry.level} /> : null}
        {entry.gloss && entry.meanings.length ? <span className="text-[length:var(--text-xs)] text-muted-foreground">In this text: {entry.gloss}</span> : null}
      </div>
      <p className="mt-2 text-[length:var(--text-base)] leading-relaxed">{meaning ?? "No dictionary entry for this word yet."}</p>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        {entry.vocabularyId ? (
          saved ? (
            <span className="inline-flex min-h-11 items-center gap-2 text-[length:var(--text-sm)] font-semibold text-progress">
              <Check size={16} aria-hidden="true" /> In your review queue
            </span>
          ) : (
            <button
              type="button"
              onClick={add}
              disabled={pending}
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-4 text-[length:var(--text-sm)] font-semibold text-accent-foreground hover:bg-accent-hover disabled:opacity-50"
            >
              <BookmarkPlus size={16} aria-hidden="true" /> {pending ? "Adding…" : "Add to review"}
            </button>
          )
        ) : null}
        {entry.vocabularyId ? (
          <Link href={`/vocabulary/${entry.vocabularyId}`} className="inline-flex min-h-11 items-center px-2 text-[length:var(--text-sm)] font-semibold text-link hover:underline">
            Dictionary entry
          </Link>
        ) : null}
      </div>
      <p role="status" aria-live="polite" className="mt-1 text-[length:var(--text-sm)] text-danger">
        {error}
      </p>
    </div>
  );
}
