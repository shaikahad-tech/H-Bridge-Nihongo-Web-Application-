import { requestCache } from "@/lib/request-cache";
import { shuffled } from "@/lib/reading/scoring";
import type { JlptLevel } from "@/lib/types";
import { listListeningAttempts } from "@/lib/firebase/listening-attempts";
import { firestoreListeningKey, getFirestoreListening, listFirestoreListening } from "@/lib/firebase/listening-catalog";

/** The official JLPT 聴解 question formats, in ladder order. */
export type ListeningType =
  | "課題理解"
  | "ポイント理解"
  | "概要理解"
  | "発話表現"
  | "即時応答"
  | "統合理解";

export const LISTENING_COURSE_SLUG = "listening-room";

export interface ListeningLine {
  speaker: string;
  furigana: string;
  english: string;
}

/** A stored question (the lesson's quiz block) — server-only: it holds the key. */
export interface ListeningQuestion {
  prompt: string;
  /** Japanese question as ruby HTML, and its English gloss (scripts/listening_ja.py). */
  promptFurigana?: string | null;
  promptEn?: string | null;
  choices: string[];
  /** Optional per-choice furigana ruby, when choices are Japanese utterances. */
  choiceFurigana: string[] | null;
  /** Optional per-choice English gloss, shown after answering. */
  choiceGloss: string[] | null;
  answerIndex: number;
  explain: string | null;
}

export interface ListeningSummary {
  slug: string;
  title: string;
  titleJa: string;
  summary: string | null;
  jlpt: JlptLevel | null;
  listeningType: ListeningType;
  minutes: number;
  lines: number;
}

/**
 * A question as the browser gets it: Japanese question and options in a
 * per-learner shuffled order, no answer key (graded by
 * src/lib/actions/listening.ts). `key` is the option's stored index.
 */
export interface ListeningQuestionView {
  prompt: string;
  promptFurigana: string | null;
  promptEn: string | null;
  options: { key: number; text: string; furigana: string | null; gloss: string | null }[];
}

export interface ListeningDetail extends ListeningSummary {
  /** Optional scene-setter spoken before the script (発話表現 etc.). */
  situation: ListeningLine | null;
  script: ListeningLine[];
  questions: ListeningQuestionView[];
  /** The learner's latest saved attempt. */
  last: { correct: number; total: number; at: string } | null;
  prev: { slug: string; title: string } | null;
  next: { slug: string; title: string } | null;
}

export const listListening = (level?: JlptLevel): Promise<ListeningSummary[]> => listFirestoreListening(level);

export async function listeningProgress(slugs: string[]) {
  const latest = new Map<string, { correct: number; total: number; at: string }>();
  if (!slugs.length) return latest;
  const allowed = new Set(slugs);
  const batches = [];
  const keys = [...allowed];
  for (let i = 0; i < keys.length; i += 30) batches.push(listListeningAttempts(keys.slice(i, i + 30)));
  for (const attempt of (await Promise.all(batches)).flat()) {
    if (!allowed.has(attempt.slug)) continue;
    const prior = latest.get(attempt.slug);
    if (!prior || attempt.createdAt > prior.at) latest.set(attempt.slug, {
      correct: attempt.grade.correct, total: attempt.grade.total, at: attempt.createdAt,
    });
  }
  return latest;
}

export const getPublishedListening = requestCache(async (slug: string, userId: string | null = null): Promise<ListeningDetail | null> => {
  const published = await getFirestoreListening(slug, userId);
  if (!published || !userId) return published;
  const latest = (await listListeningAttempts(slug)).sort((a, b) => b.createdAt.localeCompare(a.createdAt))[0];
  return latest ? { ...published, last: { correct: latest.grade.correct, total: latest.grade.total, at: latest.createdAt } } : published;
});

export const listeningKey = firestoreListeningKey;
export const getListening = getPublishedListening;

/** Options in a fixed order per learner and question. */
export function questionView(q: ListeningQuestion, seed: string): ListeningQuestionView {
  const options = q.choices.map((text, key) => ({ key, text, furigana: q.choiceFurigana?.[key] ?? null, gloss: q.choiceGloss?.[key] ?? null }));
  return { prompt: q.prompt, promptFurigana: q.promptFurigana ?? null, promptEn: q.promptEn ?? null, options: shuffled(options, seed) };
}
