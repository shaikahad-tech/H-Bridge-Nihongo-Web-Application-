"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { loadRecording, saveRecording } from "./recordings";

export type RecorderState = "idle" | "requesting" | "recording" | "denied" | "unsupported" | "error";

/** Longest single recording (seconds) — a retell or speech is the longest task. */
export const MAX_RECORD_SECONDS = 150;

/**
 * Record from the microphone, on the device only. The microphone is asked for
 * only when the learner presses Record, and released as soon as they stop.
 * A refusal is remembered for the page and the typed/chosen path is offered.
 */
export function useRecorder(storageKey: string) {
  const [state, setState] = useState<RecorderState>("idle");
  const [url, setUrl] = useState<string | null>(null);
  const [seconds, setSeconds] = useState(0);
  const rec = useRef<MediaRecorder | null>(null);
  const stream = useRef<MediaStream | null>(null);
  const chunks = useRef<Blob[]>([]);
  const timer = useRef<number>(0);
  const started = useRef(0);
  const urlRef = useRef<string | null>(null);

  const setBlob = useCallback((blob: Blob | null) => {
    if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    urlRef.current = blob ? URL.createObjectURL(blob) : null;
    setUrl(urlRef.current);
  }, []);

  useEffect(() => {
    const supported = typeof window !== "undefined" && !!navigator.mediaDevices?.getUserMedia && typeof MediaRecorder !== "undefined";
    if (!supported) setState("unsupported");
    let live = true;
    loadRecording(storageKey).then((b) => live && b && setBlob(b));
    return () => {
      live = false;
      window.clearInterval(timer.current);
      stream.current?.getTracks().forEach((t) => t.stop());
      if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    };
  }, [storageKey, setBlob]);

  const stop = useCallback(() => {
    window.clearInterval(timer.current);
    if (rec.current && rec.current.state !== "inactive") rec.current.stop();
  }, []);

  const start = useCallback(async () => {
    if (state === "unsupported" || state === "recording" || state === "requesting") return;
    setState("requesting");
    try {
      stream.current = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch (e) {
      setState((e as DOMException)?.name === "NotAllowedError" || (e as DOMException)?.name === "SecurityError" ? "denied" : "error");
      return;
    }
    chunks.current = [];
    const r = new MediaRecorder(stream.current);
    rec.current = r;
    r.ondataavailable = (ev) => ev.data.size && chunks.current.push(ev.data);
    r.onstop = () => {
      stream.current?.getTracks().forEach((t) => t.stop());
      stream.current = null;
      const blob = new Blob(chunks.current, { type: r.mimeType || "audio/webm" });
      setBlob(blob);
      void saveRecording(storageKey, blob);
      setState("idle");
    };
    r.start();
    started.current = Date.now();
    setSeconds(0);
    setState("recording");
    timer.current = window.setInterval(() => {
      const s = Math.floor((Date.now() - started.current) / 1000);
      setSeconds(s);
      if (s >= MAX_RECORD_SECONDS) stop();
    }, 250);
  }, [state, stop, storageKey, setBlob]);

  return { state, url, seconds, start, stop, hasRecording: !!url };
}
