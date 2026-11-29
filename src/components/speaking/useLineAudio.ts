"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { audioManifest, playClipFile } from "@/lib/listeningAudio";
import { useJapaneseSpeech } from "@/lib/useJapaneseSpeech";

export interface PlayableLine {
  audioId: string;
  plain: string;
}

/**
 * Play speaking lines: the neural-voice MP3 when scripts/generate-speaking-audio.py
 * (or the listening generator, for reused lines) has made one, the browser's
 * Japanese voice otherwise. One line plays at a time; `stop` ends it.
 */
export function useLineAudio() {
  const speech = useJapaneseSpeech();
  const { cancel, speak, supported } = speech;
  const [files, setFiles] = useState<Set<string> | null>(null);
  const [playing, setPlaying] = useState<string | null>(null);
  const elRef = useRef<HTMLAudioElement | null>(null);
  const tokenRef = useRef(0);

  useEffect(() => {
    let live = true;
    const token = tokenRef;
    const el = elRef;
    audioManifest().then((m) => live && setFiles(m));
    return () => {
      live = false;
      token.current++;
      el.current?.pause();
      cancel();
    };
  }, [cancel]);

  const hasVoice = supported && speech.voices.length > 0;
  const canPlay = (id: string) => hasVoice || !!files?.has(id);

  const stop = useCallback(() => {
    tokenRef.current++;
    elRef.current?.pause();
    elRef.current = null;
    cancel();
    setPlaying(null);
  }, [cancel]);

  /** Resolves when the line has finished (or was stopped). */
  const play = useCallback(
    async (line: PlayableLine, rate = 1) => {
      stop();
      const token = ++tokenRef.current;
      setPlaying(line.audioId);
      let ok = false;
      if (files?.has(line.audioId)) {
        ok = await playClipFile(line.audioId, rate, (el) => {
          if (token === tokenRef.current) elRef.current = el;
        }, { settleOnPause: true });
      }
      if (!ok && token === tokenRef.current && hasVoice) {
        const spoken = line.plain.replace(/(?<=[^\x00-\x7f])\s+|\s+(?=[^\x00-\x7f])/g, "");
        await speak(spoken, { rate });
      }
      if (token === tokenRef.current) setPlaying(null);
    },
    [files, speak, hasVoice, stop],
  );

  return { play, stop, playing, canPlay, hasFile: (id: string) => !!files?.has(id), quality: speech.quality, ready: speech.ready };
}
