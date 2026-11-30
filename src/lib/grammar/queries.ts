import { requestCache } from "@/lib/request-cache";
/** Learner grammar reads backed by published Firestore content and private evidence. */
import { getFirestore, Timestamp } from "firebase-admin/firestore";
import type { JlptLevel, Stage } from "./contract";
import { LEVEL_ORDER } from "./contract";
import { GRAMMAR_PACKS, mergedSlugs } from "./content";
import { diagnosticResult, checkPassed, checkRemaining, nextAction, pointComplete, pointState, trackComplete, trackCounts, weakAreas,
  type PointEvidence, type PointState, type TrackStatus } from "./progress";
import { seededShuffle } from "./practice";
import { firestoreGrammarDashboard, firestoreGrammarPoint, firestoreGrammarReference } from "@/lib/firebase/grammar-catalog";
import { grammarExerciseIndex, grammarPracticeItems, listGrammarAttempts } from "@/lib/firebase/grammar-exercises";
import { countDueReviewCards } from "@/lib/firebase/review-store";
import { readUserSettings } from "@/lib/firebase/user-settings";
import { getFirebaseAdminApp } from "@/lib/firebase/admin";
import type { PointProgress, TrackView, GrammarDashboard, GrammarTrackPage, PracticeItemView, RelatedPointView,
  PointLookup, ReferenceFilters, ReferenceItem, TrackPracticePage, DiagnosticSummary } from "./view-types";
export type { PointProgress, TrackView, GrammarDashboard, GrammarTrackPage, PracticeItemView, RelatedPointView,
  PointLookup, ReferenceFilters, ReferenceItem, TrackPracticePage, DiagnosticSummary } from "./view-types";

const emptyAvailable: Record<Stage, number> = { recognition: 0, "guided-production": 0, contrast: 0 };

type EvidenceBundle = {
  evidence: Map<number, PointEvidence>;
  review: Map<number, { suspended: boolean; intervalDays: number; mastery: number; dueAt: Date }>;
  attempts: Map<number, { exerciseId: string; stage: Stage; isCorrect: boolean; contrastRelationId: number | null; context: string; createdAt: Date }[]>;
};

export async function loadEvidence(uid: string | null, grammarIds: number[]): Promise<EvidenceBundle> {
  const ids = [...new Set(grammarIds)];
  const reviews = uid ? getFirestore(getFirebaseAdminApp()).collection("users").doc(uid).collection("reviewItems").where("itemType", "==", "GRAMMAR") : null;
  const [index, attempts, cards] = await Promise.all([
    grammarExerciseIndex(),
    uid ? listGrammarAttempts(uid, ids) : Promise.resolve([]),
    reviews ? (ids.length === 1 ? getFirestore(getFirebaseAdminApp()).collection("users").doc(uid!).collection("reviewItems").where("itemRef", "in", [`grammar:${ids[0]}`, String(ids[0]), ids[0]]) : reviews).get() : Promise.resolve(null),
  ]);
  const wanted = new Set(ids);
  const available = new Map<number, Record<Stage, number>>();
  for (const item of index.meta) {
    if (!wanted.has(item.grammarId) || item.lessonKind !== "CONCEPT" || !(item.stage in emptyAvailable)) continue;
    const count = available.get(item.grammarId) ?? { ...emptyAvailable };
    count[item.stage as Stage]++;
    available.set(item.grammarId, count);
  }
  const byPoint = new Map<number, NonNullable<EvidenceBundle["attempts"] extends Map<number, infer V> ? V : never>>();
  for (const item of attempts) {
    if (!wanted.has(item.grammarId)) continue;
    const list = byPoint.get(item.grammarId) ?? [];
    list.push({ exerciseId: item.exerciseId, stage: item.stage, isCorrect: item.isCorrect,
      contrastRelationId: item.contrastRelationId, context: item.context, createdAt: new Date(item.createdAt) });
    byPoint.set(item.grammarId, list);
  }
  const review = new Map<number, { suspended: boolean; intervalDays: number; mastery: number; dueAt: Date }>();
  for (const doc of cards?.docs ?? []) {
    const raw = doc.data();
    if (raw.itemType !== "GRAMMAR") continue;
    const id = Number(String(raw.itemRef ?? "").replace(/^grammar:/, ""));
    if (!wanted.has(id)) continue;
    const due = raw.dueAt instanceof Timestamp ? raw.dueAt.toDate() : raw.dueAt instanceof Date ? raw.dueAt : new Date(raw.dueAt);
    review.set(id, { suspended: raw.suspended === true, intervalDays: raw.intervalDays ?? 0,
      mastery: raw.mastery ?? 0, dueAt: due });
  }
  const evidence = new Map<number, PointEvidence>();
  for (const id of ids) {
    const card = review.get(id);
    evidence.set(id, { attempts: (byPoint.get(id) ?? []).map(({ exerciseId, stage, isCorrect }) => ({ exerciseId, stage, isCorrect })),
      available: available.get(id) ?? { ...emptyAvailable },
      review: card ? { suspended: card.suspended, intervalDays: card.intervalDays } : null });
  }
  return { evidence, review, attempts: byPoint };
}

