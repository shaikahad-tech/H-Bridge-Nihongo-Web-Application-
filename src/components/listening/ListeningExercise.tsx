"use client";

import { rubyHtml } from "@/lib/japanese/ruby-html";
import { useCallback, useEffect, useMemo, useRef, useState, useTransition } from "react";
import {
  Play,
  Square,
  Gauge,
  Ear,
  EyeOff,
  Type,
  Check,
  X,
  AlertTriangle,
  Volume2,
  Settings2,
} from "lucide-react";
import { cn } from "@/lib/cn";
import { useJapaneseSpeech } from "@/lib/useJapaneseSpeech";
import { audioId, plainForSpeech } from "@/lib/audioId";
import { audioManifest, playClipFile } from "@/lib/listeningAudio";
import { submitListeningAttempt, type ListeningGrade } from "@/lib/actions/listening";
import type { ListeningDetail, ListeningLine } from "@/lib/content/listening";

const newKey = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : `k-${Date.now()}-${Math.random().toString(36).slice(2)}`;

/**
 * A single JLPT listening exercise.
 *
 * Audio uses the ranked Japanese speech engine (useJapaneseSpeech), which
 * defaults to the clearest available voice and lets the learner switch voices.
 * The script plays line by line — listen first; the transcript stays hidden
 * until asked for. Per-line play buttons support shadowing.
 */
