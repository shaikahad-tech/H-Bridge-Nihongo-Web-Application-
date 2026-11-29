/**
 * Learner progress for grammar — derived from evidence, never from page visits
 * (docs/GRAMMAR_PRODUCT_SPEC.md §2 learning req 4 & 7, §3 track states).
 *
 *   Not started     no practice attempts and no review card
 *   Learning        practising, but the check is not yet passed
 *   Ready to review recognition AND guided production (AND the contrast, when
 *                   the point has one) answered correctly
 *   Retained        in review and the SRS interval has reached 21 days
 *
 * A point is COMPLETE for track purposes when its check is passed AND it has
 * been added to review or deliberately skipped (spec §2 learning req 7).
 */
import type { Stage } from "./contract";

export type PointState = "not-started" | "learning" | "ready-to-review" | "retained";

export const POINT_STATE_LABEL: Record<PointState, string> = {
  "not-started": "Not started",
  learning: "Learning",
  "ready-to-review": "Ready to review",
  retained: "Retained",
};

/** Days of SRS interval at which a card counts as retained (Anki's "mature"). */
export const RETAINED_INTERVAL_DAYS = 21;

export interface AttemptEvidence {
  exerciseId: string;
  stage: Stage;
  isCorrect: boolean;
}

export interface ReviewEvidence {
  suspended: boolean;
  intervalDays: number;
}

export interface PointEvidence {
  attempts: AttemptEvidence[];
  /** How many practice items of each stage the point offers. */
  available: Record<Stage, number>;
  review: ReviewEvidence | null;
}

const correctItems = (attempts: AttemptEvidence[], stage: Stage) =>
  new Set(attempts.filter((a) => a.stage === stage && a.isCorrect).map((a) => a.exerciseId)).size;

/** What the check still needs, per stage (0 = satisfied). */
export function checkRemaining(e: PointEvidence): Record<Stage, number> {
  const need = {
    recognition: Math.min(2, e.available.recognition),
    "guided-production": Math.min(1, e.available["guided-production"]),
    contrast: Math.min(1, e.available.contrast),
  };
  return {
    recognition: Math.max(0, need.recognition - correctItems(e.attempts, "recognition")),
    "guided-production": Math.max(0, need["guided-production"] - correctItems(e.attempts, "guided-production")),
    contrast: Math.max(0, need.contrast - correctItems(e.attempts, "contrast")),
  };
}

/** Recognition, then guided production, then the contrast — all evidenced. */
export function checkPassed(e: PointEvidence): boolean {
  const total = e.available.recognition + e.available["guided-production"] + e.available.contrast;
  if (total === 0) return false; // nothing to evidence learning with
  const r = checkRemaining(e);
  return r.recognition === 0 && r["guided-production"] === 0 && r.contrast === 0;
}

export function pointState(e: PointEvidence): PointState {
  if (e.review && !e.review.suspended && e.review.intervalDays >= RETAINED_INTERVAL_DAYS) return "retained";
  if (checkPassed(e)) return "ready-to-review";
  if (e.attempts.length > 0 || e.review) return "learning";
  return "not-started";
}

/** Added to review or deliberately skipped (a suspended card records the skip). */
export const reviewDecided = (e: PointEvidence) => e.review !== null;

export function pointComplete(e: PointEvidence): boolean {
  return checkPassed(e) && reviewDecided(e);
}

// ── Tracks and the resume card ──────────────────────────────────────────────

export interface TrackPointStatus {
  slug: string;
  title: string;
  state: PointState;
  complete: boolean;
}
export interface TrackLessonStatus {
  slug: string;
  title: string;
  estMinutes: number;
  points: TrackPointStatus[];
}
export interface TrackStatus {
  slug: string;
  title: string;
  lessons: TrackLessonStatus[];
}

export const lessonComplete = (l: TrackLessonStatus) => l.points.length > 0 && l.points.every((p) => p.complete);
export const trackComplete = (t: TrackStatus) => t.lessons.length > 0 && t.lessons.every(lessonComplete);

export function trackCounts(t: TrackStatus) {
  const points = t.lessons.flatMap((l) => l.points);
  const count = (s: PointState) => points.filter((p) => p.state === s).length;
  return {
    total: points.length,
    complete: points.filter((p) => p.complete).length,
    notStarted: count("not-started"),
    learning: count("learning"),
    ready: count("ready-to-review"),
    retained: count("retained"),
  };
}

