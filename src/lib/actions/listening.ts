"use server";

/**
 * Listening server actions: answers are graded here against the stored key
 * (the page never receives it) and saved as a ListeningAttempt. Saving is
 * idempotent per browser key; only the caller's own rows are written.
 */
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getCurrentFirebaseUid } from "@/lib/firebase/session";
import { firestoreListeningKey } from "@/lib/firebase/listening-catalog";
import { saveListeningAttempt } from "@/lib/firebase/listening-attempts";

const Input = z.object({
  slug: z.string().min(1).max(200),
  clientKey: z.string().min(8).max(100),
  startedAt: z.number().int().positive(),
  seconds: z.number().int().min(0).max(6 * 3600),
  /** One stored option index per question (the option's `key`). */
  answers: z.array(z.number().int().min(0).max(10)).min(1).max(10),
});

export interface ListeningGrade {
  correct: number;
  total: number;
  questions: { chosen: number; answer: number; isCorrect: boolean; explain: string | null }[];
}

export type SubmitListeningResult = { ok: false; error: "invalid-input" | "unauthenticated" | "not-found" | "invalid-response" } | { ok: true; grade: ListeningGrade };

export async function submitListeningAttempt(raw: unknown): Promise<SubmitListeningResult> {
  const parsed = Input.safeParse(raw);
  if (!parsed.success) return { ok: false, error: "invalid-input" };
  if (!(await getCurrentFirebaseUid(true))) return { ok: false, error: "unauthenticated" };
  const input = parsed.data;
  const key = await firestoreListeningKey(input.slug);
  if (!key) return { ok: false, error: "not-found" };
  if (input.answers.length !== key.length || input.answers.some((a, i) => a >= key[i]!.choices.length)) return { ok: false, error: "invalid-response" };

  const questions = key.map((q, i) => ({ chosen: input.answers[i]!, answer: q.answerIndex, isCorrect: input.answers[i] === q.answerIndex, explain: q.explain ?? null }));
  const grade: ListeningGrade = { correct: questions.filter((q) => q.isCorrect).length, total: questions.length, questions };
  const now = Date.now();
  const wall = Math.ceil((now - Math.min(input.startedAt, now)) / 1000) + 5;
  const saved = await saveListeningAttempt({
    slug: input.slug, clientKey: input.clientKey,
    createdAt: new Date(now).toISOString(),
    seconds: Math.max(1, Math.min(input.seconds, wall)), grade,
  });
  grade.correct = saved.grade.correct;
  grade.total = saved.grade.total;
  grade.questions = saved.grade.questions;
  try {
    revalidatePath(`/listening/${input.slug}`);
    revalidatePath("/listening");
  } catch {
    /* outside a request */
  }
  return { ok: true, grade };
}