function progressOf(bundle: EvidenceBundle, id: number): PointProgress {
  const e = bundle.evidence.get(id) ?? { attempts: [], available: { ...emptyAvailable }, review: null };
  const card = bundle.review.get(id);
  return { state: pointState(e), complete: pointComplete(e), checkPassed: checkPassed(e),
    remaining: checkRemaining(e), available: e.available, inReview: !!card && !card.suspended,
    skipped: !!card && card.suspended, mastery: card?.mastery ?? null };
}
export async function pointProgress(uid: string | null, grammarId: number): Promise<PointProgress> {
  return progressOf(await loadEvidence(uid, [grammarId]), grammarId);
}

function toStatus(track: TrackView): TrackStatus {
  return { slug: track.slug, title: track.title, lessons: track.lessons.map((lesson) => ({
    slug: lesson.slug, title: lesson.title, estMinutes: lesson.estMinutes,
    points: lesson.points.map((point) => ({ slug: point.slug, title: point.title,
      state: point.progress.state, complete: point.progress.complete })),
  })) };
}
function overlayTracks(tracks: TrackView[], bundle: EvidenceBundle): TrackView[] {
  return tracks.map((track) => {
    const lessons = track.lessons.map((lesson) => {
      const points = lesson.points.map((point) => ({ ...point, progress: progressOf(bundle, point.id) }));
      return { ...lesson, points, complete: points.length > 0 && points.every((point) => point.progress.complete) };
    });
    const status = toStatus({ ...track, lessons });
    return { ...track, lessons, counts: trackCounts(status), complete: trackComplete(status) };
  });
}

async function diagnosticFor(uid: string | null, level: JlptLevel, track: TrackView): Promise<DiagnosticSummary | null> {
  if (!uid || !track.diagnostic) return null;
  const [items, attempts] = await Promise.all([diagnosticItems(level, track.diagnostic.slug), listGrammarAttempts(uid, "diagnostic")]);
  attempts.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  const latest = new Map<string, boolean>();
  for (const item of attempts) if (!latest.has(item.exerciseId)) latest.set(item.exerciseId, item.isCorrect);
  const result = diagnosticResult(items.map((item) => ({ exerciseId: item.exerciseId,
    isCorrect: latest.get(item.exerciseId) ?? null, criticalKey: item.criticalKey })),
    track.diagnostic.passPercent, track.diagnostic.minItems);
  return { ...result, passPercent: track.diagnostic.passPercent };
}

