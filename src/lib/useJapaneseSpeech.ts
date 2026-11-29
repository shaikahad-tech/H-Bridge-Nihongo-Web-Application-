"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

/**
 * Japanese speech-synthesis engine, tuned for clarity.
 *
 * The Web Speech API ships several Japanese voices of wildly different quality:
 * the built-in "compact" voices sound robotic, while the modern neural / cloud
 * voices ("…Online (Natural)" on Edge, "Google 日本語" on Chrome, "Kyoko" /
 * "O-ren" on Apple) sound close to a native speaker. Grabbing the *first* ja
 * voice — as naive code does — usually lands on the worst one.
 *
 * This hook ranks the available voices and defaults to the best, exposes the
 * full Japanese voice list for a picker, remembers the learner's choice, and
 * plays utterances line by line with sensible rate/pitch.
 */

export interface SpeechState {
  supported: boolean;
  voices: SpeechSynthesisVoice[]; // Japanese voices, best first
  voice: SpeechSynthesisVoice | null; // currently selected
  setVoiceURI: (uri: string) => void;
  ready: boolean; // voices have loaded (or we know there are none)
  quality: "natural" | "standard" | "none";
}

const STORAGE_KEY = "nihongo.voiceURI";

/** Higher score = clearer / more natural. */
function scoreVoice(v: SpeechSynthesisVoice): number {
  const name = v.name.toLowerCase();
  let s = 0;
  // Cloud / neural voices are dramatically better than local compact ones.
  if (v.localService === false) s += 100;
  if (/natural/.test(name)) s += 60;
  if (/neural/.test(name)) s += 55;
  if (/online/.test(name)) s += 45;
  if (/google/.test(name)) s += 40;
  if (/premium|enhanced/.test(name)) s += 35;
  // Known good named voices across platforms.
  const premium: Record<string, number> = {
    nanami: 30,
    keita: 28,
    "o-ren": 26,
    kyoko: 24,
    otoya: 22,
    ayumi: 18,
    haruka: 18,
    ichiro: 16,
    sayaka: 16,
    mizuki: 16,
    hifumi: 14,
  };
  for (const [key, bonus] of Object.entries(premium)) if (name.includes(key)) s += bonus;
  // Apple ships "novelty" character voices (Eddy, Flo, Grandma/Grandpa, Reed,
  // Rocko, Sandy, Shelley, Bells, Bubbles, Jester, Organ, Zarvox, Trinoids,
  // Whisper, Wobble, Bad News, Good News, Boing…). They are localized to
  // Japanese but sound robotic or comedic — push them below any real voice.
  const novelty =
    /(eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley|bells|bubbles|jester|organ|zarvox|trinoids|whisper|wobble|bad news|good news|boing|bahh|albert|superstar|junior|ralph|fred|kathy)/;
  if (novelty.test(name)) s -= 200;
  // Prefer an exact ja-JP tag.
  if (v.lang === "ja-JP") s += 10;
  else if (v.lang.toLowerCase().startsWith("ja")) s += 5;
  return s;
}

function isJapanese(v: SpeechSynthesisVoice): boolean {
  return v.lang.toLowerCase().startsWith("ja") || /japanese|日本語/i.test(v.name);
}

/**
 * Split Japanese text into chunks short enough that no single utterance hits
 * Chrome's ~15-second speechSynthesis stall (which garbles audio into buzzing).
 * Breaks on sentence punctuation first, then on 、 for long clauses.
 */
function splitForSpeech(text: string): string[] {
  const MAX = 60; // characters — well under the stall threshold at normal rates
  const sentences = text.match(/[^。！？!?]*[。！？!?]|[^。！？!?]+/g) ?? [text];
  const out: string[] = [];
  for (const raw of sentences) {
    const s = raw.trim();
    if (!s) continue;
    if (s.length <= MAX) {
      out.push(s);
      continue;
    }
    // Too long: break on commas, packing clauses up to MAX.
    let buf = "";
    for (const clause of s.split(/(?<=、)/)) {
      if (buf && (buf + clause).length > MAX) {
        out.push(buf);
        buf = clause;
      } else {
        buf += clause;
      }
    }
    if (buf.trim()) out.push(buf.trim());
  }
  return out;
}

