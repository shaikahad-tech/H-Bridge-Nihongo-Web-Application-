/** Learner speaking views backed by the public catalogue and private Firestore attempts. */
import { firestoreSpeakingDashboard, firestoreSpeakingItem } from "@/lib/firebase/speaking-catalog";
import { listFirestoreSpeakingAttempts } from "@/lib/firebase/speaking-attempts";
import { getReviewCard } from "@/lib/firebase/review-store";
import { readUserSettings } from "@/lib/firebase/user-settings";
import { shuffled } from "@/lib/reading/scoring";
import { JLPT_LEVELS, type JlptLevel } from "@/lib/types";
import { canDoCoverage, isComfortable, kindProgress, latestByItem, weakAreas, type ProgressAttempt, type ProgressItem } from "./progress";
import { LEVEL_KINDS, SPEAKING_KINDS, type SpeakingKind } from "./standards";
import type { SpeakingDashboardData, SpeakingItemView } from "./types";

const LEVEL_SET = new Set<string>(JLPT_LEVELS);
export function parseLevel(raw: string | null | undefined): JlptLevel | null {
  const value = raw?.trim().toUpperCase() ?? "";
  return LEVEL_SET.has(value) ? value as JlptLevel : null;
}
export function parseKind(raw: string | null | undefined): SpeakingKind | null {
  const value = raw?.trim() ?? "";
  return (SPEAKING_KINDS as readonly string[]).includes(value) ? value as SpeakingKind : null;
}
export async function speakingLevel(_userId: string | null, raw?: string | null): Promise<JlptLevel> {
  return parseLevel(raw) ?? (await readUserSettings().catch(() => null))?.currentLevel ?? "N5";
}

export async function getSpeakingItem(slug: string, uid: string | null): Promise<SpeakingItemView | null> {
  const item = await firestoreSpeakingItem(slug);
  if (!item) return null;
  if (!uid) return item;
  const [attempts, review] = await Promise.all([
    listFirestoreSpeakingAttempts(uid, slug), getReviewCard(uid, `speaking:${slug}`),
  ]);
  const mine = attempts.filter((attempt) => attempt.slug === slug);
  const last = mine[0];
  return { ...item, choices: shuffled(item.choices, `${uid}:${slug}`),
    inReview: !!review && !review.suspended,
    history: { attempts: mine.length, lastAt: last?.finishedAt ?? null,
      lastComfortable: last ? isComfortable(last) : null } };
}

export async function getSpeakingDashboard(uid: string | null, level: JlptLevel, kind: SpeakingKind | null = null): Promise<SpeakingDashboardData> {
  const [dashboards, attempts] = await Promise.all([
    Promise.all(JLPT_LEVELS.map((item) => firestoreSpeakingDashboard(item))),
    uid ? listFirestoreSpeakingAttempts(uid) : Promise.resolve([]),
  ]);
  const dashboard = dashboards.find((item) => item.level === level)!;
  const evidence: ProgressAttempt[] = attempts.map((attempt) => ({ itemId: attempt.slug,
    finishedAt: new Date(attempt.finishedAt), allChecks: attempt.allChecks, isCorrect: attempt.isCorrect }));
  const latest = latestByItem(evidence);
  const counts = new Map<string, number>();
  for (const attempt of attempts) counts.set(attempt.slug, (counts.get(attempt.slug) ?? 0) + 1);
  const allItems: ProgressItem[] = dashboards.flatMap((group) => group.library.map((item) => ({
    id: item.slug, slug: item.slug, level: group.level, kind: item.kind, title: item.title,
    canDo: item.canDo, counts: !item.draft || group.preview,
  })));
  const atLevel = allItems.filter((item) => item.level === level);
  const library = dashboard.library.filter((item) => !kind || item.kind === kind)
    .map((item) => ({ ...item, attempts: counts.get(item.slug) ?? 0,
      comfortable: !!latest.get(item.slug) && isComfortable(latest.get(item.slug)!) }));
  const last = attempts.find((attempt) => attempt.level === level && (!kind || attempt.kind === kind));
  const after = last ? library.findIndex((item) => item.slug === last.slug) + 1 : 0;
  const next = [...library.slice(after), ...library.slice(0, after)].find((item) => item.attempts === 0)
    ?? library.find((item) => !item.comfortable);
  const weekAgo = Date.now() - 7 * 24 * 3600 * 1000;
  const thisWeek = attempts.filter((attempt) => new Date(attempt.finishedAt).getTime() >= weekAgo);
  return { ...dashboard, kind, library,
    progress: kindProgress(atLevel, evidence, LEVEL_KINDS[level]),
    weak: weakAreas(atLevel, evidence), canDo: canDoCoverage(allItems, evidence),
    resume: next ? { slug: next.slug, title: next.title, kind: next.kind } : null,
    minutesThisWeek: Math.round(thisWeek.reduce((sum, attempt) => sum + attempt.seconds, 0) / 60),
    attemptsThisWeek: thisWeek.length };
}