export function ListeningExercise({ data }: { data: ListeningDetail }) {
  const { supported, voices, voice, setVoiceURI, ready, quality, speak, cancel } =
    useJapaneseSpeech();
  const [audioFirst, setAudioFirst] = useState(false);
  const [heard, setHeard] = useState(false);
  const [rate, setRate] = useState(1);
  const [playing, setPlaying] = useState(false);
  const [activeLine, setActiveLine] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [furigana, setFurigana] = useState(true);
  const [english, setEnglish] = useState(false);
  const [showVoice, setShowVoice] = useState(false);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [grade, setGrade] = useState<ListeningGrade | null>(null);
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();
  const clientKey = useRef(newKey());
  const startedAt = useRef(Date.now());

  function check() {
    setError("");
    startTransition(async () => {
      const res = await submitListeningAttempt({
        slug: data.slug,
        clientKey: clientKey.current,
        startedAt: startedAt.current,
        seconds: Math.round((Date.now() - startedAt.current) / 1000),
        answers: data.questions.map((_, i) => answers[i]!),
      });
      if (res.ok) setGrade(res.grade);
      else setError(res.error === "unauthenticated" ? "Sign in to check and save your answers." : "Your answers couldn't be checked — please try again.");
    });
  }
  function retry() {
    setAnswers({});
    setGrade(null);
    setHeard(false);
    if (audioFirst) {
      setRevealed(false);
      setEnglish(false);
    }
    clientKey.current = newKey();
    startedAt.current = Date.now();
  }
  const playback = useRef(0);
  const audioElRef = useRef<HTMLAudioElement | null>(null);

  // Pre-generated clips present on this deployment (empty until the audio
  // script has been run — then playback upgrades from browser speech to files).
  const [clips, setClips] = useState<Set<string>>(() => new Set());
  useEffect(() => {
    let live = true;
    audioManifest().then((s) => live && setClips(s));
    return () => {
      live = false;
    };
  }, []);

  // The spoken sequence: optional situation, then each script line.
  const sequence = useMemo(
    () => [...(data.situation ? [data.situation] : []), ...data.script],
    [data],
  );

  const hasClip = (line: ListeningLine) => clips.has(audioId(line.speaker, line.furigana));
  const hasNeuralScript = sequence.length > 0 && sequence.every(hasClip);
  const canPlay = (supported && voices.length > 0) || hasNeuralScript;
  const spokenOptions = data.listeningType === "即時応答" || data.listeningType === "発話表現";

  const playClip = useCallback(async (line: ListeningLine, speed: number, run: number) => {
    const id = audioId(line.speaker, line.furigana);
    if (clips.has(id)) {
      const played = await playClipFile(id, speed, (el) => {
        if (playback.current === run) audioElRef.current = el;
      }, { settleOnPause: true });
      if (played) return true;
    }
    if (playback.current !== run || !supported || voices.length === 0) return false;
    await speak(plainForSpeech(line.furigana).replace(/(?<=[^\x00-\x7f])\s+|\s+(?=[^\x00-\x7f])/g, ""), { rate: speed });
    return playback.current === run;
  }, [clips, speak, supported, voices.length]);

  const stop = useCallback(() => {
    playback.current++;
    cancel();
    audioElRef.current?.pause();
    audioElRef.current = null;
    setPlaying(false);
    setActiveLine(null);
  }, [cancel]);

  useEffect(() => () => {
    playback.current++;
    cancel();
    audioElRef.current?.pause();
  }, [cancel]);

  async function playAll() {
    stop();
    const run = playback.current;
    const prompts = data.questions.map(q => ({ speaker: "prompt", furigana: q.promptFurigana ?? q.prompt, english: "" }));
    const task = data.listeningType === "課題理解" || data.listeningType === "ポイント理解";
    const instructions = data.questions.flatMap((q, i) => [
      ...(data.listeningType === "即時応答" ? [] : [prompts[i]!]),
      ...(spokenOptions ? q.options.map(opt => ({ speaker: "choice", furigana: opt.furigana ?? opt.text, english: "" })) : []),
    ]);
    const lines = audioFirst ? [...(task ? prompts : []), ...sequence, ...instructions] : sequence;
    setPlaying(true);
    setError("");
    for (const [i, line] of lines.entries()) {
      if (playback.current !== run) return;
      setActiveLine(audioFirst ? null : i);
      if (!await playClip(line, audioFirst ? 1 : rate, run)) {
        if (playback.current === run) {
          stop();
          setError("Audio could not play. Check your sound, then try again.");
        }
        return;
      }
      await new Promise(resolve => setTimeout(resolve, audioFirst && line.speaker === "choice" ? 700 : 320));
    }
    if (playback.current !== run) return;
    setHeard(true);
    setPlaying(false);
    setActiveLine(null);
  }

  async function playSingle(line: ListeningLine, index: number | null = null) {
    stop();
    const run = playback.current;
    setActiveLine(index);
    await playClip(line, rate, run);
    if (playback.current === run) setActiveLine(null);
  }

  const rates: [number, string][] = [
    [0.7, "Slow"],
    [1, "Natural"],
    [1.1, "Fast"],
  ];

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <Toggle on={audioFirst} onClick={() => {
          stop();
          retry();
          setRevealed(false);
          setEnglish(false);
          setError("");
          setAudioFirst(value => !value);
        }}>Audio-first practice</Toggle>
        {audioFirst && <p className="text-sm text-muted-foreground">Listen at normal speed, answer, then review the transcript.</p>}
      </div>
      {canPlay && (
        <p className="mb-3 text-sm text-muted-foreground">
          {hasNeuralScript ? "Japanese neural audio for this dialogue" : "Device voice for audio without a neural recording"}
        </p>
      )}
      {!canPlay ? (
        <div className="surface mb-5 flex gap-3 p-4">
          <AlertTriangle size={18} className="mt-0.5 shrink-0 text-muted-foreground" />
          <p className="text-[length:var(--text-sm)] text-muted-foreground">
            Japanese audio is unavailable on this device. You can switch to study practice to read the transcript.
          </p>
        </div>
      ) : (
        <>
          <div className="mb-3 flex flex-wrap items-center gap-3">
            <button
              onClick={playing ? stop : playAll}
              disabled={audioFirst && heard && !playing}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-[length:var(--text-sm)] font-semibold text-[color:var(--color-accent-foreground)] shadow-sm hover:brightness-110"
            >
              {playing ? <Square size={15} /> : <Play size={15} />}
              {playing ? "Stop" : "Play audio"}
            </button>
            {!audioFirst && <><div className="flex items-center gap-1.5 text-[length:var(--text-xs)] text-muted-foreground">
              <Gauge size={14} /> Speed
            </div>
            <div className="flex gap-1.5">
              {rates.map(([r, label]) => (
                <button
                  key={r}
                  onClick={() => setRate(r)}
                  className={cn(
                    "rounded-full border px-3 py-1 text-[length:var(--text-xs)] font-semibold transition-colors",
                    rate === r
                      ? "border-transparent bg-accent text-[color:var(--color-accent-foreground)]"
                      : "border-border hover:bg-muted",
                  )}
                >
                  {label}
                </button>
              ))}
            </div>
            <button
              onClick={() => setShowVoice((v) => !v)}
              className="ml-auto inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-[length:var(--text-xs)] font-semibold hover:bg-muted"
            >
              <Settings2 size={13} /> Voice
            </button></>}
          </div>

          {/* Voice picker */}
          {!audioFirst && showVoice ? (
            <div className="surface mb-3 p-4">
              {ready && voices.length === 0 ? (
                <p className="text-[length:var(--text-sm)] text-muted-foreground">
                  No Japanese voice is installed on this device. Add one in your OS speech settings
                  (macOS: System Settings → Accessibility → Spoken Content → System Voice → Manage
                  Voices; Windows: Settings → Time &amp; Language → Speech), then reload. Chrome and
                  Edge also offer high-quality online Japanese voices.
                </p>
              ) : (
                <>
                  <label className="mb-1.5 block text-[length:var(--text-xs)] font-semibold text-muted-foreground">
                    Japanese voice
                  </label>
                  <div className="flex flex-wrap items-center gap-2">
                    <select
                      value={voice?.voiceURI ?? ""}
                      onChange={(e) => setVoiceURI(e.target.value)}
                      className="min-w-0 flex-1 rounded-lg border border-border bg-card px-3 py-2 text-[length:var(--text-sm)]"
                    >
                      {voices.map((v) => (
                        <option key={v.voiceURI} value={v.voiceURI}>
                          {v.name}
                          {v.localService === false ? " · online" : ""}
                        </option>
                      ))}
                    </select>
                    <button
                      onClick={() => speak("こんにちは。日本語の音声のテストです。", { rate })}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-[length:var(--text-sm)] hover:bg-muted"
                    >
                      <Volume2 size={14} /> Test
                    </button>
                  </div>
                  <p className="mt-2 text-[length:var(--text-2xs)] text-muted-foreground">
                    Voices marked <span className="font-semibold">online</span> are neural and sound
                    closest to a native speaker. If the voice sounds robotic, pick an online or
                    &ldquo;Natural&rdquo; voice here.
                  </p>
                </>
              )}
            </div>
          ) : !audioFirst && quality === "standard" && ready ? (
            <button
              onClick={() => setShowVoice(true)}
              className="mb-3 block w-full rounded-lg border border-border bg-surface-1 px-3.5 py-2.5 text-left text-[length:var(--text-sm)] text-muted-foreground hover:bg-surface-2"
            >
              Using a basic system voice. For clearer audio, tap <span className="font-semibold text-foreground">Voice</span> and
              choose an “online” or “Natural” Japanese voice.
            </button>
          ) : null}
        </>
      )}

      {/* Transcript — hidden until asked for */}
      {(!audioFirst || grade) && <div className="surface p-5">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <span className="eyebrow">Transcript</span>
          <div className="ml-auto flex gap-1.5">
            {revealed ? (
              <>
                <Toggle on={furigana} onClick={() => setFurigana((v) => !v)}>
                  <Type size={13} /> Furigana
                </Toggle>
                <Toggle on={english} onClick={() => setEnglish((v) => !v)}>
                  Translation
                </Toggle>
                <Toggle on={false} onClick={() => setRevealed(false)}>
                  <EyeOff size={13} /> Hide
                </Toggle>
              </>
            ) : (
              <Toggle on={false} onClick={() => setRevealed(true)}>
                <Ear size={13} /> Show transcript
              </Toggle>
            )}
          </div>
        </div>

        {!revealed ? (
          <p className="text-[length:var(--text-sm)] italic text-muted-foreground">
            Play the audio and listen. Reveal the transcript only after you&apos;ve tried the
            question.
          </p>
        ) : (
          <div className={cn("space-y-2.5", !furigana && "no-furigana")}>
            {data.situation ? (
              <p className="rounded-lg bg-surface-1 px-3 py-2 text-[length:var(--text-sm)] text-muted-foreground">
                <span className="jp" dangerouslySetInnerHTML={{ __html: rubyHtml(data.situation.furigana) }} />
                {english ? (
                  <span className="mt-0.5 block">{data.situation.english}</span>
                ) : null}
              </p>
            ) : null}
            {data.script.map((line, i) => {
              // sequence index accounts for the optional leading situation line
              const seqIndex = data.situation ? i + 1 : i;
              return (
                <div
                  key={i}
                  className={cn(
                    "flex gap-2 rounded-lg px-2 py-1.5 -mx-2 transition-colors",
                    canPlay && activeLine === seqIndex && "bg-accent-soft",
                  )}
                >
                  {canPlay ? (
                    <button
                      onClick={() => playSingle(line, seqIndex)}
                      title="Play this line"
                      className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground hover:bg-muted"
                    >
                      <Play size={11} />
                    </button>
                  ) : null}
                  <span className="jp mt-1 w-12 shrink-0 text-[length:var(--text-xs)] font-semibold text-muted-foreground">
                    {line.speaker}
                  </span>
                  <div className="min-w-0">
                    <p
                      lang="ja"
                      className="jp text-[length:var(--text-lg)] leading-relaxed"
                      dangerouslySetInnerHTML={{ __html: rubyHtml(line.furigana) }}
                    />
                    {english ? (
                      <p className="mt-0.5 text-[length:var(--text-sm)] text-muted-foreground">
                        {line.english}
                      </p>
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      }
      {/* Questions — Japanese, like the test; graded and saved on the server */}
      <div className="mt-5 space-y-4">
        {data.last && !grade ? (
          <p className="text-[length:var(--text-sm)] text-muted-foreground">
            Last time: {data.last.correct} of {data.last.total} correct.
          </p>
        ) : null}
        {data.questions.map((q, qi) => {
          const sel = answers[qi];
          const g = grade?.questions[qi];
          return (
            <fieldset key={qi} className="surface p-5">
              <legend className="sr-only">{data.questions.length > 1 ? `Question ${qi + 1}` : "Question"}</legend>
              <div className="eyebrow mb-2">{data.questions.length > 1 ? `Question ${qi + 1}` : "Check your understanding"}</div>
              {audioFirst && !g ? null : q.promptFurigana ? (
                <p lang="ja" className="jp mb-1 text-[length:var(--text-md)] font-medium" dangerouslySetInnerHTML={{ __html: rubyHtml(q.promptFurigana) }} />
              ) : (
                <p className="mb-1 text-[length:var(--text-base)] font-medium">{q.prompt}</p>
              )}
              {(g || english) && q.promptEn ? <p className="mb-3 text-[length:var(--text-sm)] text-muted-foreground">{q.promptEn}</p> : <div className="mb-3" />}
              <ul className="space-y-2">
                {q.options.map((opt, ci) => {
                  const chosen = sel === opt.key;
                  const correct = g ? opt.key === g.answer : false;
                  const show = !!g;
                  return (
                    <li key={opt.key} className="flex items-center gap-2">
                      <button
                        type="button"
                        disabled={show || (audioFirst && !heard)}
                        aria-pressed={chosen}
                        onClick={() => setAnswers((a) => ({ ...a, [qi]: opt.key }))}
                        className={cn(
                          "flex min-h-11 w-full items-center gap-3 rounded-lg border px-3.5 py-2.5 text-left transition-colors",
                          show && correct && "border-success bg-success-soft",
                          show && chosen && !correct && "border-danger bg-danger-soft",
                          !show && chosen && "border-accent bg-accent-soft",
                          !show && !chosen && "border-border hover:bg-surface-1",
                          show && !correct && !chosen && "border-border opacity-70",
                        )}
                      >
                        <span
                          aria-hidden="true"
                          className={cn(
                            "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-[length:var(--text-2xs)] font-semibold",
                            chosen ? "border-transparent bg-accent text-white" : "border-border",
                            show && correct && "border-transparent bg-success text-white",
                            show && chosen && !correct && "border-transparent bg-danger text-white",
                          )}
                        >
                          {show && correct ? <Check size={12} aria-hidden="true" /> : show && chosen && !correct ? <X size={12} aria-hidden="true" /> : ci + 1}
                        </span>
                        <span className="min-w-0 flex-1">
                          {audioFirst && spokenOptions && !show ? <span>Option {ci + 1}</span> : opt.furigana ? (
                            <span lang="ja" className="jp text-[length:var(--text-base)]" dangerouslySetInnerHTML={{ __html: rubyHtml(opt.furigana) }} />
                          ) : (
                            <span lang="ja" className="jp text-[length:var(--text-base)]">{opt.text}</span>
                          )}
                          {show && opt.gloss ? <span className="mt-0.5 block text-[length:var(--text-xs)] text-muted-foreground">{opt.gloss}</span> : null}
                          {show && correct ? <span className="sr-only"> (correct answer)</span> : null}
                          {show && chosen && !correct ? <span className="sr-only"> (your answer)</span> : null}
                        </span>
                      </button>
                      {canPlay && opt.furigana && (!audioFirst || show) ? (
                        <button
                          type="button"
                          onClick={() => {
                            void playSingle({ speaker: "choice", furigana: opt.furigana ?? opt.text, english: "" });
                          }}
                          aria-label={`Play option ${ci + 1}`}
                          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground hover:bg-muted"
                        >
                          <Play size={13} aria-hidden="true" />
                        </button>
                      ) : null}
                    </li>
                  );
                })}
              </ul>
              {g?.explain ? (
                <p className="mt-3 rounded-lg bg-surface-1 px-3.5 py-2.5 text-[length:var(--text-sm)] text-foreground">
                  <span lang="ja" className="jp">{g.explain}</span>
                </p>
              ) : null}
            </fieldset>
          );
        })}
        {grade ? (
          <p role="status" className="text-[length:var(--text-md)] font-semibold">
            {grade.correct} of {grade.total} correct — saved.{" "}
            <button type="button" className="underline underline-offset-4" onClick={retry}>
              Try again
            </button>
          </p>
        ) : (
          <div>
            <button
              type="button"
              disabled={pending || Object.keys(answers).length < data.questions.length}
              onClick={check}
              className="min-h-11 rounded-full bg-accent px-5 py-2 text-[length:var(--text-sm)] font-semibold text-[color:var(--color-accent-foreground)] disabled:opacity-40"
            >
              {data.questions.length > 1 ? "Check answers" : "Check answer"}
            </button>
            {error ? (
              <p role="alert" className="mt-2 text-[length:var(--text-sm)] font-semibold text-danger">
                {error}
              </p>
            ) : null}
          </div>
        )}
      </div>

      <style>{`.no-furigana rt { visibility: hidden; }`}</style>
    </div>
  );
}

function Toggle({
  on,
  onClick,
  children,
}: {
  on: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      aria-pressed={on}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-[length:var(--text-xs)] font-semibold transition-colors",
        on
          ? "border-transparent bg-accent text-[color:var(--color-accent-foreground)]"
          : "border-border hover:bg-muted",
      )}
    >
      {children}
    </button>
  );
}
