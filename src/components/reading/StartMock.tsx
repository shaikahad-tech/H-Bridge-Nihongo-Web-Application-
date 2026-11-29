"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { startReadingMock } from "@/lib/actions/reading";
import type { TimerMode } from "@/lib/reading/standards";
import type { JlptLevel } from "@/lib/types";

const ERROR_TEXT: Record<string, string> = {
  unauthenticated: "Sign in to take a mock section.",
  "not-available": "This mock section isn't available yet — its passages are waiting for editorial sign-off.",
  "invalid-input": "Something went wrong. Please reload the page.",
};

/** Choose the time limit (WCAG 2.2.1) and start; an unfinished section resumes instead. */
export function StartMock({ level, set }: { level: JlptLevel; set: number }) {
  const router = useRouter();
  const [timer, setTimer] = useState<TimerMode>("paced");
  const [error, setError] = useState("");
  const [pending, start] = useTransition();
  return (
    <div className="space-y-4">
      <fieldset>
        <legend className="mb-2 text-[length:var(--text-base)] font-semibold">Time limit</legend>
        <div className="grid gap-2 sm:grid-cols-3">
          {(
            [
              ["paced", "Exam pace", "The real section time."],
              ["extended", "Extended (+50%)", "More time; still timed."],
              ["untimed", "No limit", "Read without a clock."],
            ] as const
          ).map(([value, label, hint]) => (
            <label key={value} className="flex min-h-11 cursor-pointer items-start gap-3 rounded-lg border border-border bg-card px-4 py-3 has-[:checked]:border-accent has-[:checked]:bg-accent-soft">
              <input type="radio" name="timer" value={value} checked={timer === value} onChange={() => setTimer(value)} className="mt-1 h-4 w-4 accent-[var(--color-accent)]" />
              <span>
                <span className="block font-semibold">{label}</span>
                <span className="block text-[length:var(--text-sm)] text-muted-foreground">{hint}</span>
              </span>
            </label>
          ))}
        </div>
        <p className="mt-2 text-[length:var(--text-sm)] text-muted-foreground">You can pause or change this during the section.</p>
      </fieldset>
      <button
        type="button"
        disabled={pending}
        onClick={() =>
          start(async () => {
            setError("");
            try {
              const r = await startReadingMock({ level, set, timer });
              if (r.ok) router.push(`/reading/mock/run/${r.mockId}`);
              else setError(ERROR_TEXT[r.error] ?? "Something went wrong. Please try again.");
            } catch {
              setError("Couldn't reach the server. Please try again.");
            }
          })
        }
        className="inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-6 text-[length:var(--text-base)] font-semibold text-accent-foreground hover:bg-accent-hover disabled:opacity-50"
      >
        {pending ? "Starting…" : "Start the section"} <ArrowRight size={16} aria-hidden="true" />
      </button>
      <p role="alert" className="text-[length:var(--text-sm)] text-danger">
        {error}
      </p>
    </div>
  );
}
