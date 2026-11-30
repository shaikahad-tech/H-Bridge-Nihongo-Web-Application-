/**
 * Reading reads for the learner UI (server-only).
 *
 * Progress is derived from the learner's own finished attempts — never from
 * page visits. Every query takes the learner's id and only reads that
 * learner's rows. Answer keys, feedback and proofs leave the server only in a
 * graded result, never with the questions.
 */
import { firestoreReaderPassage, firestoreReadingDashboard } from "@/lib/firebase/reading-catalog";
import { getFirestoreReadingAttempt, listFirestoreReadingAttempts } from "@/lib/firebase/reading-attempts";
import { getFirestoreMockResult, getFirestoreMockRun, listFirestoreMocks } from "@/lib/firebase/reading-mocks";
import { getFirestore } from "firebase-admin/firestore";
import { getFirebaseAdminApp } from "@/lib/firebase/admin";
import { readUserSettings } from "@/lib/firebase/user-settings";
import { JLPT_LEVELS, type JlptLevel } from "@/lib/types";
import { formatProgress, nextAction, weakFormats, weakTypes, median, type AnswerFact, type AttemptFact } from "./progress";
import {
  READING_FORMATS,
  type QuestionType,
  type ReadingFormat,
} from "./standards";
import type {
  AttemptResult,
  LibraryStatus,
  MockResult,
  MockRun,
  ReaderPassage,
  ReadingDashboardData,
} from "./types";

const LEVEL_SET = new Set<string>(JLPT_LEVELS);
export function parseLevel(raw: string | null | undefined): JlptLevel | null {
  const v = raw?.trim().toUpperCase() ?? "";
  return LEVEL_SET.has(v) ? (v as JlptLevel) : null;
}

/** The level to show: the URL's, else the learner's current level, else N5. */
export async function readingLevel(userId: string | null, raw?: string | null): Promise<JlptLevel> {
  const fromUrl = parseLevel(raw);
  if (fromUrl) return fromUrl;
  return (await readUserSettings().catch(() => null))?.currentLevel ?? "N5";
}

// ── The reader ──────────────────────────────────────────────────────────────

export async function getReaderPassage(slug: string, userId: string | null): Promise<ReaderPassage | null> {
    const item = await firestoreReaderPassage(slug);
    if (!item) return null;
    if (!userId) return item;
    const words = [...new Set([...item.glossary, ...item.lookups].flatMap(word =>
      word.vocabularyId === null ? [] : [`vocabulary:${word.vocabularyId}`]))];
    const cards = getFirestore(getFirebaseAdminApp()).collection("users").doc(userId).collection("reviewItems");
    const queries = [];
    for (let i = 0; i < words.length; i += 30) {
      queries.push(cards.where("itemRef", "in", words.slice(i, i + 30)).select("itemRef", "suspended").get());
    }
    const [mine, review, settings] = await Promise.all([
      listFirestoreReadingAttempts(userId, "slug", slug),
      Promise.all(queries),
      readUserSettings().catch(() => null),
    ]);
    const best = mine.reduce<ReaderPassage["history"]["best"]>((acc, attempt) =>
      !acc || attempt.result.correct / Math.max(1, attempt.result.total) > acc.correct / Math.max(1, acc.total)
        ? { correct: attempt.result.correct, total: attempt.result.total } : acc, null);
    const inReview = review.flatMap(page => page.docs).flatMap((doc) => {
      const data = doc.data();
      const id = typeof data.itemRef === "string" ? /^vocabulary:(\d+)$/.exec(data.itemRef)?.[1] : null;
      return data.suspended === false && id ? [Number(id)] : [];
    });
    return { ...item, history: { attempts: mine.length, best, lastAttemptId: mine[0]?.id ?? null },
      inReview, furiganaDefault: settings?.furiganaByDefault ?? item.furiganaDefault };

}

export async function getAttemptResult(attemptId: string, userId: string): Promise<AttemptResult | null> {
  return getFirestoreReadingAttempt(userId, attemptId);

}

// ── Dashboard ───────────────────────────────────────────────────────────────

export interface LibraryFilters {
  collection?: "practice" | "mock" | null;
  format?: ReadingFormat | null;
  type?: QuestionType | null;
  status?: LibraryStatus | null;
}