export function useJapaneseSpeech(): SpeechState & {
  speak: (text: string, opts?: { rate?: number }) => Promise<void>;
  cancel: () => void;
} {
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [voiceURI, setVoiceURIState] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const [supported, setSupported] = useState(true);

  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      setSupported(false);
      setReady(true);
      return;
    }
    const load = () => {
      const all = window.speechSynthesis.getVoices();
      if (!all.length) return; // not populated yet
      const ja = all.filter(isJapanese).sort((a, b) => scoreVoice(b) - scoreVoice(a));
      setVoices(ja);
      setReady(true);
    };
    load();
    window.speechSynthesis.addEventListener("voiceschanged", load);
    // Safari sometimes never fires voiceschanged; poll briefly as a fallback.
    const t = window.setInterval(load, 500);
    const stop = window.setTimeout(() => {
      window.clearInterval(t);
      setReady(true);
    }, 3000);
    return () => {
      window.speechSynthesis.removeEventListener("voiceschanged", load);
      window.clearInterval(t);
      window.clearTimeout(stop);
      window.speechSynthesis.cancel();
    };
  }, []);

  // Restore the saved choice once voices are available.
  useEffect(() => {
    if (!voices.length) return;
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved && voices.some((v) => v.voiceURI === saved)) {
        setVoiceURIState(saved);
        return;
      }
    } catch {
      /* ignore */
    }
    setVoiceURIState(voices[0]!.voiceURI); // best-ranked
  }, [voices]);

  const voice = useMemo(
    () => voices.find((v) => v.voiceURI === voiceURI) ?? voices[0] ?? null,
    [voices, voiceURI],
  );

  const setVoiceURI = useCallback((uri: string) => {
    setVoiceURIState(uri);
    try {
      window.localStorage.setItem(STORAGE_KEY, uri);
    } catch {
      /* ignore */
    }
  }, []);

  const cancelledRef = useRef(false);
  const cancel = useCallback(() => {
    cancelledRef.current = true;
    if (typeof window !== "undefined" && "speechSynthesis" in window)
      window.speechSynthesis.cancel();
  }, []);

  const speak = useCallback(
    (text: string, opts?: { rate?: number }) =>
      new Promise<void>((resolve) => {
        if (!supported) return resolve();
        const synth = window.speechSynthesis;
        cancelledRef.current = false;

        // Clear anything stuck in the queue. Chrome can leave a half-finished
        // utterance behind, and speaking over it produces the buzzing /
        // "zzzz" artifact — so we always start from a clean queue.
        synth.cancel();

        // Break the text into short chunks. A single utterance longer than
        // ~15s triggers Chrome's auto-pause bug (the audio turns to buzz or
        // cuts out), so no chunk is allowed to get near that.
        const chunks = splitForSpeech(text);
        if (!chunks.length) return resolve();

        let settled = false;
        let keepAlive = 0;
        let watchdog = 0;
        const finish = () => {
          if (settled) return;
          settled = true;
          if (keepAlive) window.clearInterval(keepAlive);
          if (watchdog) window.clearTimeout(watchdog);
          resolve();
        };

        // Keep-alive: Chrome silently pauses synthesis after ~15s. A periodic
        // pause()+resume() defeats it without an audible seam at our chunk
        // lengths. Self-clears if the caller cancels.
        keepAlive = window.setInterval(() => {
          if (cancelledRef.current) {
            window.clearInterval(keepAlive);
            return;
          }
          try {
            synth.pause();
            synth.resume();
          } catch {
            /* ignore */
          }
        }, 9000);

        // Queue every chunk; the browser plays them back to back. We resolve on
        // the last chunk so callers can await a whole line.
        const rate = opts?.rate ?? 0.95;
        chunks.forEach((chunk, i) => {
          const u = new SpeechSynthesisUtterance(chunk);
          u.lang = voice?.lang ?? "ja-JP";
          u.rate = rate;
          u.pitch = 1;
          u.volume = 1;
          if (voice) u.voice = voice;
          if (i === chunks.length - 1) {
            u.onend = finish;
            u.onerror = finish;
          }
          synth.speak(u);
        });

        // Watchdog: some Chrome/Safari builds drop the final onend. Estimate the
        // spoken duration and resolve anyway, so a sequence never deadlocks or
        // lets the next line start on top of this one.
        const chars = chunks.reduce((n, c) => n + c.length, 0);
        const estMs = (chars / rate) * 190 + 2500;
        watchdog = window.setTimeout(finish, estMs + 6000);
      }),
    [voice, supported],
  );

  // "natural" = an online/neural voice or a known-good named local voice
  // (Kyoko, Otoya, Haruka, Ayumi…). "standard" = a generic/basic local voice,
  // which triggers the nudge to pick a better one.
  const quality: SpeechState["quality"] = !voice
    ? "none"
    : scoreVoice(voice) >= 25
      ? "natural"
      : "standard";

  return { supported, voices, voice, setVoiceURI, ready, quality, speak, cancel };
}
