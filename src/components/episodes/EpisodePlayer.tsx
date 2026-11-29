"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Check, ChevronRight, CircleHelp, Headphones, Mic, RotateCcw, Volume2 } from "lucide-react";
import type { Episode } from "@/lib/episodes/content";
import { cn } from "@/lib/cn";

const progressKey = (slug: string) => `hbridge.episode.${slug}.progress`;

function useSceneVoice(language: string) {
  const [speaking, setSpeaking] = useState(false);
  // Keep the server and the first client render identical. Capability checks
  // happen after hydration, then the listen control can safely appear.
  const [supported, setSupported] = useState(false);
  useEffect(() => {
    setSupported("speechSynthesis" in window);
    return () => window.speechSynthesis?.cancel();
  }, []);
  function play(text: string) {
    if (!supported) return;
    window.speechSynthesis.cancel();
    const next = new SpeechSynthesisUtterance(text);
    next.lang = language;
    next.rate = language.startsWith("ja") ? 0.82 : 0.95;
    next.onend = () => setSpeaking(false);
    next.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(next);
  }
  return { supported, speaking, play };
}

export function EpisodePlayer({ episode }: { episode: Episode }) {
  const [beatIndex, setBeatIndex] = useState(0);
  const [showHelp, setShowHelp] = useState(false);
  const [answer, setAnswer] = useState<string | null>(null);
  const [response, setResponse] = useState<string | null>(null);
  const [completed, setCompleted] = useState(false);
  const { supported, speaking, play } = useSceneVoice(episode.character.voice);
  const beat = episode.beats[beatIndex]!;
  const progress = useMemo(() => (completed ? 1 : beatIndex / episode.beats.length), [completed, beatIndex, episode.beats.length]);

  useEffect(() => {
    try {
      const saved = Number(window.localStorage.getItem(progressKey(episode.slug)));
      if (Number.isInteger(saved) && saved >= 0 && saved < episode.beats.length) setBeatIndex(saved);
    } catch { /* Storage is optional in the authored fallback. */ }
  }, [episode.slug, episode.beats.length]);

  useEffect(() => {
    setShowHelp(false); setAnswer(null); setResponse(null);
    try { window.localStorage.setItem(progressKey(episode.slug), String(beatIndex)); } catch { /* no-op */ }
  }, [beatIndex, episode.slug]);

  function choose(id: string) {
    const choice = beat.choices?.find((item) => item.id === id);
    if (!choice) return;
    setAnswer(id); setResponse(choice.response);
  }
  function advance() {
    if (beat.choices && !answer) return;
    if (beatIndex >= episode.beats.length - 1) {
      setCompleted(true);
      try { window.localStorage.removeItem(progressKey(episode.slug)); } catch { /* no-op */ }
      return;
    }
    setBeatIndex((current) => current + 1);
  }
  function restart() { setCompleted(false); setBeatIndex(0); }

  if (completed) return (
    <section className="surface mx-auto max-w-2xl p-6 sm:p-8" aria-labelledby="episode-complete">
      <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-full bg-progress-soft text-progress"><Check size={23} strokeWidth={2.4} /></div>
      <p className="eyebrow">Episode complete</p>
      <h1 id="episode-complete" className="mt-1 text-[length:var(--text-2xl)] font-semibold">You finished {episode.title}.</h1>
      <p className="mt-3 max-w-prose leading-relaxed text-muted-foreground">{episode.language === "ja" ? "You used English intentions to produce Japanese in a real situation. Review the two key lines while they are still fresh." : "You practised a clear, respectful request in a realistic conversation. Keep the phrase ready for your next class or meeting."}</p>
      <div className="mt-6 rounded-lg bg-muted p-4 text-[length:var(--text-sm)]"><p className="font-semibold">What was recorded in this pilot</p><p className="mt-1 text-muted-foreground">Scene completion is saved on this device. Review scheduling and verified attempts will move to the episode service in the next backend module.</p></div>
      <div className="mt-6 flex flex-wrap gap-3"><Link href="/episodes" className="cta">Choose another episode <ChevronRight size={16} /></Link><button type="button" onClick={restart} className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2.5 text-[length:var(--text-sm)] font-semibold hover:bg-muted"><RotateCcw size={15} /> Replay scene</button></div>
    </section>
  );

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-5 flex items-center justify-between gap-4"><Link href="/episodes" className="text-[length:var(--text-sm)] text-muted-foreground hover:text-foreground">Episodes</Link><span className="text-[length:var(--text-xs)] font-semibold tabular-nums text-muted-foreground">Scene {beatIndex + 1} of {episode.beats.length}</span></div>
      <div className="mb-7 h-1.5 overflow-hidden rounded-full bg-muted" aria-label={`${Math.round(progress * 100)}% complete`} role="progressbar" aria-valuenow={Math.round(progress * 100)} aria-valuemin={0} aria-valuemax={100}><div className="bar-fill h-full rounded-full" style={{ width: `${Math.max(8, progress * 100)}%` }} /></div>
      <section className="surface overflow-hidden" aria-labelledby="episode-title">
        <header className="border-b border-border bg-surface-1 px-5 py-5 sm:px-7"><div className="flex flex-wrap items-start justify-between gap-4"><div><p className="eyebrow">{episode.eyebrow}</p><h1 id="episode-title" className="mt-1 text-[length:var(--text-xl)] font-semibold">{episode.title}</h1><p className="mt-1 text-[length:var(--text-sm)] text-muted-foreground">{episode.setting}</p></div><div className="flex items-center gap-2 rounded-full border border-border bg-card px-3 py-2"><span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent text-[length:var(--text-xs)] font-semibold text-accent-foreground" lang={episode.language === "ja" ? "ja" : undefined}>{episode.character.initial}</span><span className="text-[length:var(--text-xs)]"><strong>{episode.character.name}</strong><span className="block text-muted-foreground">{episode.character.role}</span></span></div></div></header>
        <div className="space-y-6 p-5 sm:p-7">
          {beat.objective ? <div className="flex gap-3 rounded-lg border border-border bg-surface-1 p-4"><CircleHelp size={18} className="mt-0.5 shrink-0 text-muted-foreground" /><div><p className="eyebrow">Scene goal</p><p className="mt-1 text-[length:var(--text-sm)] leading-relaxed">{beat.objective}</p></div></div> : null}
          <div className={cn("max-w-[90%] rounded-2xl border border-border p-5", beat.speaker === "Your turn" ? "ml-auto bg-accent-soft" : "bg-card")}>
            <div className="mb-3 flex items-center justify-between gap-3"><span className="text-[length:var(--text-xs)] font-semibold text-muted-foreground">{beat.speaker}</span>{supported ? <button type="button" onClick={() => play(beat.audioText)} className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-border bg-card px-3 text-[length:var(--text-xs)] font-semibold hover:bg-muted" aria-label={`Play ${beat.speaker}'s line`}><Volume2 size={14} /> {speaking ? "Playing" : "Listen"}</button> : null}</div>
            {beat.japanese ? <p lang="ja" className="jp text-[length:var(--text-xl)] leading-relaxed">{beat.japanese}</p> : null}
            {beat.reading && beat.japanese !== beat.reading ? <p lang="ja" className="jp mt-1 text-[length:var(--text-sm)] text-muted-foreground">{beat.reading}</p> : null}
            <p className={cn("leading-relaxed", beat.japanese && !showHelp ? "mt-2 text-[length:var(--text-sm)] text-muted-foreground" : "text-[length:var(--text-md)]")}>{beat.japanese && !showHelp ? "Try the meaning first, then reveal English help." : beat.english}</p>
            {beat.japanese ? <button type="button" onClick={() => setShowHelp((visible) => !visible)} className="mt-3 text-[length:var(--text-sm)] font-semibold text-link hover:underline">{showHelp ? "Hide English help" : "Reveal English help"}</button> : null}
          </div>
          {beat.choices ? <section aria-labelledby="your-turn"><p id="your-turn" className="eyebrow mb-2">Your turn</p><p className="mb-3 text-[length:var(--text-base)] font-semibold">{beat.learnerPrompt}</p><div className="space-y-2">{beat.choices.map((choice) => { const selected = answer === choice.id; return <button key={choice.id} type="button" disabled={!!answer} onClick={() => choose(choice.id)} className={cn("w-full rounded-lg border px-4 py-3 text-left text-[length:var(--text-base)] transition-colors", selected ? choice.correct ? "border-progress bg-progress-soft" : "border-warning bg-warning-soft" : "border-border bg-card hover:bg-surface-1", answer && !selected && "opacity-55")}><span lang={episode.language === "ja" ? "ja" : undefined} className={episode.language === "ja" ? "jp" : undefined}>{choice.label}</span></button>; })}</div>{response ? <div className="mt-4 rounded-lg bg-muted p-4 text-[length:var(--text-sm)] leading-relaxed" role="status">{response}</div> : null}</section> : null}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5"><p className="flex items-center gap-1.5 text-[length:var(--text-xs)] text-muted-foreground"><Headphones size={14} /> {supported ? "Text-to-speech is available for this scene." : "Text playback is unavailable in this browser."}</p><button type="button" disabled={!!beat.choices && !answer} onClick={advance} className="cta disabled:cursor-not-allowed disabled:opacity-45">{beatIndex === episode.beats.length - 1 ? "Finish episode" : "Continue"} <ChevronRight size={16} /></button></div>
        </div>
      </section>
      <aside className="mt-5 flex gap-3 rounded-lg border border-border bg-surface-1 p-4 text-[length:var(--text-xs)] text-muted-foreground"><Mic size={16} className="shrink-0" /><p>{episode.fallback}</p></aside>
    </div>
  );
}
