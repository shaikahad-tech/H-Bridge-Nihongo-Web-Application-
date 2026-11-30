import { createHash } from "node:crypto";
import { getFirestore, Timestamp } from "firebase-admin/firestore";
import type { ReviewCard } from "@/lib/review/cards";
import { createCard, review, type Grade, type SrsCard } from "@/lib/srs/engine";
import { planReview, type ReviewIntent } from "@/lib/grammar/review-plan";
import type { JlptLevel } from "@/lib/types";
import { getFirebaseAdminApp } from "./admin";

function cardId(itemRef: string) {
  return createHash("sha256").update(itemRef).digest("hex");
}

function collection(uid: string) {
  return getFirestore(getFirebaseAdminApp()).collection("users").doc(uid).collection("reviewItems");
}

function date(value: unknown): Date {
  if (value instanceof Date) return value;
  if (value instanceof Timestamp) return value.toDate();
  throw new Error("Invalid review date");
}

function state(raw: FirebaseFirestore.DocumentData): SrsCard {
  return {
    status: raw.status, ease: raw.ease, intervalDays: raw.intervalDays,
    reps: raw.reps, lapses: raw.lapses, mastery: raw.mastery,
    stability: raw.stability, difficulty: raw.difficulty,
    dueAt: date(raw.dueAt), lastReviewedAt: raw.lastReviewedAt ? date(raw.lastReviewedAt) : null,
  };
}

export async function setReviewCard(uid: string, itemRef: string, card: ReviewCard, intent: ReviewIntent, level?: JlptLevel | null) {
  if (card.itemRef !== itemRef) throw new Error("Review card reference mismatch");
  const ref = collection(uid).doc(cardId(itemRef));
  return getFirestore(getFirebaseAdminApp()).runTransaction(async (tx) => {
    const current = await tx.get(ref);
    if (current.exists && current.get("itemRef") !== itemRef) throw new Error("Review card ID collision");
    const existing = current.exists ? { id: ref.id, suspended: current.get("suspended") === true } : null;
    const plan = planReview(existing, intent);
    if (plan.op === "noop") {
      if (level && current.get("level") !== level) tx.update(ref, { level, updatedAt: new Date() });
      return { alreadySaved: !!existing && !existing.suspended,
        inReview: !!existing && !existing.suspended, skipped: !!existing && existing.suspended };
    }
    if (plan.op === "update") {
      tx.update(ref, { suspended: plan.suspended, ...(level ? { level } : {}),
        ...(plan.resetDue ? { dueAt: new Date() } : {}), updatedAt: new Date() });
      return { alreadySaved: false, inReview: !plan.suspended, skipped: plan.suspended };
    }
    const initial = createCard();
    tx.create(ref, { ...initial, itemRef, itemType: card.itemType,
      ...(level ? { level } : {}),
      skillArea: card.itemType, suspended: plan.suspended, card: { ...card, id: ref.id },
      createdAt: new Date(), updatedAt: new Date() });
    return { alreadySaved: false, inReview: !plan.suspended, skipped: plan.suspended };
  });
}

export async function saveReviewCard(uid: string, itemRef: string, card: ReviewCard, level?: JlptLevel | null) {
  return setReviewCard(uid, itemRef, card, "add", level);
}

export async function getReviewCard(uid: string, itemRef: string) {
  const snap = await collection(uid).doc(cardId(itemRef)).get();
  if (!snap.exists || snap.get("itemRef") !== itemRef) return null;
  return { id: snap.id, suspended: snap.get("suspended") === true,
    status: snap.get("status") as string, mastery: snap.get("mastery") as number,
    intervalDays: snap.get("intervalDays") as number,
    dueAt: date(snap.get("dueAt")) };
}

export async function listVocabularyReviewItems(uid: string, level: JlptLevel) {
  const snapshot = await collection(uid).where("itemType", "==", "VOCABULARY")
    .where("level", "==", level).select("itemRef", "status", "mastery", "suspended", "dueAt").get();
  return snapshot.docs.map((doc) => {
    const raw = doc.data();
    return { id: doc.id, itemRef: raw.itemRef as string, status: raw.status as string,
      mastery: raw.mastery as number, suspended: raw.suspended === true,
      dueAt: date(raw.dueAt) };
  });
}

export async function listDueReviewCards(uid: string, limit = 40, only?: ReviewCard["itemType"]): Promise<ReviewCard[]> {
  const base = collection(uid).where("suspended", "==", false);
  const query = (only ? base.where("itemType", "==", only) : base)
    .where("dueAt", "<=", new Date()).orderBy("dueAt", "asc")
    .limit(Math.max(1, Math.min(100, limit)));
  const snapshot = await query.get();
  return snapshot.docs.flatMap((doc) => {
    const raw = doc.data();
    if (!raw.card || raw.itemRef !== raw.card.itemRef) return [];
    return [{ ...(raw.card as ReviewCard), id: doc.id,
      status: raw.status as string, dueAt: date(raw.dueAt).toISOString() }];
  });
}

export async function countDueReviewCards(uid: string, only?: ReviewCard["itemType"]): Promise<number> {
  const base = collection(uid).where("suspended", "==", false);
  const query = (only ? base.where("itemType", "==", only) : base)
    .where("dueAt", "<=", new Date());
  return (await query.count().get()).data().count;
}

export async function gradeReviewCard(uid: string, id: string, grade: Grade, attemptKey: string) {
  if (!/^[a-f0-9]{64}$/.test(id) || !/^[\w-]{8,100}$/.test(attemptKey) || ![0, 1, 2, 3].includes(grade)) return null;
  const db = getFirestore(getFirebaseAdminApp());
  const item = collection(uid).doc(id);
  const log = db.collection("users").doc(uid).collection("reviewLogs").doc(cardId(attemptKey));
  return db.runTransaction(async (tx) => {
    const [existingLog, current] = await Promise.all([tx.get(log), tx.get(item)]);
    if (!current.exists) return null;
    if (existingLog.exists) {
      if (existingLog.get("itemId") !== id || existingLog.get("grade") !== grade) return null;
      return existingLog.get("result") as { status: string; nextIntervalDays: number; mastery: number };
    }
    const next = review(state(current.data()!), grade);
    const result = { status: next.card.status,
      nextIntervalDays: Number(next.card.intervalDays.toFixed(2)),
      mastery: Number(next.card.mastery.toFixed(2)) };
    tx.update(item, { ...next.card, updatedAt: new Date() });
    tx.create(log, { itemId: id, itemRef: current.get("itemRef"),
      ...next.log, reviewedAt: new Date(), result });
    return result;
  });
}
