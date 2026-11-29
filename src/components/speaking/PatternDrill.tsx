"use client";

import { useEffect, useState } from "react";
import type { ResponseMode } from "@/lib/speaking/standards";
import type { SpeakingItemView } from "@/lib/speaking/types";
import { btnPrimary, btnQuiet, Gloss, Jp, type Audio, type ViewOptions } from "./parts";
import { PlayButton } from "./PlayButton";
import { Recorder } from "./Recorder";

/** 口頭練習: hear (or read) the cue, say the changed sentence, check it — step by step. */
export function PatternDrill({
  item,
  opts,
  audio,
  mode,
  onRecorded,
  onProgress,
  onReady,
}: {
  item: SpeakingItemView;
  opts: ViewOptions;
  audio: Audio;
  mode: ResponseMode;
  onRecorded: () => void;
  onProgress: (n: number) => void;
  onReady: () => void;
}) {
  const instruction = item.lines.find((l) => l.role === "INSTRUCTION")!;
  const cues = item.lines.filter((l) => l.role === "STEP_CUE");
  const answers = item.lines.filter((l) => l.role === "STEP_ANSWER");
  const [i, setI] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [typed, setTyped] = useState("");
  const [checked, setChecked] = useState(0);

  useEffect(() => onProgress(checked), [checked, onProgress]);
  const cue = cues[i]!;
  const answer = answers.find((a) => a.key === cue.key)!;
  const last = i === cues.length - 1;

  function reveal() {
    setRevealed(true);
    setChecked((c) => Math.max(c, i + 1));
  }
  function next() {
    if (last) return onReady();
    setI(i + 1);
    setRevealed(false);
    setTyped("");
  }

  return (
    <div className="space-y-5">
      <section className="rounded-xl border border-border bg-card p-5">
        <h2 className="eyebrow mb-2">What to do</h2>
        <Jp line={instruction} opts={opts} as="p" className="text-[length:var(--text-md)]" />
        <Gloss text={instruction.gloss} opts={{ ...opts, english: true }} />
      </section>

      <section aria-labelledby="pd-step" className="rounded-xl border border-border bg-card p-5">
        <h2 id="pd-step" className="eyebrow mb-2" aria-live="polite">
          Step {i + 1} of {cues.length}
        </h2>
        <div className="flex flex-wrap items-center gap-2">
          <PlayButton line={cue} audio={audio} label="Hear the cue" />
        </div>
        <Jp line={cue} opts={opts} as="p" className="mt-2 text-[length:var(--text-lg)]" />
        <Gloss text={cue.gloss} opts={opts} />

        <div className="mt-4">
          {mode === "spoken" ? (
            <Recorder storageKey={`${item.slug}:step:${i}`} model={revealed ? answer : undefined} audio={audio} onRecorded={onRecorded} label="Record my answer" compact />
          ) : (
            <label className="block">
              <span className="mb-1 block text-[length:var(--text-sm)] font-semibold">Type the changed sentence</span>
              <input lang="ja" value={typed} onChange={(e) => setTyped(e.target.value)} className="min-h-11 w-full rounded-lg border border-border bg-background px-3 text-[length:var(--text-md)]" />
            </label>
          )}
        </div>

        {revealed ? (
          <div className="mt-4 rounded-lg border border-border bg-surface-1 p-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="eyebrow">Answer</span>
              <PlayButton line={answer} audio={audio} label="Hear it" />
            </div>
            <Jp line={answer} opts={opts} as="p" className="mt-1 text-[length:var(--text-lg)]" />
            <Gloss text={answer.gloss} opts={{ ...opts, english: true }} />
            {typed ? (
              <p className="mt-1 text-[length:var(--text-sm)]">
                You wrote: <span lang="ja">{typed}</span>
              </p>
            ) : null}
          </div>
        ) : null}

        <div className="mt-4 flex flex-wrap gap-2">
          {!revealed ? (
            <button type="button" className={btnPrimary} onClick={reveal}>
              Check
            </button>
          ) : (
            <button type="button" className={btnPrimary} onClick={next}>
              {last ? "Finish — rate it" : "Next step"}
            </button>
          )}
          {!revealed && i > 0 ? (
            <button type="button" className={btnQuiet} onClick={() => (setI(i - 1), setRevealed(true))}>
              Back
            </button>
          ) : null}
        </div>
      </section>
    </div>
  );
}
