import type { JlptLevel } from "@/lib/types";
import { getFirestoreVocabularyCounts, getFirestoreVocabularyDetail, listFirestoreVocabulary } from "./vocabulary-catalog";
import { listVocabularyReviewItems } from "./review-store";

export async function firestoreVocabularyStudy(uid: string, level: JlptLevel, take = 10) {
  const [counts, cards, catalogue] = await Promise.all([
    getFirestoreVocabularyCounts(), listVocabularyReviewItems(uid, level),
    listFirestoreVocabulary({ level, take: 10000 }),
  ]);
  const now = new Date();
  const active = cards.filter((card) => !card.suspended &&
    (card.dueAt <= now || ((card.status === "NEW" || card.status === "LEARNING") && card.mastery < 0.8)))
    .sort((a, b) => a.dueAt.getTime() - b.dueAt.getTime() || a.mastery - b.mastery);
  const safeTake = Math.max(1, Math.min(20, take));
  const activeCount = Math.max(1, safeTake - Math.max(1, Math.ceil(safeTake * 0.3)));
  const selected = active.slice(0, activeCount);
  const started = new Set(cards.map((card) => card.itemRef));
  const unseen = catalogue.items.filter((item) => !started.has(`vocabulary:${item.id}`))
    .slice(0, safeTake - selected.length);
  const ids = [
    ...selected.map((card) => Number(card.itemRef.slice("vocabulary:".length))),
    ...unseen.map((item) => item.id),
  ];
  const details = await Promise.all(ids.map((id) => getFirestoreVocabularyDetail(id)));
  const cardByRef = new Map(cards.map((card) => [card.itemRef, card]));
  const items = details.filter((item) => item !== null).map((item) => {
    const card = cardByRef.get(`vocabulary:${item.id}`);
    return {
      id: item.id, word: item.word, reading: item.reading, meanings: item.meanings,
      jlpt: item.jlpt, audioUrl: item.audioUrl, usageNotes: item.usageNotes,
      examples: item.sentences,
      review: card ? { status: card.status, mastery: card.mastery,
        dueAt: card.dueAt.toISOString() } : null,
    };
  });
  return {
    progress: { total: counts[level], started: cards.length,
      learning: cards.filter((card) => card.status === "NEW" || card.status === "LEARNING").length,
      mastered: cards.filter((card) => card.mastery >= 0.8).length,
      due: cards.filter((card) => !card.suspended && card.dueAt <= now).length },
    items,
  };
}
