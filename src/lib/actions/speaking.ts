"use server";

/**
 * Speaking server actions (docs/SPEAKING_AUDIT_AND_SPEC.md §4).
 *
 * Every action authenticates first and only reads or writes the caller's own
 * rows. Inputs are validated with zod. An exam-shaped option is graded here
 * against the stored key; the verdict and every option's explanation are
 * returned only after the learner has chosen. Recordings never reach the
 * server — an attempt records only that one was made on the device, the four
 * self-checks, and (with opt-in recognition) how many keywords were heard.
 * Saving is idempotent: the browser sends a key per attempt, and a retried
 * save returns the attempt already stored.
 */
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getCurrentFirebaseUid } from "@/lib/firebase/session";
import { firestoreSpeakingItem } from "@/lib/firebase/speaking-catalog";
import { SpeakingSubmission, submitFirestoreSpeaking } from "@/lib/firebase/speaking-attempts";
import { saveReviewCard } from "@/lib/firebase/review-store";
import type { SpeakingAttemptResult } from "@/lib/speaking/types";

type Fail = { ok: false; error: "invalid-input" | "unauthenticated" | "not-found" | "not-available" | "invalid-response" };

export type SubmitSpeakingResult = Fail | { ok: true; result: SpeakingAttemptResult };

export async function submitSpeakingAttempt(raw: unknown): Promise<SubmitSpeakingResult> {
  const parsed = SpeakingSubmission.safeParse(raw);
  if (!parsed.success) return { ok: false, error: "invalid-input" };
  const uid = await getCurrentFirebaseUid(true);
  if (!uid) return { ok: false, error: "unauthenticated" };
  const saved = await submitFirestoreSpeaking(uid, parsed.data);
  if (saved.ok) safeRevalidate(["/speaking", `/speaking/${parsed.data.slug}`, "/profile"]);
  return saved;
}

// ── Review ──────────────────────────────────────────────────────────────────

const ReviewInput = z.object({ slug: z.string().min(1).max(200) });

/**
 * Put a spoken phrase (quick response or what-do-you-say) into the learner's
 * SRS queue: front = what you hear or the situation, back = what to say.
 * Idempotent — saving twice never resets the card's history.
 */
export async function addSpeakingToReview(raw: unknown): Promise<Fail | { ok: true; alreadySaved: boolean }> {
  const parsed = ReviewInput.safeParse(raw);
  if (!parsed.success) return { ok: false, error: "invalid-input" };
  const uid = await getCurrentFirebaseUid(true);
  if (!uid) return { ok: false, error: "unauthenticated" };
  const item = await firestoreSpeakingItem(parsed.data.slug);
  if (!item) return { ok: false, error: "not-found" };
  if (!item.reviewable) return { ok: false, error: "not-available" };
  const kind = item.kind === "quick-response" ? "QUICK_RESPONSE" : item.kind === "verbal-expression" ? "VERBAL_EXPRESSION" : null;
  if (!kind) return { ok: false, error: "invalid-input" };
  const front = item.lines.find((line) => line.role === (kind === "QUICK_RESPONSE" ? "CUE" : "SITUATION"));
  const model = item.models[0];
  if (!front?.plain.trim() || !model?.plain.trim()) return { ok: false, error: "not-available" };
  const itemRef = `speaking:${item.slug}`;
  const saved = await saveReviewCard(uid, itemRef, {
    id: "", itemType: "SPEAKING", itemRef,
    prompt: front.plain, reading: null, answer: model.plain, audioUrl: null,
    status: "NEW", dueAt: new Date().toISOString(),
    speaking: { slug: item.slug, kind, promptGloss: front.gloss,
      answerGloss: model.gloss, audioId: model.audioId },
  });
  safeRevalidate(["/review", `/speaking/${item.slug}`]);
  return { ok: true, alreadySaved: saved.alreadySaved };
}

/** Revalidation needs a request context; tests and scripts call actions without one. */
function safeRevalidate(paths: string[]) {
  for (const path of paths) {
    try {
      revalidatePath(path);
    } catch {
      /* outside a Next.js request there is nothing to revalidate */
    }
  }
}
