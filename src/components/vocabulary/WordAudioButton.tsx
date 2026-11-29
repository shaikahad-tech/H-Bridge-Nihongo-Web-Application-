"use client";

import { useEffect, useRef, useState } from "react";
import { Square, Volume2 } from "lucide-react";
import { cn } from "@/lib/cn";

/**
 * Uses supplied editorial audio when available and the browser's Japanese
 * speech voice as an accessible fallback for entries that have no recording.
 */
export function WordAudioButton({
  text,
  audioUrl,
  label = "Listen",
  className,
}: {
  text: string;
  audioUrl?: string | null;
  label?: string;
  className?: string;
}) {
  const [speaking, setSpeaking] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(
    () => () => {
      window.speechSynthesis?.cancel();
      audioRef.current?.pause();
    },
    [],
  );

  function stop() {
    window.speechSynthesis?.cancel();
    audioRef.current?.pause();
    audioRef.current = null;
    setSpeaking(false);
  }

  function play() {
    if (speaking) return stop();
    setSpeaking(true);
    if (audioUrl) {
      const audio = new Audio(audioUrl);
      audioRef.current = audio;
      audio.onended = () => setSpeaking(false);
      // A broken file can both fire `error` and reject play(); fall back to
      // the speech voice once, and only if this clip is still the current one
      // (the learner may have pressed stop in between).
      let fellBack = false;
      const fallback = () => {
        if (fellBack || audioRef.current !== audio) return;
        fellBack = true;
        audioRef.current = null;
        speak();
      };
      audio.onerror = fallback;
      void audio.play().catch(fallback);
      return;
    }
    speak();
  }

  function speak() {
    if (!("speechSynthesis" in window)) {
      setSpeaking(false);
      return;
    }
    window.speechSynthesis.cancel(); // never queue a second reading behind the first
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "ja-JP";
    utterance.rate = 0.82;
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    window.speechSynthesis.speak(utterance);
  }

  return (
    <button
      type="button"
      onClick={play}
      aria-label={speaking ? `Stop ${label.toLowerCase()}` : `${label}: ${text}`}
      className={cn(
        "inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-card px-4 text-[length:var(--text-sm)] font-semibold hover:bg-surface-1",
        className,
      )}
    >
      {speaking ? <Square size={15} fill="currentColor" /> : <Volume2 size={16} />}
      {speaking ? "Stop" : label}
    </button>
  );
}
