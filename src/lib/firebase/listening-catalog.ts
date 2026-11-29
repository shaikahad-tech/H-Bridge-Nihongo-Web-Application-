import { publicCatalog } from "./public-catalog-cache";
import { getFirestore } from "firebase-admin/firestore";
import { z } from "zod";
import { getFirebaseAdminApp } from "./admin";
import { shuffled } from "@/lib/reading/scoring";
import type { ListeningDetail, ListeningQuestion, ListeningSummary } from "@/lib/content/listening";
import type { JlptLevel } from "@/lib/types";

const summary = z.object({
  slug: z.string(), title: z.string(), titleJa: z.string(), summary: z.string().nullable(),
  jlpt: z.enum(["N5", "N4", "N3", "N2", "N1"]).nullable(),
  listeningType: z.enum(["課題理解", "ポイント理解", "概要理解", "発話表現", "即時応答", "統合理解"]),
  minutes: z.number(), lines: z.number(),
});
const line = z.object({ speaker: z.string(), furigana: z.string(), english: z.string() });
const question = z.object({ prompt: z.string(), promptFurigana: z.string().nullable(), promptEn: z.string().nullable(), options: z.array(z.object({
  key: z.number().int(), text: z.string(), furigana: z.string().nullable(), gloss: z.string().nullable(),
})) });
const neighbor = z.object({ slug: z.string(), title: z.string() }).nullable();
const detail = summary.extend({ situation: line.nullable(), script: z.array(line), questions: z.array(question), last: z.null(), prev: neighbor, next: neighbor });
const key = z.array(z.object({
  prompt: z.string(), promptFurigana: z.string().nullish(), promptEn: z.string().nullish(),
  choices: z.array(z.string()), choiceFurigana: z.array(z.string()).nullable(),
  choiceGloss: z.array(z.string()).nullable(), answerIndex: z.number().int(), explain: z.string().nullable(),
}));

export function validatePublishedListening(summaries: unknown, lesson: unknown, answers: unknown) {
  const list = z.array(summary).parse(summaries);
  const item = detail.parse(lesson);
  const questions = key.parse(answers);
  if (item.questions.length !== questions.length || !questions.length) throw new Error(`Incomplete listening lesson: ${item.slug}`);
  return { list, item, questions };
}

async function publicDocument(path: string) {
  return publicCatalog("listening:" + path, async () => {
    const project = process.env.FIREBASE_PROJECT_ID;
    if (!project) throw new Error("Firebase project is not configured");
    const response = await fetch(`https://firestore.googleapis.com/v1/projects/${encodeURIComponent(project)}/databases/(default)/documents/catalog/listening/${path}`, { next: { revalidate: 3600 } });
    if (response.status === 404) return null;
    if (!response.ok) throw new Error(`Firestore listening catalogue read failed: ${response.status}`);
    const envelope = z.object({ fields: z.object({ payload: z.object({ stringValue: z.string() }) }) }).parse(await response.json());
    return JSON.parse(envelope.fields.payload.stringValue) as unknown;
  });
}

export async function listFirestoreListening(level?: JlptLevel): Promise<ListeningSummary[]> {
  const raw = await publicDocument("lists/all");
  if (!raw) throw new Error("Published listening catalogue is missing");
  return z.array(summary).parse(raw).filter((item) => !level || item.jlpt === level);
}

export async function getFirestoreListening(slug: string, userId: string | null): Promise<ListeningDetail | null> {
  const raw = await publicDocument(`items/${encodeURIComponent(slug)}`);
  if (!raw) return null;
  const saved = detail.parse(raw);
  return {
    ...saved,
    questions: saved.questions.map((item, index) => ({ ...item, options: shuffled(item.options, `${userId ?? "guest"}:${slug}:${index}`) })),
    last: null,
  };
}

export async function firestoreListeningKey(slug: string): Promise<ListeningQuestion[] | null> {
  if (!/^[a-z0-9-]{1,200}$/.test(slug)) return null;
  const snapshot = await getFirestore(getFirebaseAdminApp()).doc(`catalog/listeningKeys/items/${slug}`).get();
  if (!snapshot.exists) return null;
  return key.parse(JSON.parse(z.string().parse(snapshot.get("payload"))));
}
