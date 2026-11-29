"use server";

import { revalidatePath } from "next/cache";
import { getCurrentFirebaseUid } from "@/lib/firebase/session";
import { getFirestoreVocabularyDetail } from "@/lib/firebase/vocabulary-catalog";
import { gradeReviewCard, saveReviewCard } from "@/lib/firebase/review-store";
import type { Grade } from "@/lib/srs/engine";

export async function addVocabularyToReview(vocabularyId: number) {
  const uid = await getCurrentFirebaseUid(true);
  if (!uid) return { ok: false as const, error: "no-user" };
  if (!Number.isSafeInteger(vocabularyId) || vocabularyId < 1) {
    return { ok: false as const, error: "invalid-vocabulary" };
  }
  const vocabulary = await getFirestoreVocabularyDetail(vocabularyId);
  if (!vocabulary) return { ok: false as const, error: "not-found" };

  const itemRef = `vocabulary:${vocabularyId}`;
  const saved = await saveReviewCard(uid, itemRef, {
    id: "", itemType: "VOCABULARY", itemRef,
    prompt: vocabulary.word, reading: vocabulary.reading,
    answer: vocabulary.meanings.join(", "), audioUrl: vocabulary.audioUrl,
    status: "NEW", dueAt: new Date().toISOString(),
  }, vocabulary.jlpt);
  revalidatePath("/vocabulary");
  revalidatePath(`/vocabulary/${vocabularyId}`);
  revalidatePath("/review");
  return { ok: true as const, alreadySaved: saved.alreadySaved };
}

export async function gradeReviewItem(reviewItemId: string, grade: Grade, attemptKey: string) {
  const uid = await getCurrentFirebaseUid(true);
  if (!uid) return { ok: false as const, error: "no-user" };
  const result = await gradeReviewCard(uid, reviewItemId, grade, attemptKey);
  return result ? { ok: true as const, ...result } : { ok: false as const, error: "not-found" };
}