export type NextAction =
  | { kind: "review"; count: number }
  | { kind: "continue"; track: string; trackTitle: string; lesson: string; lessonTitle: string; point: string; pointTitle: string; estMinutes: number }
  | { kind: "start"; track: string; trackTitle: string; lesson: string; lessonTitle: string; estMinutes: number }
  | { kind: "level-complete" }
  | { kind: "none" };

/**
 * The single next step for the resume card (spec §3): due grammar reviews
 * first, then the first unfinished lesson in track order.
 */
export function nextAction(dueGrammar: number, tracks: TrackStatus[]): NextAction {
  if (dueGrammar > 0) return { kind: "review", count: dueGrammar };
  if (!tracks.length || tracks.every((t) => !t.lessons.length)) return { kind: "none" };
  for (const t of tracks) {
    for (const l of t.lessons) {
      if (lessonComplete(l)) continue;
      const started = l.points.some((p) => p.state !== "not-started" || p.complete);
      const point = l.points.find((p) => !p.complete) ?? l.points[0]!;
      if (!started)
        return { kind: "start", track: t.slug, trackTitle: t.title, lesson: l.slug, lessonTitle: l.title, estMinutes: l.estMinutes };
      return {
        kind: "continue",
        track: t.slug,
        trackTitle: t.title,
        lesson: l.slug,
        lessonTitle: l.title,
        point: point.slug,
        pointTitle: point.title,
        estMinutes: l.estMinutes,
      };
    }
  }
  return { kind: "level-complete" };
}

// ── Weak areas ──────────────────────────────────────────────────────────────

export interface WeakAreaInput {
  slug: string;
  title: string;
  attempts: { isCorrect: boolean; stage: Stage; contrastKey?: string | null }[];
}
export interface WeakArea {
  slug: string;
  title: string;
  accuracy: number;
  attempts: number;
  missedContrast: boolean;
}

/** Evidence needed before a point can be called weak. */
export const WEAK_MIN_ATTEMPTS = 3;
export const WEAK_MAX_ACCURACY = 0.7;

/**
 * At most three weak patterns (spec §3). Empty until enough evidence exists,
 * so the section stays hidden for new learners.
 */
export function weakAreas(points: WeakAreaInput[], limit = 3): WeakArea[] {
  return points
    .filter((p) => p.attempts.length >= WEAK_MIN_ATTEMPTS)
    .map((p) => {
      const correct = p.attempts.filter((a) => a.isCorrect).length;
      return {
        slug: p.slug,
        title: p.title,
        attempts: p.attempts.length,
        accuracy: correct / p.attempts.length,
        missedContrast: p.attempts.some((a) => a.stage === "contrast" && !a.isCorrect),
      };
    })
    .filter((w) => w.accuracy < WEAK_MAX_ACCURACY)
    .sort((a, b) => a.accuracy - b.accuracy || b.attempts - a.attempts)
    .slice(0, limit);
}

// ── Diagnostic ──────────────────────────────────────────────────────────────

export interface DiagnosticItemResult {
  exerciseId: string;
  isCorrect: boolean | null; // null = not attempted yet
  criticalKey?: string | null;
}

/**
 * N5 exit (spec §4): at least `minItems` attempted, ≥ passPercent overall,
 * and every critical contrast tested answered correctly. Uses each item's
 * latest attempt.
 */
export function diagnosticResult(items: DiagnosticItemResult[], passPercent: number, minItems: number) {
  const attempted = items.filter((i) => i.isCorrect !== null);
  const correct = attempted.filter((i) => i.isCorrect).length;
  const percent = attempted.length ? Math.round((correct / attempted.length) * 100) : 0;
  const unresolved = [
    ...new Set(items.filter((i) => i.criticalKey && i.isCorrect === false).map((i) => i.criticalKey as string)),
  ];
  const complete = attempted.length >= Math.min(minItems, items.length) && attempted.length === items.length;
  return { attempted: attempted.length, total: items.length, correct, percent, unresolved, complete, passed: complete && percent >= passPercent && unresolved.length === 0 };
}
