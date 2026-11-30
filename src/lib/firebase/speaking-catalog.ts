import { requestCache } from "@/lib/request-cache";
import { publicCatalog } from "./public-catalog-cache";
import { z } from "zod";
import type { JlptLevel } from "@/lib/types";
import type { SpeakingDashboardData, SpeakingItemView } from "@/lib/speaking/types";

const levels = z.enum(["N5", "N4", "N3", "N2", "N1"]);

async function read(path: string): Promise<unknown | null> {
  return publicCatalog("speaking:" + path, async () => {
    const project = process.env.FIREBASE_PROJECT_ID;
    if (!project) throw new Error("Firebase project is not configured");
    const response = await fetch(`https://firestore.googleapis.com/v1/projects/${encodeURIComponent(project)}/databases/(default)/documents/catalog/speaking/${path}`, { next: { revalidate: 3600 } });
    if (response.status === 404) return null;
    if (!response.ok) throw new Error(`Firestore speaking catalogue read failed: ${response.status}`);
    const envelope = z.object({ fields: z.object({ payload: z.object({ stringValue: z.string() }) }) }).parse(await response.json());
    return JSON.parse(envelope.fields.payload.stringValue) as unknown;
  });
}

export function validateSpeakingItem(raw: unknown): SpeakingItemView {
  const forbidden = new Set(["isCorrect", "correct", "correctId", "correctChoiceId", "answer", "answerId", "answerIndex", "feedback", "allChecks"]);
  function rejectKeys(value: unknown): void {
    if (!value || typeof value !== "object") return;
    for (const [key, child] of Object.entries(value)) {
      if (forbidden.has(key)) throw new Error(`Public speaking answer leaked: ${key}`);
      rejectKeys(child);
    }
  }
  rejectKeys(raw);
  const item = z.object({
    slug: z.string(), level: levels, kind: z.string(), title: z.string(),
    choices: z.array(z.object({ id: z.string(), text: z.string(), textExam: z.string(), plain: z.string(), gloss: z.string(), audioId: z.string() }).strict()),
    history: z.object({ attempts: z.literal(0), lastAt: z.null(), lastComfortable: z.null() }),
    inReview: z.literal(false),
  }).passthrough().parse(raw);
  return item as unknown as SpeakingItemView;
}

export function validateSpeakingDashboard(raw: unknown): SpeakingDashboardData {
  return z.object({ level: levels, kind: z.null(), library: z.array(z.object({ slug: z.string(), kind: z.string(), title: z.string() }).passthrough()), resume: z.object({ slug: z.string(), title: z.string(), kind: z.string() }).nullable() }).passthrough().parse(raw) as unknown as SpeakingDashboardData;
}

export const firestoreSpeakingItem = requestCache(async (slug: string): Promise<SpeakingItemView | null> => {
  if (!/^[a-z0-9-]{1,200}$/.test(slug)) return null;
  const raw = await read(`items/${encodeURIComponent(slug)}`);
  return raw ? validateSpeakingItem(raw) : null;
});

export async function firestoreSpeakingDashboard(level: JlptLevel): Promise<SpeakingDashboardData> {
  const raw = await read(`dashboards/${level}`);
  if (!raw) throw new Error(`Speaking dashboard ${level} is missing`);
  const dashboard = validateSpeakingDashboard(raw);
  if (dashboard.level !== level) throw new Error(`Speaking dashboard level mismatch: ${level}`);
  return dashboard;
}
