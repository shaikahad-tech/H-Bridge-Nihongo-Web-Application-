import type { JlptLevel } from "@/lib/types";
import type { ReviewCard } from "@/lib/review/cards";
import { listDueReviewCards, listVocabularyReviewItems } from "@/lib/firebase/review-store";
import { getFirestoreVocabularyCounts, getFirestoreVocabularyDetail, listFirestoreVocabulary, type FirestoreVocabularyDetail } from "@/lib/firebase/vocabulary-catalog";
import { firestoreVocabularyStudy } from "@/lib/firebase/vocabulary-study";

export interface ListKanjiParams {
  level?: JlptLevel; grade?: number; study?: boolean; search?: string;
  take?: number; skip?: number; userId?: string | null;
}
export interface KanjiCounts extends Record<JlptLevel, number> {
  total: number; study: number; jlptTotal: number;
  grades: Record<number, number>; kyoiku: number; secondary: number;
}
export type { ReviewCard } from "@/lib/review/cards";
export type VocabDetail = FirestoreVocabularyDetail;
export interface VocabularyProgress { total: number; started: number; learning: number; mastered: number; due: number }
export interface VocabularyStudyItem {
  id: number; word: string; reading: string; meanings: string[];
  jlpt: JlptLevel | null; audioUrl: string | null; usageNotes: string | null;
  examples: { japanese: string; furigana: string | null; english: string; audioUrl: string | null }[];
  review: { status: string; mastery: number; dueAt: string } | null;
}

export const getDueReviewCards = (uid: string, limit = 40, only?: ReviewCard["itemType"]) => listDueReviewCards(uid, limit, only);
export const listVocab = listFirestoreVocabulary;
export const getVocabDetail = getFirestoreVocabularyDetail;
export const vocabCountsByLevel = getFirestoreVocabularyCounts;
export const activeSlots = (take: number) => Math.max(1, take - Math.max(1, Math.ceil(take * 0.3)));

export async function getVocabularyProgress(uid: string | null, level?: JlptLevel): Promise<VocabularyProgress> {
  const counts = await getFirestoreVocabularyCounts();
  const total = level ? counts[level] : counts.tagged;
  if (!uid) return { total, started: 0, learning: 0, mastered: 0, due: 0 };
  const levels: JlptLevel[] = level ? [level] : ["N5", "N4", "N3", "N2", "N1"];
  const cards = (await Promise.all(levels.map((item) => listVocabularyReviewItems(uid, item)))).flat();
  const now = new Date();
  return { total, started: cards.length,
    learning: cards.filter((card) => card.status === "NEW" || card.status === "LEARNING").length,
    mastered: cards.filter((card) => card.mastery >= 0.8).length,
    due: cards.filter((card) => !card.suspended && card.dueAt <= now).length };
}

export async function getVocabularyStudySet(uid: string | null, level: JlptLevel = "N5", take = 10): Promise<VocabularyStudyItem[]> {
  if (uid) return (await firestoreVocabularyStudy(uid, level, take)).items;
  const { items } = await listFirestoreVocabulary({ level, take: Math.max(1, Math.min(20, take)) });
  const details = await Promise.all(items.map((item) => getFirestoreVocabularyDetail(item.id)));
  return details.filter((item): item is FirestoreVocabularyDetail => item !== null).map((item) => ({
    id: item.id, word: item.word, reading: item.reading, meanings: item.meanings,
    jlpt: item.jlpt, audioUrl: item.audioUrl, usageNotes: item.usageNotes,
    examples: item.sentences, review: null,
  }));
}
