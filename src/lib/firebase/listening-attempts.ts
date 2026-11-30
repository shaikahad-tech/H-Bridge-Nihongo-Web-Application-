import { createHash } from "node:crypto";
import { getFirestore } from "firebase-admin/firestore";
import { z } from "zod";
import { getFirebaseAdminApp } from "./admin";
import { currentFirebaseSession } from "./session";

const Attempt = z.object({
  slug: z.string(), clientKey: z.string(), createdAt: z.string().datetime(),
  seconds: z.number().int().nonnegative(),
  grade: z.object({
    correct: z.number().int().nonnegative(), total: z.number().int().positive(),
    questions: z.array(z.object({
      chosen: z.number().int(), answer: z.number().int(),
      isCorrect: z.boolean(), explain: z.string().nullable(),
    })),
  }),
});
export type FirestoreListeningAttempt = z.infer<typeof Attempt>;

async function attempts(checkRevoked = false) {
  const session = await currentFirebaseSession(checkRevoked);
  if (!session) return null;
  return getFirestore(getFirebaseAdminApp()).collection("users").doc(session.identity.sub).collection("listeningAttempts");
}

function decode(raw: unknown): FirestoreListeningAttempt {
  return Attempt.parse(raw);
}

export async function saveListeningAttempt(attempt: FirestoreListeningAttempt): Promise<FirestoreListeningAttempt> {
  const collection = await attempts(true);
  if (!collection) throw new Error("No learner is signed in");
  const parsed = Attempt.parse(attempt);
  const id = createHash("sha256").update(parsed.clientKey).digest("hex");
  const document = collection.doc(id);
  try {
    await document.create(parsed);
    return parsed;
  } catch (error) {
    if ((error as { code?: unknown }).code !== 6) throw error;
    const existing = await document.get();
    if (!existing.exists) throw error;
    const saved = decode(existing.data());
    if (saved.clientKey !== parsed.clientKey) throw new Error("Listening attempt key collision");
    if (saved.slug !== parsed.slug) throw new Error("Listening attempt key reused for another lesson");
    return saved;
  }
}

export async function listListeningAttempts(slug?: string | string[]): Promise<FirestoreListeningAttempt[]> {
  const collection = await attempts();
  if (!collection) return [];
  const snapshot = await (slug ? collection.where("slug", Array.isArray(slug) ? "in" : "==", slug) : collection).get();
  return snapshot.docs.map((doc) => decode(doc.data()));
}
