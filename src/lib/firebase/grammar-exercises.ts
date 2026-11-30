import { requestCache } from "@/lib/request-cache";
import { createHash } from "node:crypto";
import { getFirestore } from "firebase-admin/firestore";
import { z } from "zod";
import { grade, type PracticeResponse } from "@/lib/grammar/practice";
import { STAGE_FROM_DB, type JlptLevel, type Stage } from "@/lib/grammar/contract";
import type { PracticeItemView } from "@/lib/grammar/queries";
import { seededShuffle } from "@/lib/grammar/practice";
import { getFirebaseAdminApp } from "./admin";
import { firestoreGrammarPoint } from "./grammar-catalog";

const db = () => getFirestore(getFirebaseAdminApp());
const root = () => db().collection("catalogPrivate").doc("grammar");
const digest = (value: string) => createHash("sha256").update(value).digest("hex");
const envelope = z.object({ payload: z.string(), hash: z.string() });
const meta = z.object({ id: z.string(), grammarId: z.number().int(), stage: z.string(),
  lessonKind: z.string(), lessonSlug: z.string(), level: z.string().nullable(),
  target: z.string(), contrast: z.string().nullable() });
const indexSchema = z.object({ byGrammar: z.record(z.string(), z.array(z.string())),
  byLesson: z.record(z.string(), z.array(z.string())), meta: z.array(meta) });
const keyedOption = z.object({ id: z.string(), text: z.string(), isCorrect: z.boolean(),
  feedback: z.string(), position: z.number().int().optional() });
const keySchema = z.discriminatedUnion("kind", [
  z.object({ kind: z.literal("mcq"), questionId: z.string(), options: z.array(keyedOption).min(1), explanation: z.string() }),
  z.object({ kind: z.literal("cloze"), questionId: z.string(), options: z.array(keyedOption).min(1), explanation: z.string() }),
  z.object({ kind: z.literal("order"), questionId: z.string(), tokens: z.array(keyedOption).min(1), explanation: z.string() }),
  z.object({ kind: z.literal("match"), pairs: z.array(z.object({ questionId: z.string(), left: z.string(), answer: keyedOption })).min(1), explanation: z.string() }),
]);
const exerciseSchema = z.object({ id: z.string(), grammarId: z.number().int(), grammarSlug: z.string(), stage: z.string(),
  lesson: z.object({ slug: z.string(), kind: z.string(), status: z.string(), deleted: z.boolean(),
    level: z.string().nullable(), courseSlug: z.string() }),
  publicItem: z.object({ id: z.string(), kind: z.enum(["mcq", "cloze", "match", "order"]),
    stage: z.string(), prompt: z.string(), question: z.string(), options: z.array(z.object({ id: z.string(), text: z.string() })),
    pairs: z.array(z.object({ questionId: z.string(), left: z.string() })),
    target: z.object({ slug: z.string(), title: z.string() }).nullable(),
    contrast: z.object({ slug: z.string(), title: z.string() }).nullable() }),
  key: keySchema,
});
type Index = z.infer<typeof indexSchema>;
export type GrammarExercise = z.infer<typeof exerciseSchema>;

async function read(ref: FirebaseFirestore.DocumentReference): Promise<unknown | null> {
  return decode(await ref.get());
}

function decode(doc: FirebaseFirestore.DocumentSnapshot): unknown | null {
  if (!doc.exists) return null;
  const value = envelope.parse(doc.data());
  if (digest(value.payload) !== value.hash) throw new Error(`Grammar private catalogue integrity failure: ${doc.ref.path}`);
  return JSON.parse(value.payload) as unknown;
}

export const grammarExerciseIndex = requestCache(async (): Promise<Index> => {
  const value = await read(root().collection("indexes").doc("exercises"));
  if (!value) throw new Error("Grammar exercise index is missing");
  return indexSchema.parse(value);
});

export async function readGrammarExercise(id: string): Promise<GrammarExercise | null> {
  if (id.startsWith("__") || !/^[^/\x00-\x1f]{1,300}$/u.test(id)) return null;
  return parseExercise(id, await read(root().collection("exercises").doc(id)));
}

