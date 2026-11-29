"use client";

import { FileClock } from "lucide-react";
import { ReadingText } from "@/components/reading/ReadingText";
import { cn } from "@/lib/cn";
import { REGISTER_INFO } from "@/lib/speaking/standards";
import type { SpeakingModelView } from "@/lib/speaking/types";
import { PlayButton } from "./PlayButton";
import type { useLineAudio } from "./useLineAudio";

export type FuriganaMode = "all" | "exam" | "none";
export type Audio = ReturnType<typeof useLineAudio>;

export interface ViewOptions {
  furigana: FuriganaMode;
  english: boolean;
}

/** One annotated Japanese line: every reading, only the test's readings, or none. */
export function Jp({
  line,
  opts,
  className,
  as = "span",
}: {
  line: { text: string; textExam: string };
  opts: ViewOptions;
  className?: string;
  as?: "span" | "p" | "div" | "li" | "h3";
}) {
  return (
    <ReadingText
      text={line.text}
      textExam={line.textExam}
      exam={opts.furigana === "exam"}
      furigana={opts.furigana === "all"}
      className={className}
      as={as}
    />
  );
}

export function Gloss({ text, opts, className }: { text: string; opts: ViewOptions; className?: string }) {
  if (!opts.english || !text) return null;
  return <p className={cn("text-[length:var(--text-sm)] text-muted-foreground", className)}>{text}</p>;
}

/** A model answer: the line, its register, English, a usage note and the audio. */
export function ModelAnswer({ model, opts, audio, index }: { model: SpeakingModelView; opts: ViewOptions; audio: Audio; index?: number }) {
  const reg = REGISTER_INFO[model.register];
  return (
    <div className="rounded-lg border border-border bg-surface-1 p-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[length:var(--text-2xs)] font-semibold uppercase tracking-wide text-muted-foreground">
          {index !== undefined ? `Model ${index + 1} · ` : "Model · "}
          {reg.en}
          {reg.ja !== "—" ? <span lang="ja"> {reg.ja}</span> : null}
        </span>
        <PlayButton line={model} audio={audio} label="Hear it" />
      </div>
      <Jp line={model} opts={opts} as="p" className="mt-2 text-[length:var(--text-lg)]" />
      <Gloss text={model.gloss} opts={{ ...opts, english: true }} />
      {model.note ? <p className="mt-1 text-[length:var(--text-xs)] text-muted-foreground">{model.note}</p> : null}
    </div>
  );
}

export function SpeakingBanner({ className }: { className?: string }) {
  return (
    <div role="note" className={cn("flex gap-3 rounded-lg border border-border bg-warning-soft px-4 py-3", className)}>
      <FileClock size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-foreground" />
      <div>
        <p className="text-[length:var(--text-sm)] font-semibold text-foreground">Draft — not yet reviewed</p>
        <p className="mt-0.5 text-[length:var(--text-sm)] leading-relaxed text-foreground">
          An AI-drafted exercise awaiting a Japanese editor&apos;s sign-off. Practise it freely; it won&apos;t count towards your Can-do progress until it is reviewed.
        </p>
      </div>
    </div>
  );
}

export const btn =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-border px-4 text-[length:var(--text-sm)] font-semibold disabled:opacity-50";
export const btnPrimary = cn(btn, "bg-accent text-accent-foreground shadow-sm hover:shadow-md");
export const btnQuiet = cn(btn, "bg-card hover:bg-surface-1");
