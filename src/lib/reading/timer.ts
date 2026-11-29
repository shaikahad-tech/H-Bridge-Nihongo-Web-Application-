/**
 * The reading timer as a pure state machine (WCAG 2.2.1 Timing Adjustable):
 * the learner can pause it, extend the limit by half, or turn it off, and
 * running out never ends the attempt — it is only noted as "over time".
 *
 * Announcements for screen readers are sparse — half time, five minutes
 * left (on limits over ten minutes), one minute left, time up — never a
 * per-second countdown.
 */
import { EXTEND_FACTOR, timeLimit, type TimerMode } from "./standards";

export interface TimerState {
  mode: TimerMode;
  /** Exam-pace seconds for this passage or section. */
  base: number;
  /** Active seconds so far (pauses excluded). */
  elapsed: number;
  running: boolean;
  /** Milestones already announced, so each is said once. */
  announced: string[];
}

export type TimerAction =
  | { type: "tick"; seconds: number }
  | { type: "pause" }
  | { type: "resume" }
  | { type: "mode"; mode: TimerMode };

export function initialTimer(base: number, mode: TimerMode = "paced", elapsed = 0): TimerState {
  return { mode, base, elapsed, running: true, announced: [] };
}

export const limitOf = (s: TimerState) => timeLimit(s.base, s.mode);
export const remaining = (s: TimerState) => {
  const l = limitOf(s);
  return l === null ? null : l - s.elapsed;
};
export const isOverTime = (s: TimerState) => {
  const l = limitOf(s);
  return l !== null && s.elapsed > l;
};

export function timerReducer(s: TimerState, a: TimerAction): TimerState {
  switch (a.type) {
    case "tick":
      return s.running && a.seconds > 0 ? { ...s, elapsed: s.elapsed + a.seconds } : s;
    case "pause":
      return { ...s, running: false };
    case "resume":
      return { ...s, running: true };
    case "mode": {
      // A new limit: milestones already behind it stay silent, those ahead are re-armed.
      const next = { ...s, mode: a.mode };
      return { ...next, announced: passedMilestones(next) };
    }
  }
}

function passedMilestones(s: TimerState): string[] {
  const limit = limitOf(s);
  if (limit === null) return [];
  const left = limit - s.elapsed;
  const out: string[] = [];
  if (s.elapsed >= limit / 2) out.push("half");
  if (left <= 300) out.push("5min");
  if (left <= 60) out.push("1min");
  if (left <= 0) out.push("up");
  return out;
}

/** The milestone a state has newly reached, if any (call after each tick). */
export function dueAnnouncement(s: TimerState): { id: string; text: string } | null {
  const limit = limitOf(s);
  if (limit === null) return null;
  const left = limit - s.elapsed;
  const once = (id: string, text: string) => (s.announced.includes(id) ? null : { id, text });
  if (left <= 0) return once("up", "Time is up. You can keep going — this attempt will be marked over time.");
  if (left <= 60) return once("1min", "One minute left.");
  if (limit > 600 && left <= 300) return once("5min", "Five minutes left.");
  if (limit >= 300 && s.elapsed >= limit / 2) return once("half", "Half the time has passed.");
  return null;
}

export const markAnnounced = (s: TimerState, id: string): TimerState => ({ ...s, announced: [...s.announced, id] });

/** m:ss (or h:mm:ss) for display. */
export function clock(seconds: number): string {
  const sign = seconds < 0 ? "−" : "";
  const t = Math.abs(Math.round(seconds));
  const h = Math.floor(t / 3600);
  const m = Math.floor((t % 3600) / 60);
  const sec = t % 60;
  const mm = h ? String(m).padStart(2, "0") : String(m);
  return `${sign}${h ? `${h}:` : ""}${mm}:${String(sec).padStart(2, "0")}`;
}

/** "8 minutes 20 seconds" — for screen readers and labels. */
export function spokenDuration(seconds: number): string {
  const t = Math.max(0, Math.round(seconds));
  const m = Math.floor(t / 60);
  const s = t % 60;
  const parts = [];
  if (m) parts.push(`${m} minute${m === 1 ? "" : "s"}`);
  if (s || !m) parts.push(`${s} second${s === 1 ? "" : "s"}`);
  return parts.join(" ");
}

export { EXTEND_FACTOR };
