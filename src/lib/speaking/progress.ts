/**
 * Speaking progress (pure; unit-tested): per-kind progress, weak areas and
 * Can-do coverage from a learner's attempts.
 *
 *   practised    the item has at least one attempt
 *   comfortable  its latest attempt had all four self-checks and, for an
 *                exam-shaped item, the right option — and the item counts
 *                (signed off, or the preview flag is on)
 *   weak kind    at least WEAK_MIN_ATTEMPTS rated attempts in a kind, and
 *                fewer than WEAK_BELOW of them comfortable (at most WEAK_MAX)
 */
import type { JlptLevel } from "@/lib/types";
import { CAN_DO, SPEAKING_KINDS, WEAK_BELOW, WEAK_MAX, WEAK_MIN_ATTEMPTS, type SpeakingKind } from "./standards";
import type { CanDoStatus, KindProgress, WeakArea } from "./types";

export interface ProgressItem {
  id: string;
  slug: string;
  level: JlptLevel;
  kind: SpeakingKind;
  title: string;
  canDo: number[];
  /** Counts towards comfortable / Can-do (signed off, or preview). */
  counts: boolean;
}

export interface ProgressAttempt {
  itemId: string;
  finishedAt: Date;
  allChecks: boolean;
  isCorrect: boolean | null;
}

/** An attempt is comfortable when every check passed and no exam option was missed. */
export const isComfortable = (a: Pick<ProgressAttempt, "allChecks" | "isCorrect">) => a.allChecks && a.isCorrect !== false;

/** The latest attempt per item. */
export function latestByItem(attempts: ProgressAttempt[]): Map<string, ProgressAttempt> {
  const out = new Map<string, ProgressAttempt>();
  for (const a of attempts) {
    const cur = out.get(a.itemId);
    if (!cur || a.finishedAt > cur.finishedAt) out.set(a.itemId, a);
  }
  return out;
}

export function kindProgress(items: ProgressItem[], attempts: ProgressAttempt[], kinds: readonly SpeakingKind[] = SPEAKING_KINDS): KindProgress[] {
  const latest = latestByItem(attempts);
  return kinds
    .map((kind) => {
      const set = items.filter((i) => i.kind === kind);
      return {
        kind,
        items: set.length,
        practised: set.filter((i) => latest.has(i.id)).length,
        comfortable: set.filter((i) => i.counts && latest.has(i.id) && isComfortable(latest.get(i.id)!)).length,
      };
    })
    .filter((k) => k.items > 0);
}

export function weakAreas(items: ProgressItem[], attempts: ProgressAttempt[]): WeakArea[] {
  const kindOf = new Map(items.map((i) => [i.id, i.kind]));
  const by = new Map<SpeakingKind, { rated: number; good: number }>();
  for (const a of attempts) {
    const kind = kindOf.get(a.itemId);
    if (!kind) continue;
    const s = by.get(kind) ?? { rated: 0, good: 0 };
    s.rated++;
    if (isComfortable(a)) s.good++;
    by.set(kind, s);
  }
  return [...by]
    .filter(([, s]) => s.rated >= WEAK_MIN_ATTEMPTS && s.good / s.rated < WEAK_BELOW)
    .map(([kind, s]) => ({ kind, rated: s.rated, share: s.good / s.rated }))
    .sort((a, b) => a.share - b.share || b.rated - a.rated)
    .slice(0, WEAK_MAX);
}

export function canDoCoverage(items: ProgressItem[], attempts: ProgressAttempt[]): CanDoStatus[] {
  const latest = latestByItem(attempts);
  return CAN_DO.map((c) => {
    const set = items.filter((i) => i.kind === "role-play" && i.canDo.includes(c.id));
    let status: CanDoStatus["status"] = set.length ? "not-started" : "none";
    if (set.some((i) => latest.has(i.id))) status = "practised";
    if (set.some((i) => i.counts && latest.has(i.id) && isComfortable(latest.get(i.id)!))) status = "comfortable";
    return { id: c.id, level: c.level, summary: c.summary, items: set.map((i) => ({ slug: i.slug, level: i.level, title: i.title })), status };
  });
}
