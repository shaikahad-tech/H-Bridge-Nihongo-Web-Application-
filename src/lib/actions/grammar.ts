"use server";

/**
 * Grammar server actions (docs/GRAMMAR_PRODUCT_SPEC.md §2 UX req 6, §6).
 *
 * Every action authenticates first and only ever reads or writes the
 * calling learner's own rows. Inputs are validated with zod; answers are
 * graded here against the stored key — the browser never sees which option
 * is correct until it has answered.
 */
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getCurrentFirebaseUid } from "@/lib/firebase/session";
import { firestoreGrammarPoint } from "@/lib/firebase/grammar-catalog";
import { setReviewCard } from "@/lib/firebase/review-store";
import type { GradeResult } from "@/lib/grammar/practice";
import { submitFirestoreGrammar } from "@/lib/firebase/grammar-exercises";
import { pointProgress, type PointProgress } from "@/lib/grammar/queries";
import { grammarItemRef } from "@/lib/grammar/review-plan";

type Fail = { ok: false; error: "invalid-input" | "unauthenticated" | "not-found" | "not-available" | "invalid-response" };

// ── Review: add / skip / remove ─────────────────────────────────────────────

const ReviewInput = z.object({
  slug: z.string().min(1).max(200),
  intent: z.enum(["add", "skip", "remove"]),
});

export type SetGrammarReviewResult = Fail | { ok: true; inReview: boolean; skipped: boolean; progress: PointProgress };

export async function setGrammarReview(raw: unknown): Promise<SetGrammarReviewResult> {
  const parsed = ReviewInput.safeParse(raw);
  if (!parsed.success) return { ok: false, error: "invalid-input" };
  const uid = await getCurrentFirebaseUid(true);
  if (!uid) return { ok: false, error: "unauthenticated" };
  const lookup = await firestoreGrammarPoint(parsed.data.slug);
  if (lookup.kind !== "found") return { ok: false, error: "not-found" };
  const g = lookup.page;
  if (!g.visibility.learnable) return { ok: false, error: "not-available" };
  const itemRef = grammarItemRef(g.id);
  const changed = await setReviewCard(uid, itemRef, {
    id: "", itemType: "GRAMMAR", itemRef, prompt: g.title,
    reading: null, answer: g.summary.trim() || g.structure, audioUrl: null,
    status: "NEW", dueAt: new Date().toISOString(),
    grammar: { slug: g.slug, formation: g.structure,
      example: g.examples.find((example) => example.japanese.trim() && example.english.trim()) ?? null },
  }, parsed.data.intent);
  const progress = await pointProgress(uid, g.id);
  safeRevalidate(["/grammar", `/grammar/${g.slug}`, "/review"]);
  return { ok: true, inReview: changed.inReview, skipped: changed.skipped, progress };
}

// ── Practice: grade and record ──────────────────────────────────────────────

const AttemptInput = z.object({
  exerciseId: z.string().min(1).max(300),
  context: z.enum(["lesson", "track-review", "mixed", "diagnostic", "repair"]).default("lesson"),
  response: z.discriminatedUnion("kind", [
    z.object({ kind: z.literal("choice"), answerId: z.string().min(1).max(100) }),
    z.object({ kind: z.literal("order"), answerIds: z.array(z.string().min(1).max(100)).min(1).max(30) }),
    z.object({
      kind: z.literal("match"),
      pairs: z.array(z.object({ questionId: z.string().min(1).max(300), answerId: z.string().min(1).max(100) })).min(1).max(20),
    }),
  ]),
});

export type SubmitAttemptResult = Fail | { ok: true; result: Exclude<GradeResult, { ok: false }>; progress: PointProgress; grammarSlug: string };

export async function submitGrammarAttempt(raw: unknown): Promise<SubmitAttemptResult> {
  const parsed = AttemptInput.safeParse(raw);
  if (!parsed.success) return { ok: false, error: "invalid-input" };
  const uid = await getCurrentFirebaseUid(true);
  if (!uid) return { ok: false, error: "unauthenticated" };
  const saved = await submitFirestoreGrammar(uid, parsed.data.exerciseId, parsed.data.context, parsed.data.response);
  if (!saved.ok) return { ok: false, error: saved.error };
  safeRevalidate(["/grammar", `/grammar/${saved.grammarSlug}`]);
  return { ok: true, result: saved.result, progress: await pointProgress(uid, saved.grammarId), grammarSlug: saved.grammarSlug };
}

/** Revalidation needs a request context; tests and scripts call actions without one. */
function safeRevalidate(paths: string[]) {
  for (const p of paths) {
    try {
      revalidatePath(p);
    } catch {
      /* outside a Next.js request (tests, scripts) there is nothing to revalidate */
    }
  }
}
