"use client";

import { rubyHtml } from "@/lib/japanese/ruby-html";
import { useEffect, useState } from "react";
import { ArrowRight, Check, Eye, EyeOff } from "lucide-react";
import type { VocabularyStudyItem } from "@/lib/content/queries";
import { AskTutorButton } from "@/components/common/AskTutorButton";
import { JlptBadge } from "@/components/ui/Badge";
import { WordAudioButton } from "./WordAudioButton";
import { VocabularyReviewButton } from "./VocabularyReviewButton";

export function VocabularyLearnSession({ items }: { items: VocabularyStudyItem[] }) {
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const item = items[index];

  useEffect(() => setRevealed(false), [index]);

  if (!item) return null;
  const example = item.examples[0];
  const isLast = index === items.length - 1;
  const status = item.review
    ? item.review.mastery >= 0.8
      ? "Mastered"
      : item.review.status === "NEW"
        ? "Ready to review"
        : "In progress"
    : "New word";

  return (
    <section className="mx-auto max-w-2xl">
      <div className="mb-5 flex items-center gap-3">
        <div className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
          <span
            className="block h-full rounded-full bg-accent transition-[width] duration-base"
            style={{ width: `${((index + 1) / items.length) * 100}%` }}
          />
        </div>
        <span className="text-[length:var(--text-sm)] font-semibold tabular-nums">
          {index + 1}/{items.length}
        </span>
      </div>

      <div className="sticker overflow-hidden">
        <div className="flex items-center justify-between gap-3 border-b border-border bg-surface-1 px-5 py-3">
          <span className="eyebrow">{status}</span>
          <JlptBadge level={item.jlpt} />
        </div>
        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h1 lang="ja" className="jp-serif break-words text-[clamp(1.75rem,5vw,2.5rem)] leading-tight">
                {item.word}
              </h1>
              {revealed ? (
                <p lang="ja" className="jp mt-3 text-[length:var(--text-lg)] font-semibold text-muted-foreground">
                  {item.reading}
                </p>
              ) : (
                <p className="mt-3 text-[length:var(--text-sm)] text-muted-foreground">
                  Say it aloud, then reveal the reading and meaning.
                </p>
              )}
            </div>
            <WordAudioButton text={item.word} audioUrl={item.audioUrl} />
          </div>

          {revealed ? (
            <div className="mt-7 border-t border-border pt-6">
              <div className="eyebrow mb-2">Core meaning</div>
              <p className="text-[length:var(--text-xl)] font-semibold">{item.meanings[0]}</p>
              {item.meanings.length > 1 ? (
                <p className="mt-1 text-[length:var(--text-sm)] text-muted-foreground">
                  Also: {item.meanings.slice(1, 3).join("; ")}
                </p>
              ) : null}

              <div className="mt-7">
                <div className="eyebrow mb-2">In context</div>
                {example ? (
                  <div className="rounded-lg border border-border bg-surface-1 px-4 py-3">
                    <p
                      lang="ja"
                      className="jp text-[length:var(--text-lg)]"
                      dangerouslySetInnerHTML={{ __html: rubyHtml(example.furigana ?? example.japanese) }}
                    />
                    <p className="mt-1.5 text-[length:var(--text-sm)] text-muted-foreground">{example.english}</p>
                  </div>
                ) : (
                  <div className="rounded-lg border border-dashed border-border bg-surface-1 px-4 py-3">
                    <p className="text-[length:var(--text-sm)] text-muted-foreground">
                      No curated example has been linked yet. Ask the tutor to make one for a situation you care about.
                    </p>
                    <AskTutorButton
                      itemType="VOCABULARY"
                      itemRef={String(item.id)}
                      label={item.word}
                      className="mt-3 bg-card"
                    >
                      Make an example
                    </AskTutorButton>
                  </div>
                )}
              </div>

              {item.usageNotes ? (
                <div className="mt-4 rounded-lg border border-border bg-card px-4 py-3">
                  <div className="eyebrow mb-1">Usage note</div>
                  <p className="text-[length:var(--text-sm)] leading-relaxed">{item.usageNotes}</p>
                </div>
              ) : null}
            </div>
          ) : null}

          <div className="mt-8 flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => setRevealed((value) => !value)}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-card px-5 text-[length:var(--text-sm)] font-semibold hover:bg-surface-1"
            >
              {revealed ? <EyeOff size={16} /> : <Eye size={16} />}
              {revealed ? "Hide answer" : "Reveal answer"}
            </button>
            {revealed ? <VocabularyReviewButton vocabularyId={item.id} saved={Boolean(item.review)} /> : null}
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border bg-surface-1 px-5 py-4">
          <AskTutorButton itemType="VOCABULARY" itemRef={String(item.id)} label={item.word}>
            Ask about this word
          </AskTutorButton>
          <button
            type="button"
            onClick={() => setIndex((current) => (isLast ? 0 : current + 1))}
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-5 text-[length:var(--text-sm)] font-semibold text-accent-foreground hover:bg-accent-hover"
          >
            {isLast ? <Check size={16} /> : null}
            {isLast ? "Start again" : "Next word"}
            {!isLast ? <ArrowRight size={16} /> : null}
          </button>
        </div>
      </div>
    </section>
  );
}
