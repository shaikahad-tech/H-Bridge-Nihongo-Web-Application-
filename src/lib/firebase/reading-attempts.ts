import { createHash } from "node:crypto";
import { getFirestore } from "firebase-admin/firestore";
import { z } from "zod";
import { gradeAnswers, shuffled } from "@/lib/reading/scoring";
import { charsPerMinute, QUESTION_TYPES, timeLimit, type TimerMode } from "@/lib/reading/standards";
import type { AttemptResult, GradedQuestion } from "@/lib/reading/types";
import { median } from "@/lib/reading/progress";
import { getFirebaseAdminApp } from "./admin";
import { firestoreReaderPassage } from "./reading-catalog";

const Answer = z.object({ questionId: z.string(), answerId: z.string().nullable() });
export const ReadingSubmission = z.object({
  slug: z.string().min(1).max(200), mode: z.enum(["study", "exam"]),
  clientKey: z.string().min(8).max(100), startedAt: z.number().int().positive(),
  seconds: z.number().int().min(0).max(6 * 3600),
  timer: z.enum(["paced", "extended", "untimed"]).nullable(),
  answers: z.array(Answer).max(12),
});
type Submission = z.infer<typeof ReadingSubmission>;

const Key = z.object({
  schemaVersion: z.literal(2), slug: z.string(), version: z.number().int(),
  contentHash: z.string(), charCount: z.number().int().positive(), paceSeconds: z.number().positive(),
  practisable: z.boolean(),
  questions: z.array(z.object({
    id: z.string(), prompt: z.string(), type: z.enum(QUESTION_TYPES),
    explanation: z.string().nullable(),
    options: z.array(z.object({ id: z.string(), text: z.string(), feedback: z.string(), isCorrect: z.boolean() })),
    proofs: z.array(z.object({ segmentIndex: z.number().int(), start: z.number().int().nullable(), end: z.number().int().nullable(), row: z.number().int().nullable(), col: z.number().int().nullable() })),
  })),
});

function db() { return getFirestore(getFirebaseAdminApp()); }
function attemptRef(uid: string, clientKey: string) {
  const id = createHash("sha256").update(clientKey).digest("hex");
  return db().collection("users").doc(uid).collection("readingAttempts").doc(id);
}
export async function readReadingKey(slug: string) {
  if (!/^[a-z0-9-]{1,200}$/.test(slug)) return null;
  const snap = await db().collection("catalogPrivate").doc("reading").collection("items").doc(slug).get();
  return snap.exists ? Key.parse(snap.data()) : null;
}

export function makeReadingResult(key: z.infer<typeof Key>, input: {
  attemptId: string; mode: "study" | "exam"; answers: z.infer<typeof Answer>[];
  seconds: number; timerMode: TimerMode | null; finishedAt: Date;
}): AttemptResult | null {
  const graded = gradeAnswers(key.questions, input.answers);
  if (!graded.ok || (input.mode === "study" && graded.items.some((item) => item.chosenId === null))) return null;
  const limit = input.timerMode ? timeLimit(key.paceSeconds, input.timerMode) : null;
  const questions: GradedQuestion[] = graded.items.map((item, index) => {
    const question = key.questions[index]!;
    return {
      id: question.id, index, type: question.type, prompt: question.prompt,
      chosenId: item.chosenId, correctId: item.correctId, correct: item.correct,
      explanation: question.explanation ?? "",
      options: shuffled(question.options, question.id).map((option) => ({ ...option })),
      proofs: question.proofs,
    };
  });
  return {
    attemptId: input.attemptId, slug: key.slug, mode: input.mode,
    correct: graded.correct, total: graded.total, seconds: input.seconds, chars: key.charCount,
    cpm: charsPerMinute(key.charCount, input.seconds), paceSeconds: key.paceSeconds,
    paceCpm: charsPerMinute(key.charCount, key.paceSeconds), timerMode: input.timerMode,
    overTime: limit !== null && input.seconds > limit, finishedAt: input.finishedAt.toISOString(),
    outdated: false, questions,
  };
}

export async function submitFirestoreReading(uid: string, input: Submission): Promise<
  { ok: true; result: AttemptResult } | { ok: false; error: "not-found" | "not-available" | "invalid-response" | "invalid-input" }
