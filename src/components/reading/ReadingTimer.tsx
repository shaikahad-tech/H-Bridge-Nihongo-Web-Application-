"use client";

import { useCallback, useEffect, useReducer, useState } from "react";
import { Pause, Play, Timer } from "lucide-react";
import { cn } from "@/lib/cn";
import type { TimerMode } from "@/lib/reading/standards";
import {
  clock,
  dueAnnouncement,
  initialTimer,
  isOverTime,
  limitOf,
  markAnnounced,
  remaining,
  spokenDuration,
  timerReducer,
  type TimerAction,
  type TimerState,
} from "@/lib/reading/timer";

type Action = TimerAction | { type: "announced"; id: string } | { type: "reset"; base: number; mode: TimerMode; elapsed: number };

function reducer(s: TimerState, a: Action): TimerState {
  if (a.type === "announced") return markAnnounced(s, a.id);
  if (a.type === "reset") return initialTimer(a.base, a.mode, a.elapsed);
  return timerReducer(s, a);
}

/**
 * Active reading time. Counts only while running and while the page is
 * visible; announces sparse milestones (never every second).
 */
export function useReadingTimer(base: number, mode: TimerMode, elapsed = 0) {
  const [state, dispatch] = useReducer(reducer, undefined, () => initialTimer(base, mode, elapsed));
  const [announcement, setAnnouncement] = useState("");

  useEffect(() => {
    if (!state.running) return;
    const t = window.setInterval(() => {
      if (document.visibilityState === "visible") dispatch({ type: "tick", seconds: 1 });
    }, 1000);
    return () => window.clearInterval(t);
  }, [state.running]);

  useEffect(() => {
    const a = dueAnnouncement(state);
    if (a) {
      setAnnouncement(a.text);
      dispatch({ type: "announced", id: a.id });
    }
  }, [state]);

  return {
    state,
    pause: useCallback(() => dispatch({ type: "pause" }), []),
    resume: useCallback(() => dispatch({ type: "resume" }), []),
    setMode: useCallback((m: TimerMode) => {
      dispatch({ type: "mode", mode: m });
      setAnnouncement(m === "untimed" ? "Time limit turned off." : m === "extended" ? "Time limit extended by half." : "Exam pace time limit.");
    }, []),
    reset: useCallback((b: number, m: TimerMode, e = 0) => {
      dispatch({ type: "reset", base: b, mode: m, elapsed: e });
      setAnnouncement("");
    }, []),
    announcement,
  };
}

export type ReadingTimerControls = ReturnType<typeof useReadingTimer>;

/**
 * WCAG 2.2.1 Timing Adjustable: the limit can be paused, extended by half or
 * turned off, and running out never ends the attempt. The visible clock has
 * role="timer" (not announced each second); milestones go to a polite live
 * region.
 */
export function ReadingTimer({ timer, label = "Time" }: { timer: ReadingTimerControls; label?: string }) {
  const { state } = timer;
  const limit = limitOf(state);
  const left = remaining(state);
  const over = isOverTime(state);
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2 rounded-lg border border-border bg-card px-4 py-2">
      <span className="inline-flex items-center gap-2">
        <Timer size={18} aria-hidden="true" className={over ? "text-danger" : "text-muted-foreground"} />
        <span className="text-[length:var(--text-sm)] text-muted-foreground">{label}</span>
        <span
          role="timer"
          aria-label={
            limit === null ? `${spokenDuration(state.elapsed)} so far, no limit` : over ? `Over time by ${spokenDuration(-left!)}` : `${spokenDuration(left!)} left`
          }
          className={cn("font-semibold tabular-nums text-[length:var(--text-md)]", over && "text-danger")}
        >
          {limit === null ? clock(state.elapsed) : over ? `+${clock(-left!)}` : clock(left!)}
        </span>
        {limit !== null ? <span className="text-[length:var(--text-xs)] text-muted-foreground">of {clock(limit)}</span> : null}
        {over ? <span className="text-[length:var(--text-xs)] font-semibold text-danger">Over time</span> : null}
        {!state.running ? <span className="text-[length:var(--text-xs)] font-semibold text-muted-foreground">Paused</span> : null}
      </span>
      <span className="ml-auto inline-flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={state.running ? timer.pause : timer.resume}
          className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-border bg-card px-4 text-[length:var(--text-sm)] font-semibold hover:bg-surface-1"
        >
          {state.running ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
          {state.running ? "Pause" : "Resume"}
        </button>
        <label className="inline-flex min-h-11 items-center gap-2 text-[length:var(--text-sm)]">
          <span className="text-muted-foreground">Limit</span>
          <select
            value={state.mode}
            onChange={(e) => timer.setMode(e.target.value as TimerMode)}
            className="min-h-11 rounded-full border border-border bg-card px-3 text-[length:var(--text-sm)]"
          >
            <option value="paced">Exam pace</option>
            <option value="extended">Extended (+50%)</option>
            <option value="untimed">No limit</option>
          </select>
        </label>
      </span>
      <p role="status" aria-live="polite" className="sr-only">
        {timer.announcement}
      </p>
    </div>
  );
}
