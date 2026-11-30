"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { WordAudioButton } from "./WordAudioButton";

/** A low-pressure recall prompt that can sit above the reference information. */
export function VocabularyRecallCheck({
  word,
  reading,
  meaning,
  audioUrl,
}: {
  word: string;
  reading: string;
  meaning: string;
  audioUrl?: string | null;
}) {
  const [revealed, setRevealed] = useState(false);
  return (
    <section className="mt-6 rounded-lg border border-accent/30 bg-accent-soft/35 p-5">
      <div className="eyebrow mb-2">Quick recall</div>
      <p className="text-[length:var(--text-sm)] text-muted-foreground">
        Can you remember this word before looking?
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <span lang="ja" className="jp-serif break-words text-[length:var(--text-xl)] leading-tight">
          {word}
        </span>
        <WordAudioButton text={word} audioUrl={audioUrl} className="min-h-9 px-3" />
      </div>
      {revealed ? (
        <div className="mt-3">
          <p lang="ja" className="jp text-[length:var(--text-base)] font-semibold text-muted-foreground">
            {reading}
          </p>
          <p className="mt-1 text-[length:var(--text-base)] font-semibold">{meaning}</p>
        </div>
      ) : null}
      <button
        type="button"
        onClick={() => setRevealed((value) => !value)}
        className="mt-4 inline-flex min-h-10 items-center gap-2 rounded-full border border-border bg-card px-4 text-[length:var(--text-sm)] font-semibold hover:bg-surface-1"
      >
        {revealed ? <EyeOff size={15} /> : <Eye size={15} />}
        {revealed ? "Hide answer" : "Show answer"}
      </button>
    </section>
  );
}
