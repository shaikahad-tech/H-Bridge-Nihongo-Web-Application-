"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/* Minimal typing for the Web Speech API's recogniser (not in lib.dom for every browser). */
interface Recognition {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((e: { resultIndex: number; results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal: boolean }> }) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}
type RecognitionCtor = new () => Recognition;

function ctor(): RecognitionCtor | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as { SpeechRecognition?: RecognitionCtor; webkitSpeechRecognition?: RecognitionCtor };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

/**
 * Opt-in Japanese speech recognition (the browser's own service — in some
 * browsers that means audio goes to the browser maker's servers, which the
 * page says before it is turned on). The transcript lives only in this
 * component's memory; callers save keyword counts, never the text.
 */
export function useRecognition() {
  const [supported, setSupported] = useState(false);
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [error, setError] = useState<string | null>(null);
  const rec = useRef<Recognition | null>(null);
  const finals = useRef("");

  useEffect(() => {
    setSupported(!!ctor());
    return () => rec.current?.stop();
  }, []);

  const start = useCallback(() => {
    const C = ctor();
    if (!C) return;
    finals.current = "";
    setTranscript("");
    setError(null);
    const r = new C();
    r.lang = "ja-JP";
    r.continuous = true;
    r.interimResults = true;
    r.onresult = (e) => {
      let interim = "";
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const res = e.results[i]!;
        if (res.isFinal) finals.current += res[0]!.transcript;
        else interim += res[0]!.transcript;
      }
      setTranscript(finals.current + interim);
    };
    r.onerror = (e) => setError(e.error === "not-allowed" ? "The microphone is blocked for recognition." : "Recognition stopped.");
    r.onend = () => setListening(false);
    rec.current = r;
    r.start();
    setListening(true);
  }, []);

  const stop = useCallback(() => {
    rec.current?.stop();
    setListening(false);
  }, []);

  const clear = useCallback(() => {
    finals.current = "";
    setTranscript("");
  }, []);

  return { supported, listening, transcript, error, start, stop, clear };
}
