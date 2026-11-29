"use client";

import Link from "next/link";
import { RotateCcw } from "lucide-react";

/** Grammar error boundary: explain, offer a retry, and a way back — never a blank screen. */
export default function GrammarError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div role="alert" className="mx-auto max-w-lg rounded-lg border border-border bg-card p-6 text-center">
      <h1 className="font-display text-[length:var(--text-lg)] font-semibold">This grammar page didn&apos;t load</h1>
      <p className="mt-2 text-[length:var(--text-sm)] text-muted-foreground">
        Your progress is safe. Try again, or go back to the grammar home.
      </p>
      <div className="mt-5 flex flex-wrap justify-center gap-2">
        <button
          type="button"
          onClick={reset}
          className="inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-5 text-[length:var(--text-sm)] font-semibold text-accent-foreground hover:bg-accent-hover"
        >
          <RotateCcw size={16} aria-hidden="true" /> Try again
        </button>
        <Link href="/grammar" className="inline-flex min-h-11 items-center rounded-full border border-border bg-card px-5 text-[length:var(--text-sm)] font-semibold hover:bg-surface-1">
          Grammar home
        </Link>
      </div>
    </div>
  );
}
