import type { SrsStatus } from "./engine";

/**
 * Pure session/queue construction. The data layer fetches the user's due and
 * new cards; this decides *which* ones to show and *in what order* — kept pure
 * so it is trivially testable and free of DB concerns.
 */

export interface QueueCard {
  id: string;
  itemRef: string;
  skillArea: string;
  status: SrsStatus;
  dueAt: Date;
  mastery: number;
}

export interface SessionConfig {
  maxNew: number;
  maxReviews: number;
  /** Spread new cards evenly through the session rather than front-loading. */
  interleaveNew: boolean;
}

export const DEFAULT_SESSION: SessionConfig = {
  maxNew: 15,
  maxReviews: 80,
  interleaveNew: true,
};

/**
 * Build an ordered review queue:
 *  1. Reviews first, most-overdue first (protect retention), capped.
 *  2. New cards capped, then interleaved evenly so the session stays balanced
 *     across difficulty rather than dumping all new material up front.
 */
export function buildReviewQueue(
  due: QueueCard[],
  fresh: QueueCard[],
  config: SessionConfig = DEFAULT_SESSION,
  now: Date = new Date(),
): QueueCard[] {
  const reviews = [...due]
    .filter((c) => c.status !== "SUSPENDED" && c.dueAt.getTime() <= now.getTime())
    .sort((a, b) => a.dueAt.getTime() - b.dueAt.getTime())
    .slice(0, config.maxReviews);

  const news = fresh.slice(0, config.maxNew);

  if (!config.interleaveNew || news.length === 0) return [...reviews, ...news];
  if (reviews.length === 0) return news;

  // Evenly weave new cards into the review stream.
  const out: QueueCard[] = [];
  const gap = Math.max(1, Math.floor(reviews.length / news.length));
  let n = 0;
  for (let i = 0; i < reviews.length; i++) {
    out.push(reviews[i]!);
    if (n < news.length && (i + 1) % gap === 0) out.push(news[n++]!);
  }
  while (n < news.length) out.push(news[n++]!);
  return out;
}

/** Quick at-a-glance counts for the Home review widget. */
export function queueSummary(due: QueueCard[], now: Date = new Date()) {
  let overdue = 0;
  let learning = 0;
  for (const c of due) {
    if (c.dueAt.getTime() <= now.getTime()) overdue++;
    if (c.status === "LEARNING") learning++;
  }
  return { total: due.length, overdue, learning };
}
