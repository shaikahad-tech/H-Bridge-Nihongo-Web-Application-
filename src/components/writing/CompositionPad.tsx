"use client";

import { useState } from "react";
import { Sparkles, Send, RefreshCw } from "lucide-react";
import { cn } from "@/lib/cn";

export interface CompositionPrompt {
  slug: string;
  title: string;
  structure: string;
  task: string;
}

/**
 * Guided composition: write a sentence that uses a target grammar point, then
 * get correction back from the tutor. The prompt carries the grammar slug, so
 * the tutor is grounded in the same point the learner is practising rather than
 * marking free text blind.
 */
export function CompositionPad({
  prompts,
  level,
}: {
  prompts: CompositionPrompt[];
  level: string;
}) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [feedback, setFeedback] = useState<{ text: string; provider: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const prompt = prompts[index];

  if (!prompt) {
    return (
      <p className="text-[length:var(--text-sm)] text-muted-foreground">
        No grammar points available to practise yet.
      </p>
    );
  }

  async function check() {
    if (!text.trim() || !prompt) return;
    setBusy(true);
    setFeedback(null);
    try {
      const res = await fetch("/api/tutor", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          kind: "CORRECT_SENTENCE",
          message: text.trim(),
          itemType: "GRAMMAR",
          itemRef: prompt.slug,
          level,
        }),
      });
      const json = await res.json();
      setFeedback({ text: String(json.text ?? ""), provider: String(json.provider ?? "") });
    } catch {
      setFeedback({
        text: "Couldn't reach the tutor. Check your connection and try again.",
        provider: "error",
      });
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="grid gap-4 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <div className="surface p-5">
          <div className="mb-3 flex items-start justify-between gap-3">
            <div>
              <div className="eyebrow mb-1">Your task</div>
              <p className="text-[length:var(--text-base)] font-semibold">{prompt.task}</p>
            </div>
            <button
              onClick={() => {
                setIndex((i) => (i + 1) % prompts.length);
                setText("");
                setFeedback(null);
              }}
              title="Next prompt"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-[length:var(--text-xs)] hover:bg-muted"
            >
              <RefreshCw size={13} /> New prompt
            </button>
          </div>

          <div className="mb-4 flex flex-wrap items-center gap-2">
            <span className="jp text-[length:var(--text-sm)] font-semibold">{prompt.title}</span>
            <code className="rounded-lg bg-muted px-2.5 py-1 font-mono text-[length:var(--text-xs)] text-foreground">
              {prompt.structure}
            </code>
          </div>

          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={4}
            lang="ja"
            placeholder="ここに日本語で書いてください…"
            className="jp w-full resize-y rounded-lg border border-border bg-background p-3.5 text-[length:var(--text-lg)] leading-relaxed outline-none placeholder:text-muted-foreground focus:border-border"
          />

          <div className="mt-3 flex items-center gap-3">
            <button
              onClick={check}
              disabled={busy || !text.trim()}
              className={cn(
                "inline-flex items-center gap-2 rounded-full border border-border bg-accent shadow-sm px-4 py-2 text-[length:var(--text-sm)] font-semibold text-[color:var(--color-accent-foreground)]",
                busy || !text.trim() ? "opacity-50" : " hover:shadow-md",
              )}
            >
              {busy ? <Sparkles size={15} className="animate-pulse" /> : <Send size={15} />}
              {busy ? "Checking…" : "Check my sentence"}
            </button>
            <span className="text-[length:var(--text-2xs)] tabular-nums text-muted-foreground">
              {text.length} characters
            </span>
          </div>
        </div>
      </div>

      <div className="lg:col-span-5">
        <div className="surface h-full p-5">
          <div className="eyebrow mb-3 flex items-center gap-1.5">
            <Sparkles size={13} className="text-accent" /> Tutor feedback
          </div>
          {feedback ? (
            <>
              <p className="whitespace-pre-wrap text-[length:var(--text-sm)] leading-relaxed text-foreground">
                {feedback.text}
              </p>
              <p className="mt-4 border-t border-border pt-3 text-[length:var(--text-2xs)] text-muted-foreground">
                via {feedback.provider}
              </p>
            </>
          ) : (
            <p className="text-[length:var(--text-sm)] text-muted-foreground">
              Write a sentence using the pattern, then check it. You&apos;ll get the corrected form
              first and a short reason after.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
