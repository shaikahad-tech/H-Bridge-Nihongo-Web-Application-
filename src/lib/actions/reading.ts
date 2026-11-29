"use server";

/**
 * Reading server actions (docs/READING_AUDIT_AND_SPEC.md §7, hard req. 2).
 *
 * Every action authenticates first and only reads or writes the calling
 * learner's own rows; another learner's mock is simply "not found". Inputs
 * are validated with zod and answers are graded here against the stored key.
 * Submitting is idempotent: the browser sends a key per attempt, and a
 * retried submit returns the attempt already saved.
 */
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getCurrentFirebaseUid } from "@/lib/firebase/session";
import { ReadingSubmission, submitFirestoreReading } from "@/lib/firebase/reading-attempts";
import { firestoreReaderPassage } from "@/lib/firebase/reading-catalog";
import { finishFirestoreMock, MockProgress, saveFirestoreMock, startFirestoreMock } from "@/lib/firebase/reading-mocks";
import { addVocabularyToReview } from "@/lib/actions/review";
import { parseLevel } from "@/lib/reading/queries";
import { TIMER_MODES } from "@/lib/reading/standards";
import type { AttemptResult } from "@/lib/reading/types";

type Fail = { ok: false; error: "invalid-input" | "unauthenticated" | "not-found" | "not-available" | "invalid-response" };

// ── One passage ─────────────────────────────────────────────────────────────

export type SubmitReadingResult = Fail | { ok: true; result: AttemptResult };

export async function submitReadingAttempt(raw: unknown): Promise<SubmitReadingResult> {
  const parsed = ReadingSubmission.safeParse(raw);
  if (!parsed.success) return { ok: false, error: "invalid-input" };
  const uid = await getCurrentFirebaseUid(true);
  if (!uid) return { ok: false, error: "unauthenticated" };
  const saved = await submitFirestoreReading(uid, parsed.data);
  if (saved.ok) safeRevalidate(["/reading", `/reading/${parsed.data.slug}`, "/profile"]);
  return saved;
}

// ── Mock sections ───────────────────────────────────────────────────────────

const StartMockInput = z.object({ level: z.string().min(2).max(2), set: z.number().int().min(1).max(50), timer: z.enum(TIMER_MODES) });
export type StartMockResult = Fail | { ok: true; mockId: string; resumed: boolean };

export async function startReadingMock(raw: unknown): Promise<StartMockResult> {
  const parsed = StartMockInput.safeParse(raw);
  const level = parsed.success ? parseLevel(parsed.data.level) : null;
  if (!parsed.success || !level) return { ok: false, error: "invalid-input" };
  const uid = await getCurrentFirebaseUid(true);
  if (!uid) return { ok: false, error: "unauthenticated" };
  const started = await startFirestoreMock(uid, level, parsed.data.set, parsed.data.timer);
  if (!started) return { ok: false, error: "not-available" };
  safeRevalidate(["/reading"]);
  return { ok: true, ...started };
}

export type MockProgressResult = Fail | { ok: true; finished: boolean };
export async function saveMockProgress(raw: unknown): Promise<MockProgressResult> {
  const parsed = MockProgress.safeParse(raw);
  if (!parsed.success) return { ok: false, error: "invalid-input" };
  const uid = await getCurrentFirebaseUid(true);
  if (!uid) return { ok: false, error: "unauthenticated" };
  return saveFirestoreMock(uid, parsed.data);
}

export type FinishMockResult = Fail | { ok: true; mockId: string };
export async function finishReadingMock(raw: unknown): Promise<FinishMockResult> {
  const parsed = MockProgress.safeParse(raw);
  if (!parsed.success) return { ok: false, error: "invalid-input" };
  const uid = await getCurrentFirebaseUid(true);
  if (!uid) return { ok: false, error: "unauthenticated" };
  const finished = await finishFirestoreMock(uid, parsed.data);
  if (finished.ok) safeRevalidate(["/reading", "/profile"]);
  return finished;
}

// ── Words → review ──────────────────────────────────────────────────────────

const WordInput = z.object({ slug: z.string().min(1).max(200), vocabularyId: z.number().int().positive() });

export type AddWordResult = Fail | { ok: true; alreadySaved: boolean };

/**
 * Add a word from a passage (tapped in the text or listed in its glossary) to
 * the learner's vocabulary review queue. Idempotent: saving a word twice never
 * resets its history.
 */
export async function addReadingWordToReview(raw: unknown): Promise<AddWordResult> {
  const parsed = WordInput.safeParse(raw);
  if (!parsed.success) return { ok: false, error: "invalid-input" };
  const uid = await getCurrentFirebaseUid(true);
  if (!uid) return { ok: false, error: "unauthenticated" };
  const p = await firestoreReaderPassage(parsed.data.slug);
  if (!p) return { ok: false, error: "not-found" };
  const vid = parsed.data.vocabularyId;
  const inPassage = p.lookups.some((lookup) => lookup.vocabularyId === vid) ||
    p.glossary.some((entry) => entry.vocabularyId === vid);
  if (!inPassage) return { ok: false, error: "not-found" };
  const r = await addVocabularyToReview(vid);
  if (!r.ok) return { ok: false, error: r.error === "no-user" ? "unauthenticated" : "not-found" };
  safeRevalidate([`/reading/${parsed.data.slug}`]);
  return { ok: true, alreadySaved: r.alreadySaved };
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