export async function getReadingDashboard(userId: string | null, level: JlptLevel, filters: LibraryFilters = {}): Promise<ReadingDashboardData> {
    const [dashboard, allAttempts, allMocks] = await Promise.all([
      firestoreReadingDashboard(level),
      userId ? listFirestoreReadingAttempts(userId, "level", level) : [],
      userId ? listFirestoreMocks(userId, level) : [],
    ]);
    const attempts = allAttempts.filter((attempt) => attempt.level === level);
    const mine = allMocks.filter((mock) => mock.level === level)
      .sort((a, b) => b.startedAt.getTime() - a.startedAt.getTime());
    const latest = new Map<string, (typeof attempts)[number]>();
    for (const attempt of attempts) if (!latest.has(attempt.slug)) latest.set(attempt.slug, attempt);
    const library = dashboard.library.map((card) => {
      const last = latest.get(card.slug)?.result;
      return { ...card, status: !last ? "unread" as const : last.correct < last.total ? "missed" as const : "done" as const,
        last: last ? { correct: last.correct, total: last.total } : null };
    });
    const available = Object.fromEntries(READING_FORMATS.map((format) => [format, library.filter((card) => card.format === format).length])) as Record<ReadingFormat, number>;
    const facts: AttemptFact[] = attempts.map((attempt) => ({ id: attempt.id, passageId: attempt.slug,
      format: attempt.format as ReadingFormat, finishedAt: new Date(attempt.result.finishedAt),
      seconds: attempt.result.seconds, chars: attempt.result.chars, correct: attempt.result.correct, total: attempt.result.total }));
    const answerFacts: AnswerFact[] = attempts.flatMap((attempt) => attempt.result.questions.map((question) => ({
      attemptId: attempt.id, passageId: attempt.slug, questionId: question.id,
      format: attempt.format as ReadingFormat, type: question.type, correct: question.correct,
      at: new Date(attempt.result.finishedAt),
    })));
    const progress = formatProgress(available, facts);
    const weak = weakFormats(progress);
    const mocks = dashboard.mocks.map((summary) => {
      const runs = mine.filter((mock) => mock.set === summary.set);
      const scored = runs.filter((mock) => mock.result && !mock.preview);
      const best = scored.reduce<(typeof summary)["best"]>((acc, mock) => {
        const result = mock.result!;
        return !acc || result.correct / Math.max(1, result.total) > acc.correct / Math.max(1, acc.total)
          ? { correct: result.correct, total: result.total, mockId: mock.id } : acc;
      }, null);
      return { ...summary, inProgressId: runs.find((mock) => mock.status === "IN_PROGRESS")?.id ?? null,
        best, taken: runs.filter((mock) => mock.status === "FINISHED").length,
        read: library.filter((card) => card.mockSet === summary.set && latest.has(card.slug)).length };
    });
    const open = mine.find((mock) => mock.status === "IN_PROGRESS");
    const next = nextAction({ ladder: library.map((card) => ({ id: card.slug, slug: card.slug, format: card.format, mockSet: card.mockSet })),
      attempted: new Set(attempts.map((attempt) => attempt.slug)), openMock: open ? { id: open.id, set: open.set } : null, weak,
      mocksAvailable: mocks.filter((mock) => mock.availability === "scored" || mock.availability === "preview").map((mock) => mock.set),
      mocksTaken: new Set(mine.filter((mock) => mock.status === "FINISHED").map((mock) => mock.set)),
      missed: library.filter((card) => card.status === "missed").map((card) => card.slug) });
    return { ...dashboard, progress, weak, weakTypes: weakTypes(answerFacts), mocks, next,
      nextTitle: next.kind === "read" || next.kind === "review" ? library.find((card) => card.slug === next.slug)?.titleJa ?? null : null,
      myCpm: median(attempts.map((attempt) => attempt.result.cpm).filter((cpm) => cpm > 0)),
      totals: { ...dashboard.totals, read: latest.size },
      library: library.filter((c) =>
      (!filters.format || c.format === filters.format) && (!filters.type || c.types.includes(filters.type)) &&
      (!filters.status || c.status === filters.status) &&
      (!filters.collection || (filters.collection === "practice" ? c.mockSet === null : c.mockSet !== null)),
    ) };

}

// ── Mock sections ───────────────────────────────────────────────────────────

export async function getMockRun(mockId: string, userId: string): Promise<MockRun | null> {
  const run = await getFirestoreMockRun(userId, mockId);
  return run ? { ...run, passages: run.passages.map((entry) => ({ ...entry, passage: examView(entry.passage) })) } : null;
}

/**
 * Exam conditions for a mock section: no translations, no English glossary,
 * no word lookup — only the Japanese （注） notes the test itself would print.
 * Stripped on the server, so none of it reaches the browser.
 */
export function examView(p: ReaderPassage): ReaderPassage {
  return {
    ...p,
    segments: p.segments.map((s) => ({
      ...s,
      translation: null,
      tokens: [],
      table: s.table
        ? {
            ...s.table,
            caption: s.table.caption ? { ...s.table.caption, translation: null } : null,
            columns: s.table.columns.map((c) => ({ ...c, translation: null })),
            rows: s.table.rows.map((r) => r.map((c) => ({ ...c, translation: null }))),
          }
        : null,
    })),
    glossary: p.glossary.filter((g) => g.noteJa).map((g) => ({ ...g, meaning: "", vocabularyId: null })),
    lookups: [],
    grammar: [],
    inReview: [],
  };
}

export async function getMockResult(mockId: string, userId: string): Promise<MockResult | null> {
  return getFirestoreMockResult(userId, mockId);
}