export async function getGrammarDashboard(uid: string | null, levelParam?: JlptLevel): Promise<GrammarDashboard> {
  const preferred = readUserSettings().then(s => s?.currentLevel ?? "N5" as const).catch(() => "N5" as const);
  const level = levelParam ?? await preferred;
  const [published, defaultLevel] = await Promise.all([firestoreGrammarDashboard(level), preferred]);
  if (!uid) return { ...published, defaultLevel };
  const ids = published.tracks.flatMap((track) => track.lessons.flatMap((lesson) => lesson.points.map((point) => point.id)));
  const diagTrack = published.tracks.find(track => track.diagnostic);
  const [bundle, dueGrammar, diagnostic] = await Promise.all([loadEvidence(uid, ids), countDueReviewCards(uid, "GRAMMAR"),
    diagTrack ? diagnosticFor(uid, level, diagTrack) : null]);
  const tracks = overlayTracks(published.tracks, bundle);
  const available = tracks.filter((track) => track.available && track.lessons.length);
  const weak = weakAreas(tracks.flatMap((track) => track.lessons.flatMap((lesson) => lesson.points))
    .filter((point) => point.visibility.learnable)
    .map((point) => ({ slug: point.slug, title: point.title,
      attempts: (bundle.attempts.get(point.id) ?? []).map((attempt) => ({ isCorrect: attempt.isCorrect, stage: attempt.stage })) })))
    .map((item) => ({ ...item, contrastLabel: null }));
  const levels = published.levels.map((item) => item.level === level ? { ...item,
    complete: tracks.flatMap((track) => track.lessons.flatMap((lesson) => lesson.points)).filter((point) => point.progress.complete).length,
    total: tracks.flatMap((track) => track.lessons.flatMap((lesson) => lesson.points)).length } : item);
  return { ...published, defaultLevel, tracks, levels, dueGrammar,
    next: nextAction(dueGrammar, available.map(toStatus)), weak, diagnostic };
}

export const getGrammarPoint = requestCache(async (uid: string | null, slug: string): Promise<PointLookup> => {
  const merged = mergedSlugs()[slug];
  if (merged) return { kind: "redirect", slug: merged };
  const lookup = await firestoreGrammarPoint(slug);
  if (lookup.kind !== "found" || !lookup.page.visibility.learnable) return lookup;
  const index = await grammarExerciseIndex();
  const ids = (index.byGrammar[String(lookup.page.id)] ?? []).filter((id) =>
    index.meta.some((item) => item.id === id && item.lessonKind === "CONCEPT"));
  const [practice, progress] = await Promise.all([
    grammarPracticeItems(ids, uid ?? "guest"), pointProgress(uid, lookup.page.id),
  ]);
  return { kind: "found", page: { ...lookup.page, practice, progress } };
});

export async function listGrammarReference(uid: string | null, filters: ReferenceFilters) {
  if (!uid) return firestoreGrammarReference(filters);
  const index = await grammarExerciseIndex();
  const ids = [...new Set(index.meta.map((item) => item.grammarId))];
  const bundle = await loadEvidence(uid, ids);
  const bySlug = new Map(index.meta.map((item) => [item.target, item.grammarId]));
  const states = new Map<string, PointState>();
  for (const [slug, id] of bySlug) states.set(slug, progressOf(bundle, id).state);
  return firestoreGrammarReference(filters, (item) => states.get(item.slug) ?? item.state);
}

export const getGrammarTrack = requestCache(async (uid: string | null, trackSlug: string): Promise<GrammarTrackPage | null> => {
  const published = await Promise.all(LEVEL_ORDER.map(firestoreGrammarDashboard));
  const level = published.find((item) => item.tracks.some((track) => track.slug === trackSlug))?.level;
  if (!level) return null;
  const dashboard = await getGrammarDashboard(uid, level);
  const i = dashboard.tracks.findIndex((track) => track.slug === trackSlug);
  const track = dashboard.tracks[i]!;
  const point = track.lessons.flatMap((lesson) => lesson.points.map((item) => ({ lesson: lesson.slug, point: item })))
    .find((item) => !item.point.progress.complete);
  return { level: dashboard.level, preview: dashboard.preview, track,
    prev: i > 0 ? { slug: dashboard.tracks[i - 1]!.slug, title: dashboard.tracks[i - 1]!.title } : null,
    next: i < dashboard.tracks.length - 1 ? { slug: dashboard.tracks[i + 1]!.slug, title: dashboard.tracks[i + 1]!.title } : null,
    resume: point ? { lesson: point.lesson, point: point.point.slug, title: point.point.title } : null,
    diagnostic: track.diagnostic ? dashboard.diagnostic : null };
});

