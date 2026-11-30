import { requestCache } from "@/lib/request-cache";
import { publicCatalog } from "./public-catalog-cache";
import { z } from "zod";
import type { JlptLevel } from "@/lib/types";
import type { ReaderPassage, ReadingDashboardData } from "@/lib/reading/types";

async function read(path: string): Promise<unknown | null> {
  return publicCatalog("reading:" + path, async () => {
    const project = process.env.FIREBASE_PROJECT_ID;
    if (!project) throw new Error("Firebase project is not configured");
    const response = await fetch(`https://firestore.googleapis.com/v1/projects/${encodeURIComponent(project)}/databases/(default)/documents/catalog/reading/${path}`, { next: { revalidate: 3600 } });
    if (response.status === 404) return null;
    if (!response.ok) throw new Error(`Firestore reading catalogue read failed: ${response.status}`);
    const envelope = z.object({ fields: z.object({ payload: z.object({ stringValue: z.string() }) }) }).parse(await response.json());
    return JSON.parse(envelope.fields.payload.stringValue) as unknown;
  });
}

export function validateReadingPassage(raw: unknown): ReaderPassage {
  const item = z.object({
    id: z.string(), slug: z.string(), level: z.enum(["N5", "N4", "N3", "N2", "N1"]),
    title: z.string(), titleJa: z.string(), segments: z.array(z.object({ id: z.string(), text: z.string().nullable() }).passthrough()),
    questions: z.array(z.object({ id: z.string(), prompt: z.string(), options: z.array(z.object({ id: z.string(), text: z.string() }).passthrough()) }).passthrough()),
    history: z.object({ attempts: z.number(), best: z.null(), lastAttemptId: z.null() }),
  }).passthrough().parse(raw);
  const answerFields = ["answer", "answerId", "answerIndex", "correct", "correctId", "isCorrect", "feedback", "explanation"];
  if (item.questions.some((q) => answerFields.some((field) => field in q) || q.options.some((o) => answerFields.some((field) => field in o)))) {
    throw new Error(`Public reading answer leaked: ${item.slug}`);
  }
  return item as unknown as ReaderPassage;
}

export function validateReadingDashboard(raw: unknown): ReadingDashboardData {
  return z.object({
    level: z.enum(["N5", "N4", "N3", "N2", "N1"]),
    library: z.array(z.object({ slug: z.string(), title: z.string(), status: z.string() }).passthrough()),
    totals: z.object({ passages: z.number(), drafts: z.number(), read: z.number() }),
  }).passthrough().parse(raw) as unknown as ReadingDashboardData;
}

export const firestoreReaderPassage = requestCache(async (slug: string): Promise<ReaderPassage | null> => {
  if (!/^[a-z0-9-]{1,200}$/.test(slug)) return null;
  const raw = await read(`items/${encodeURIComponent(slug)}`);
  return raw ? validateReadingPassage(raw) : null;
});

export async function firestoreReadingDashboard(level: JlptLevel): Promise<ReadingDashboardData> {
  const raw = await read(`dashboards/${level}`);
  if (!raw) throw new Error(`Reading dashboard ${level} is missing`);
  const dashboard = validateReadingDashboard(raw);
  if (dashboard.level !== level) throw new Error(`Reading dashboard level mismatch: ${level}`);
  return dashboard;
}
