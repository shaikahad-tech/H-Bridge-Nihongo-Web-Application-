"use client";

import { useEffect, useMemo, useState } from "react";
import { cn } from "@/lib/cn";
import { accentPattern } from "@/lib/speaking/pitch";
import type { ResponseMode } from "@/lib/speaking/standards";
import type { SpeakingItemView, SpeakingLineView } from "@/lib/speaking/types";
import { btnPrimary, btnQuiet, Jp, type Audio, type ViewOptions } from "./parts";
import { PitchTrace } from "./PitchTrace";
import { PlayButton } from "./PlayButton";
import { Recorder } from "./Recorder";

/** The pitch of each mora as a step line, with the pattern's name (never colour alone). */
export function AccentDiagram({ reading, accent }: { reading: string; accent: number }) {
  const p = accentPattern(reading, accent);
  const marks = [...p.pitch, p.particle];
  const step = 28;
  const y = (h: string) => (h === "H" ? 8 : 30);
  return (
    <figure className="inline-block">
      <svg width={marks.length * step} height={38} aria-hidden="true">
        <polyline points={marks.map((m, i) => `${i * step + 10},${y(m)}`).join(" ")} fill="none" stroke="currentColor" strokeWidth="2" />
        {marks.map((m, i) => (
          <circle key={i} cx={i * step + 10} cy={y(m)} r={4} fill={i === marks.length - 1 ? "var(--color-background)" : "currentColor"} stroke="currentColor" strokeWidth="2" />
        ))}
      </svg>
      <figcaption lang="ja" className="flex text-[length:var(--text-xs)]">
        {p.morae.map((m, i) => (
          <span key={i} className="inline-block w-7 text-center">
            {m}
          </span>
        ))}
        <span className="inline-block w-7 text-center text-muted-foreground">が</span>
      </figcaption>
      <p className="text-[length:var(--text-xs)] text-muted-foreground">
        <span lang="ja">{p.nameJa}</span> · {p.pitch.join("")}+{p.particle} (H high, L low)
      </p>
    </figure>
  );
}

function Word({ w, side, opts, audio }: { w: SpeakingLineView; side: string; opts: ViewOptions; audio: Audio }) {
  return (
    <div className="rounded-lg border border-border p-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[length:var(--text-xs)] font-semibold text-muted-foreground">{side}</span>
        <PlayButton line={w} audio={audio} label="Hear" />
      </div>
      <Jp line={w} opts={opts} as="p" className="mt-1 text-[length:var(--text-xl)]" />
      <p lang="ja" className="text-[length:var(--text-sm)]">
        {w.reading}
      </p>
      <p className="text-[length:var(--text-sm)] text-muted-foreground">{w.gloss}</p>
      {w.accent !== null && w.reading ? <AccentDiagram reading={w.reading} accent={w.accent} /> : null}
    </div>
  );
}

/** Hear the difference (a quick A-or-B check), then make it — record and compare. */
export function PronunciationTask({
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
  const pairs = useMemo(() => {
    const words = item.lines.filter((l) => l.role === "WORD");
    const out: { a: SpeakingLineView; b: SpeakingLineView }[] = [];
    for (const w of words) {
      const [i, side] = (w.key ?? "").split(".");
      const n = Number(i);
      out[n] ??= { a: w, b: w };
      out[n]![side === "b" ? "b" : "a"] = w;
    }
    return out.filter(Boolean);
  }, [item.lines]);
  const [i, setI] = useState(0);
  const [quiz, setQuiz] = useState<"a" | "b" | null>(null);
  const [answer, setAnswer] = useState<"a" | "b" | null>(null);
  const [score, setScore] = useState({ right: 0, tries: 0 });
  const [practised, setPractised] = useState<Set<number>>(new Set());
  const [rec, setRec] = useState(0);
  const pair = pairs[i]!;
  const last = i === pairs.length - 1;

  useEffect(() => onProgress(practised.size), [practised, onProgress]);
  const mark = () => setPractised((p) => new Set(p).add(i));

  async function playRandom() {
    const pick = Math.random() < 0.5 ? "a" : "b";
    setQuiz(pick);
    setAnswer(null);
    await audio.play(pair[pick]);
  }
  function guess(side: "a" | "b") {
    if (!quiz || answer) return;
    setAnswer(side);
    setScore((s) => ({ right: s.right + (side === quiz ? 1 : 0), tries: s.tries + 1 }));
    mark();
  }

  return (
    <div className="space-y-5">
      {item.tip ? (
        <section className="rounded-xl border border-border bg-card p-5">
          <h2 className="eyebrow mb-1">What to listen for</h2>
          <p className="text-[length:var(--text-md)]">{item.tip}</p>
        </section>
      ) : null}

      <section aria-labelledby="pr-pair" className="rounded-xl border border-border bg-card p-5">
        <h2 id="pr-pair" className="eyebrow mb-3" aria-live="polite">
          Pair {i + 1} of {pairs.length}
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <Word w={pair.a} side="A" opts={opts} audio={audio} />
          <Word w={pair.b} side="B" opts={opts} audio={audio} />
        </div>

        <div className="mt-4 rounded-lg border border-border p-3">
          <p className="text-[length:var(--text-sm)] font-semibold">Can you hear it? Play one at random, then say which.</p>
          <div className="mt-2 flex flex-wrap gap-2">
            <button type="button" className={btnQuiet} onClick={() => void playRandom()} disabled={![pair.a, pair.b].every(word => audio.canPlay(word.audioId))}>
              Play one
            </button>
            {(["a", "b"] as const).map((s) => (
              <button key={s} type="button" className={cn(btnQuiet, answer === s && (s === quiz ? "border-success bg-success-soft" : "border-danger bg-danger-soft"))} disabled={!quiz || !!answer} onClick={() => guess(s)}>
                It was {s.toUpperCase()}
              </button>
            ))}
          </div>
          <p role="status" aria-live="polite" className="mt-1 text-[length:var(--text-sm)]">
            {answer ? (answer === quiz ? "Right." : `It was ${quiz!.toUpperCase()}.`) : ""} {score.tries ? `${score.right} of ${score.tries} heard right.` : ""}
          </p>
        </div>

        {mode === "spoken" ? (
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {(["a", "b"] as const).map((s) => (
              <div key={s}>
                <p className="mb-1 text-[length:var(--text-sm)] font-semibold">Say {s.toUpperCase()}</p>
                <Recorder
                  storageKey={`${item.slug}:pair:${i}:${s}`}
                  model={pair[s]}
                  audio={audio}
                  onRecorded={() => {
                    mark();
                    setRec((r) => r + 1);
                    onRecorded();
                  }}
                  compact
                />
                {item.focus === "pitch" ? <PitchTrace recordingKey={`${item.slug}:pair:${i}:${s}`} version={rec} modelAudioId={pair[s].audioId} /> : null}
              </div>
            ))}
          </div>
        ) : null}

        <div className="mt-4 flex flex-wrap gap-2">
          {i > 0 ? (
            <button type="button" className={btnQuiet} onClick={() => (setI(i - 1), setQuiz(null), setAnswer(null))}>
              Previous pair
            </button>
          ) : null}
          <button
            type="button"
            className={btnPrimary}
            onClick={() => {
              if (last) onReady();
              else {
                setI(i + 1);
                setQuiz(null);
                setAnswer(null);
              }
            }}
          >
            {last ? "Finish — rate it" : "Next pair"}
          </button>
        </div>
      </section>
    </div>
  );
}