export async function diagnosticItems(level: JlptLevel, lessonSlug: string) {
  const index = await grammarExerciseIndex();
  const pack = GRAMMAR_PACKS[level];
  return index.meta.filter((item) => item.level === level && item.lessonSlug === lessonSlug && item.lessonKind === "DIAGNOSTIC")
    .map((item) => {
      const pair = item.contrast ? [item.target, item.contrast].sort().join("|") : null;
      const critical = pair ? pack?.criticalContrasts.find((entry) => [entry.a, entry.b].sort().join("|") === pair) : null;
      return { exerciseId: item.id, target: item.target, criticalKey: critical?.key ?? null, criticalLabel: critical?.label ?? null };
    });
}

export async function practiceItems(where: { grammarId: number } | { lessonSlug: string; level: JlptLevel }, seed: string): Promise<PracticeItemView[]> {
  const index = await grammarExerciseIndex();
  const ids = "grammarId" in where ? (index.byGrammar[String(where.grammarId)] ?? []).filter((id) =>
    index.meta.some((item) => item.id === id && item.lessonKind === "CONCEPT"))
    : index.meta.filter((item) => item.lessonSlug === where.lessonSlug && item.level === where.level).map((item) => item.id);
  return grammarPracticeItems(ids, seed);
}

export const getTrackPractice = requestCache(async (uid: string | null, trackSlug: string, lessonSlug: string): Promise<TrackPracticePage | null> => {
  const page = await getGrammarTrack(uid, trackSlug);
  if (!page) return null;
  const track = page.track;
  const descriptor = track.review?.slug === lessonSlug ? { ...track.review, kind: "REVIEW" as const }
    : track.mixed?.slug === lessonSlug ? { ...track.mixed, kind: "PRACTICE" as const }
    : track.diagnostic?.slug === lessonSlug ? { ...track.diagnostic, kind: "DIAGNOSTIC" as const } : null;
  if (!descriptor) return null;
  let items: PracticeItemView[] = [];
  if (track.available) {
    if (descriptor.kind === "REVIEW") {
      const day = new Date().toISOString().slice(0, 10);
      const picks = await Promise.all((track.review?.points ?? []).map(async (slug) => {
        const point = track.lessons.flatMap((lesson) => lesson.points).find((item) => item.slug === slug);
        if (!point) return undefined;
        const own = seededShuffle(await practiceItems({ grammarId: point.id }, `${uid ?? "guest"}:${day}`), `${slug}:${day}`);
        const pick = (["contrast", "guided-production", "recognition"] as Stage[])
          .map((stage) => own.find((item) => item.stage === stage)).find(Boolean);
        return pick;
      }));
      items = picks.filter((item): item is PracticeItemView => !!item);
      items = seededShuffle(items, `${uid ?? "guest"}:${day}`);
    } else items = await practiceItems({ lessonSlug, level: page.level }, `${uid ?? "guest"}:${lessonSlug}`);
  }
  return { level: page.level, preview: page.preview,
    track: { slug: track.slug, title: track.title, available: track.available },
    lesson: { slug: descriptor.slug, title: descriptor.title, objective: descriptor.objective,
      kind: descriptor.kind, estMinutes: descriptor.estMinutes },
    context: descriptor.kind === "REVIEW" ? "track-review" : descriptor.kind === "PRACTICE" ? "mixed" : "diagnostic",
    items, diagnostic: descriptor.kind === "DIAGNOSTIC" ? page.diagnostic : null,
    passPercent: descriptor.kind === "DIAGNOSTIC" ? track.diagnostic?.passPercent ?? 80 : null };
});