function parseExercise(id: string, value: unknown): GrammarExercise | null {
  if (!value) return null;
  const parsed = exerciseSchema.parse(value);
  if (parsed.id !== id || parsed.publicItem.id !== id ||
      parsed.publicItem.target?.slug !== parsed.grammarSlug) throw new Error(`Grammar exercise mismatch: ${id}`);
  return parsed;
}

export async function grammarPracticeItems(ids: string[], seed: string): Promise<PracticeItemView[]> {
  const valid = ids.filter(id => !id.startsWith("__") && /^[^/\x00-\x1f]{1,300}$/u.test(id));
  if (!valid.length) return [];
  const refs = [...new Set(valid)].map(id => root().collection("exercises").doc(id));
  const snapshots = await db().getAll(...refs);
  const byId = new Map(snapshots.map(doc => [doc.id, parseExercise(doc.id, decode(doc))]));
  const docs = valid.map(id => byId.get(id) ?? null);
  return docs.filter((doc): doc is GrammarExercise => doc !== null).map((doc) => ({
    ...doc.publicItem, stage: STAGE_FROM_DB[doc.stage] ?? "recognition",
    options: seededShuffle(doc.publicItem.options, `${seed}:${doc.id}`),
  }));
}

export interface GrammarAttemptRecord {
  grammarId: number; exerciseId: string; stage: Stage; isCorrect: boolean;
  context: string; createdAt: string; contrastRelationId: number | null;
}
export async function listGrammarAttempts(uid: string, ids: number[] | "diagnostic"): Promise<GrammarAttemptRecord[]> {
  const attempts = db().collection("users").doc(uid).collection("grammarAttempts");
  const queries = [];
  if (ids === "diagnostic") {
    queries.push(attempts.where("context", "==", "diagnostic"));
  } else {
    for (let i = 0; i < ids.length; i += 30) {
      queries.push(attempts.where("grammarId", "in", ids.slice(i, i + 30)));
    }
  }
  const pages = await Promise.all(queries.map(q => q.select("grammarId", "exerciseId", "stage",
    "isCorrect", "context", "createdAt", "contrastRelationId").get()));
  return pages.flatMap(page => page.docs.map(doc => doc.data() as GrammarAttemptRecord));
}

export async function submitFirestoreGrammar(uid: string, exerciseId: string,
  context: "lesson" | "track-review" | "mixed" | "diagnostic" | "repair", response: PracticeResponse) {
  const ex = await readGrammarExercise(exerciseId);
  if (!ex || ex.lesson.status !== "PUBLISHED" || ex.lesson.deleted || !STAGE_FROM_DB[ex.stage])
    return { ok: false as const, error: "not-found" as const };
  const point = await firestoreGrammarPoint(ex.grammarSlug);
  if (point.kind !== "found" || point.page.id !== ex.grammarId) return { ok: false as const, error: "not-found" as const };
  if (!point.page.visibility.learnable) return { ok: false as const, error: "not-available" as const };
  const publicIds = new Set(ex.publicItem.options.map((option) => option.id));
  const keyIds = ex.key.kind === "match" ? ex.key.pairs.map((pair) => pair.answer.id)
    : ex.key.kind === "order" ? ex.key.tokens.map((token) => token.id)
    : ex.key.options.map((option) => option.id);
  if (keyIds.length !== publicIds.size || keyIds.some((id) => !publicIds.has(id)))
    throw new Error(`Grammar answer key is out of sync: ${ex.id}`);
  const result = grade(ex.key, response);
  if (!result.ok) return { ok: false as const, error: "invalid-response" as const };
  const resolvedContext = ex.lesson.kind === "DIAGNOSTIC" ? "diagnostic"
    : ex.lesson.kind === "PRACTICE" ? "mixed"
    : context === "diagnostic" || context === "mixed" ? "lesson" : context;
  await db().collection("users").doc(uid).collection("grammarAttempts").add({
    grammarId: ex.grammarId, exerciseId: ex.id, stage: STAGE_FROM_DB[ex.stage],
    isCorrect: result.correct, context: resolvedContext, createdAt: new Date().toISOString(),
    contrastRelationId: null, responseType: response.kind,
    answerId: response.kind === "choice" ? response.answerId : null,
  });
  return { ok: true as const, result, grammarSlug: ex.grammarSlug, grammarId: ex.grammarId };
}
