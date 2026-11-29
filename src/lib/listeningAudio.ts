"use client";

/**
 * Pre-generated listening audio.
 *
 * When the learner (or a build step) has run scripts/generate-listening-audio.py,
 * public/audio holds one neural-voice MP3 per spoken line plus a manifest.json
 * listing the ids that exist. The player prefers these files for consistent playback — and falls back to browser speech for any id not
 * in the manifest (or when the script has never been run, so the manifest is
 * absent and the set is simply empty).
 */

let manifestPromise: Promise<Set<string>> | null = null;

/** Load the manifest once per page session. */
export function audioManifest(): Promise<Set<string>> {
  if (!manifestPromise) {
    manifestPromise = fetch("/audio/manifest.json", { cache: "no-cache" })
      .then((r) => (r.ok ? (r.json() as Promise<string[]>) : []))
      .then((ids) => new Set(ids))
      .catch(() => new Set<string>());
  }
  return manifestPromise;
}

/**
 * Play a pre-generated clip. Resolves true once it finishes, false if it could
 * not play (missing/corrupt) so the caller can fall back to speech. The element
 * is handed to `onEl` so the caller can stop it.
 */
export function playClipFile(
  id: string,
  rate: number,
  onEl: (el: HTMLAudioElement | null) => void,
  { settleOnPause = false } = {},
): Promise<boolean> {
  return new Promise<boolean>((resolve) => {
    const el = new Audio(`/audio/${id}.mp3`);
    el.playbackRate = rate; // one natural-speed file serves Slow/Natural/Fast
    let settled = false;
    const done = (ok: boolean) => {
      if (settled) return;
      settled = true;
      onEl(null);
      resolve(ok);
    };
    if (settleOnPause) el.onpause = () => done(false);
    el.onended = () => done(true);
    el.onerror = () => done(false);
    onEl(el);
    el.play().catch(() => done(false));
  });
}
