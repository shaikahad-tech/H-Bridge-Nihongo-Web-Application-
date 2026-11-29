/**
 * H-Bridge SRS engine
 * ------------------
 * A pure, deterministic spaced-repetition scheduler. SM-2 derived, with two
 * additions that matter for a real learning product:
 *   • short learning steps (minutes) before a card "graduates" to day-scale
 *     intervals, so brand-new items are seen again quickly;
 *   • a smooth 0..1 `mastery` signal (maturity-weighted) that the learner model
 *     and Home screen use to surface weak areas — not just a binary "known".
 *
 * The function is side-effect free: pass in a card + grade, get a new card back.
 * Persistence, queue selection, and session bookkeeping live elsewhere.
 */

export type SrsStatus = "NEW" | "LEARNING" | "REVIEW" | "SUSPENDED";

/** Anki-style rating: 0 again · 1 hard · 2 good · 3 easy */
export type Grade = 0 | 1 | 2 | 3;

export interface SrsCard {
  status: SrsStatus;
  ease: number;
  intervalDays: number;
  reps: number;
  lapses: number;
  mastery: number; // 0..1
  stability: number; // days; retrievability proxy
  difficulty: number; // 0..1
  dueAt: Date;
  lastReviewedAt: Date | null;
}

export interface ReviewResult {
  card: SrsCard;
  log: {
    grade: Grade;
    prevInterval: number;
    nextInterval: number;
    prevEase: number;
    nextEase: number;
  };
}

export const SRS = {
  LEARNING_STEPS_MIN: [1, 10] as const,
  GRADUATING_INTERVAL_DAYS: 1,
  EASY_INTERVAL_DAYS: 4,
  MIN_EASE: 1.3,
  MAX_EASE: 3.0,
  DEFAULT_EASE: 2.5,
  EASY_BONUS: 1.3,
  HARD_MULTIPLIER: 1.2,
  MAX_INTERVAL_DAYS: 365,
} as const;

const DAY_MS = 86_400_000;
const MIN_AS_DAYS = 1 / 1440;

const clamp = (n: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, n));

/** A fresh, never-reviewed card, due immediately. */
export function createCard(now: Date = new Date()): SrsCard {
  return {
    status: "NEW",
    ease: SRS.DEFAULT_EASE,
    intervalDays: 0,
    reps: 0,
    lapses: 0,
    mastery: 0,
    stability: 0,
    difficulty: 0.3,
    dueAt: now,
    lastReviewedAt: null,
  };
}

export function isDue(card: SrsCard, now: Date = new Date()): boolean {
  return card.status !== "SUSPENDED" && card.dueAt.getTime() <= now.getTime();
}

/**
 * Predicted probability of recall right now (0..1), via the classic
 * exponential forgetting curve R = exp(-Δt / stability).
 */
export function predictRetention(card: SrsCard, now: Date = new Date()): number {
  if (card.stability <= 0 || !card.lastReviewedAt) return card.status === "NEW" ? 0 : 0.5;
  const elapsedDays = (now.getTime() - card.lastReviewedAt.getTime()) / DAY_MS;
  return clamp(Math.exp(-elapsedDays / card.stability), 0, 1);
}

function nextMastery(prev: number, grade: Grade, intervalDays: number): number {
  if (grade === 0) return clamp(prev - 0.25, 0, 1);
  const quality = grade / 3; // 0.33 | 0.67 | 1
  const maturity = clamp(intervalDays / 21, 0, 1); // ~3 weeks ≈ mature
  const target = 0.35 + 0.65 * maturity * (0.5 + 0.5 * quality);
  return clamp(prev + 0.4 * (target - prev), 0, 1);
}

/**
 * Schedule the next review. `rng` is injectable for deterministic tests; it
 * adds ±5% fuzz to multi-day intervals so cards don't clump on the same day.
 */
export function review(
  card: SrsCard,
  grade: Grade,
  opts: { now?: Date; rng?: () => number } = {},
): ReviewResult {
  const now = opts.now ?? new Date();
  const rng = opts.rng ?? Math.random;
  const prevInterval = card.intervalDays;
  const prevEase = card.ease;

  let { ease, reps, lapses } = card;
  let status: SrsStatus = card.status;
  let intervalDays: number;

  const fuzz = (days: number) => (days >= 1 ? days * (0.95 + rng() * 0.1) : days);

  if (grade === 0) {
    // Lapse: back to the first learning step, ease penalty.
    if (status === "REVIEW") lapses += 1;
    ease = clamp(ease - 0.2, SRS.MIN_EASE, SRS.MAX_EASE);
    status = "LEARNING";
    reps = 0;
    intervalDays = SRS.LEARNING_STEPS_MIN[0] * MIN_AS_DAYS;
  } else if (status === "NEW" || status === "LEARNING") {
    const stepsDone = status === "LEARNING" ? reps : 0;
    if (grade === 3) {
      // Easy graduates immediately with a bonus interval.
      status = "REVIEW";
      reps = stepsDone + 1;
      ease = clamp(ease + 0.15, SRS.MIN_EASE, SRS.MAX_EASE);
      intervalDays = SRS.EASY_INTERVAL_DAYS;
    } else if (grade === 2) {
      const advanced = stepsDone + 1;
      if (advanced >= SRS.LEARNING_STEPS_MIN.length) {
        status = "REVIEW";
        reps = advanced;
        intervalDays = SRS.GRADUATING_INTERVAL_DAYS;
      } else {
        status = "LEARNING";
        reps = advanced;
        intervalDays = SRS.LEARNING_STEPS_MIN[advanced]! * MIN_AS_DAYS;
      }
    } else {
      // Hard: repeat the current learning step.
      status = "LEARNING";
      reps = stepsDone;
      const idx = Math.min(stepsDone, SRS.LEARNING_STEPS_MIN.length - 1);
      intervalDays = SRS.LEARNING_STEPS_MIN[idx]! * MIN_AS_DAYS;
    }
  } else {
    // Mature REVIEW card.
    reps += 1;
    let multiplier: number;
    if (grade === 1) {
      multiplier = SRS.HARD_MULTIPLIER;
      ease = clamp(ease - 0.15, SRS.MIN_EASE, SRS.MAX_EASE);
    } else if (grade === 2) {
      multiplier = ease;
    } else {
      multiplier = ease * SRS.EASY_BONUS;
      ease = clamp(ease + 0.15, SRS.MIN_EASE, SRS.MAX_EASE);
    }
    intervalDays = fuzz(Math.max(prevInterval, SRS.GRADUATING_INTERVAL_DAYS) * multiplier);
  }

  intervalDays = Math.min(intervalDays, SRS.MAX_INTERVAL_DAYS);

  const dueAt = new Date(now.getTime() + intervalDays * DAY_MS);
  const mastery = nextMastery(card.mastery, grade, intervalDays);
  // Stability tracks the day-scale interval; difficulty drifts with grades.
  const stability =
    status === "REVIEW" ? Math.max(intervalDays, card.stability * 0.5) : card.stability;
  const difficulty = clamp(card.difficulty + (grade === 0 ? 0.1 : -0.03), 0, 1);

  return {
    card: {
      status,
      ease,
      intervalDays,
      reps,
      lapses,
      mastery,
      stability,
      difficulty,
      dueAt,
      lastReviewedAt: now,
    },
    log: {
      grade,
      prevInterval,
      nextInterval: intervalDays,
      prevEase,
      nextEase: ease,
    },
  };
}
