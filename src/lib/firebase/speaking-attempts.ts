import { createHash } from "node:crypto";
import { getFirestore } from "firebase-admin/firestore";
import { z } from "zod";
import { isComfortable } from "@/lib/speaking/progress";
import { RESPONSE_MODES, SPEAKING_KINDS } from "@/lib/speaking/standards";
import type { SpeakingAttemptResult } from "@/lib/speaking/types";
import { getFirebaseAdminApp } from "./admin";
import { firestoreSpeakingItem } from "./speaking-catalog";

const MAX_SECONDS = 3 * 3600;
export const SpeakingSubmission = z.object({
  slug: z.string().min(1).max(200), clientKey: z.string().min(8).max(100),
  startedAt: z.number().int().positive(), seconds: z.number().int().min(0).max(MAX_SECONDS),
  responseMode: z.enum(RESPONSE_MODES), recorded: z.boolean(),
  rating: z.object({ understood: z.boolean(), natural: z.boolean(), register: z.boolean(), speed: z.boolean() }),
  choiceId: z.string().min(1).max(100).nullable(),
  keywords: z.object({ hits: z.number().int().min(0).max(100), total: z.number().int().min(1).max(100) }).nullable(),
  promptsDone: z.number().int().min(0).max(500),
});
type Submission = z.infer<typeof SpeakingSubmission>;

const Key = z.object({
  schemaVersion: z.literal(1), slug: z.string(), kind: z.enum(SPEAKING_KINDS),
  version: z.number().int(), contentHash: z.string(), promptCount: z.number().int(),
  keywordCount: z.number().int(), practisable: z.boolean(),
  choices: z.array(z.object({ id: z.string(), text: z.string(), isCorrect: z.boolean(), feedback: z.string() })),
});

const db = () => getFirestore(getFirebaseAdminApp());
const collection = (uid: string) => db().collection("users").doc(uid).collection("speakingAttempts");
const attemptId = (clientKey: string) => createHash("sha256").update(clientKey).digest("hex");

async function readKey(slug: string) {
  if (!/^[a-z0-9-]{1,200}$/.test(slug)) return null;
  const snap = await db().collection("catalogPrivate").doc("speaking").collection("items").doc(slug).get();
  return snap.exists ? Key.parse(snap.data()) : null;
}

export async function submitFirestoreSpeaking(uid: string, input: Submission): Promise<
  { ok: true; result: SpeakingAttemptResult } |
  { ok: false; error: "not-found" | "not-available" | "invalid-response" | "invalid-input" }
> {
  const parsed = SpeakingSubmission.parse(input);
  const ref = collection(uid).doc(attemptId(parsed.clientKey));
  const existing = await ref.get();
  if (existing.exists) {
    if (existing.get("clientKey") !== parsed.clientKey || existing.get("slug") !== parsed.slug) {
      return { ok: false, error: "invalid-input" };
    }
    return { ok: true, result: existing.get("result") as SpeakingAttemptResult };
  }
  const [key, item] = await Promise.all([readKey(parsed.slug), firestoreSpeakingItem(parsed.slug)]);
  if (!key || !item) return { ok: false, error: "not-found" };
  if (!key.practisable) return { ok: false, error: "not-available" };
  if (key.slug !== item.slug || key.kind !== item.kind || key.promptCount !== item.promptCount ||
      key.choices.length !== item.choices.length || key.choices.some((choice) =>
        !item.choices.some((publicChoice) => publicChoice.id === choice.id && publicChoice.text === choice.text))) {
    throw new Error(`Speaking answer key is out of sync: ${parsed.slug}`);
  }
  const examShaped = key.kind === "quick-response" || key.kind === "verbal-expression";
  const chosen = key.choices.find((choice) => choice.id === parsed.choiceId);
  if ((examShaped && !chosen) || (!examShaped && (parsed.choiceId !== null || parsed.responseMode === "chosen")) ||
      parsed.promptsDone > key.promptCount ||
      (parsed.keywords && (parsed.keywords.hits > parsed.keywords.total ||
        parsed.keywords.total > Math.max(key.keywordCount, 1)))) {
    return { ok: false, error: "invalid-response" };
  }
  const now = new Date();
  const started = Math.max(Math.min(parsed.startedAt, now.getTime()), now.getTime() - 12 * 3600 * 1000);
  const seconds = Math.max(1, Math.min(parsed.seconds, Math.ceil((now.getTime() - started) / 1000) + 5, MAX_SECONDS));
  const natural = parsed.responseMode !== "chosen" && parsed.rating.natural;
  const speed = parsed.responseMode !== "chosen" && parsed.rating.speed;
  const allChecks = parsed.rating.understood && parsed.rating.register && natural && speed;
  const isCorrect = examShaped ? chosen!.isCorrect : null;
  const result: SpeakingAttemptResult = {
    attemptId: ref.id, isCorrect,
    correctChoiceId: examShaped ? key.choices.find((choice) => choice.isCorrect)?.id ?? null : null,
    feedback: examShaped ? key.choices.map((choice) => ({ choiceId: choice.id,
      isCorrect: choice.isCorrect, feedback: choice.feedback })) : [],
    allChecks, comfortable: isComfortable({ allChecks, isCorrect }),
  };
  const saved = await db().runTransaction(async (tx) => {
    const current = await tx.get(ref);
    if (current.exists) return current.data();
    tx.create(ref, { clientKey: parsed.clientKey, slug: parsed.slug, level: item.level, kind: item.kind,
      contentHash: key.contentHash, finishedAt: now.toISOString(), seconds,
      responseMode: parsed.responseMode, recorded: parsed.recorded && parsed.responseMode === "spoken",
      rating: { understood: parsed.rating.understood, natural, register: parsed.rating.register, speed },
      choiceId: examShaped ? parsed.choiceId : null, keywordHits: parsed.keywords?.hits ?? null,
      keywordTotal: parsed.keywords?.total ?? null, promptsDone: parsed.promptsDone,
      allChecks, isCorrect, result });
    return null;
  });
  if (saved) {
    if (saved.clientKey !== parsed.clientKey || saved.slug !== parsed.slug) return { ok: false, error: "invalid-input" };
    return { ok: true, result: saved.result as SpeakingAttemptResult };
  }
  return { ok: true, result };
}

export async function listFirestoreSpeakingAttempts(uid: string, slug?: string) {
  const attempts = collection(uid);
  const snapshot = await (slug ? attempts.where("slug", "==", slug) : attempts)
    .select("slug", "level", "kind", "finishedAt", "seconds", "allChecks", "isCorrect").get();
  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() as {
    slug: string; level: string; kind: string; finishedAt: string; seconds: number;
    allChecks: boolean; isCorrect: boolean | null;
  } })).sort((a, b) => b.finishedAt.localeCompare(a.finishedAt));
}