> {
  const parsed = ReadingSubmission.parse(input);
  const ref = attemptRef(uid, parsed.clientKey);
  const existing = await ref.get();
  if (existing.exists) {
    if (existing.get("clientKey") !== parsed.clientKey || existing.get("slug") !== parsed.slug ||
        existing.get("result")?.mode !== parsed.mode) return { ok: false, error: "invalid-input" };
    return { ok: true, result: existing.get("result") as AttemptResult };
  }
  const [key, passage] = await Promise.all([readReadingKey(parsed.slug), firestoreReaderPassage(parsed.slug)]);
  if (!key || !passage) return { ok: false, error: "not-found" };
  if (!key.practisable || !passage.questions.length) return { ok: false, error: "not-available" };
  if (key.slug !== passage.slug || key.version !== passage.version || key.charCount !== passage.charCount ||
      key.paceSeconds !== passage.paceSeconds || key.questions.length !== passage.questions.length ||
      key.questions.some((question, index) => question.id !== passage.questions[index]?.id ||
        question.prompt !== passage.questions[index]?.prompt ||
        question.options.length !== passage.questions[index]?.options.length ||
        question.options.some((option) => !passage.questions[index]?.options.some((visible) =>
          visible.id === option.id && visible.text === option.text)))) {
    throw new Error(`Reading answer key is out of sync: ${parsed.slug}`);
  }
  const now = new Date();
  const started = Math.max(Math.min(parsed.startedAt, now.getTime()), now.getTime() - 12 * 3600 * 1000);
  const seconds = Math.max(1, Math.min(parsed.seconds, Math.ceil((now.getTime() - started) / 1000) + 5, 6 * 3600));
  const timerMode: TimerMode | null = parsed.mode === "exam" ? (parsed.timer ?? "paced") : null;
  const result = makeReadingResult(key, { attemptId: ref.id, mode: parsed.mode,
    answers: parsed.answers, seconds, timerMode, finishedAt: now });
  if (!result) return { ok: false, error: "invalid-response" };
  const saved = await db().runTransaction(async (tx) => {
    const current = await tx.get(ref);
    if (current.exists) return current.data();
    tx.create(ref, { clientKey: parsed.clientKey,
      slug: parsed.slug, level: passage.level, format: passage.format, contentHash: key.contentHash,
      result, finishedAt: now });
    return null;
  });
  if (saved) {
    if (saved.clientKey !== parsed.clientKey || saved.slug !== parsed.slug || saved.result?.mode !== parsed.mode) {
      return { ok: false, error: "invalid-input" };
    }
    return { ok: true, result: saved.result as AttemptResult };
  }
  await refreshReadingSpeed(uid);
  return { ok: true, result };
}

export async function getFirestoreReadingAttempt(uid: string, attemptId: string): Promise<AttemptResult | null> {
  if (!/^[a-f0-9]{64}$/.test(attemptId)) return null;
  const snap = await db().collection("users").doc(uid).collection("readingAttempts").doc(attemptId).get();
  if (!snap.exists) return null;
  const result = snap.get("result") as AttemptResult;
  const key = await readReadingKey(result.slug);
  return { ...result, outdated: !key || snap.get("contentHash") !== key.contentHash };
}

export async function listFirestoreReadingAttempts(uid: string, field: "slug" | "level", value: string) {
  const attempts = db().collection("users").doc(uid).collection("readingAttempts").where(field, "==", value);
  const snapshot = await (field === "slug" ? attempts.select("slug", "result.finishedAt", "result.correct", "result.total") : attempts).get();
  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() as {
    slug: string; level: string; format: string; result: AttemptResult;
  } })).sort((a, b) => b.result.finishedAt.localeCompare(a.result.finishedAt));
}

export async function refreshReadingSpeed(uid: string) {
  const latest = await db().collection("users").doc(uid).collection("readingAttempts")
    .orderBy("result.finishedAt", "desc").limit(20).select("result.cpm").get();
  const recent = latest.docs.map(doc => Number(doc.get("result.cpm"))).filter((value) => value > 0);
  const cpm = median(recent);
  if (cpm === null) return;
  const state = db().collection("users").doc(uid).collection("state").doc("progress");
  await db().runTransaction(async (tx) => {
    const snapshot = await tx.get(state);
    tx.set(state, { learnerState: { ...(snapshot.get("learnerState") ?? {}), readingWpm: cpm } }, { merge: true });
  });
}
