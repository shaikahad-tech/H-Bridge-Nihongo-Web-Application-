/**
 * What to do with a learner's review card for a grammar point, given what
 * already exists. Pure, so idempotency is unit-tested (spec §6 required tests).
 *
 *   add    — start (or resume) spaced review. Adding twice never resets history.
 *   skip   — deliberately not reviewing it. Recorded as a suspended card, which
 *            counts as a decision for track completion (spec §2 learning req 7)
 *            and can be turned into a review later without losing anything.
 *   remove — stop reviewing an added point. Suspends rather than deletes, so
 *            the review history (ReviewLog) survives and re-adding resumes it.
 */
export type ReviewIntent = "add" | "skip" | "remove";

export type ExistingReview = { id: string; suspended: boolean } | null;

export type ReviewPlan =
  | { op: "create"; suspended: boolean }
  | { op: "update"; id: string; suspended: boolean; resetDue: boolean }
  | { op: "noop"; id: string | null };

export function planReview(existing: ExistingReview, intent: ReviewIntent): ReviewPlan {
  switch (intent) {
    case "add":
      if (!existing) return { op: "create", suspended: false };
      if (existing.suspended) return { op: "update", id: existing.id, suspended: false, resetDue: true };
      return { op: "noop", id: existing.id };
    case "skip":
      if (!existing) return { op: "create", suspended: true };
      if (!existing.suspended) return { op: "update", id: existing.id, suspended: true, resetDue: false };
      return { op: "noop", id: existing.id };
    case "remove":
      if (existing && !existing.suspended) return { op: "update", id: existing.id, suspended: true, resetDue: false };
      return { op: "noop", id: existing?.id ?? null };
  }
}

/** The SRS reference key shared by every item type ("grammar:42"). */
export const grammarItemRef = (grammarId: number) => `grammar:${grammarId}`;
