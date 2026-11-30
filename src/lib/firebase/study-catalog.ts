import { requestCache } from "@/lib/request-cache";
import { createHash } from "node:crypto";
import { getFirestore } from "firebase-admin/firestore";
import { z } from "zod";
import type { CourseSummary, LessonDetail } from "@/lib/content/curriculum";
import { getFirebaseAdminApp } from "./admin";

const db = () => getFirestore(getFirebaseAdminApp());
const root = () => db().collection("catalogPrivate").doc("study");
const hash = (value: string) => createHash("sha256").update(value).digest("hex");

async function read(path: "all" | "refs" | { course: string; lesson: string }) {
  const ref = typeof path === "string" ? root().collection("summaries").doc(path)
    : root().collection("lessons").doc(hash(`${path.course}\0${path.lesson}`));
  const snapshot = await ref.get();
  if (!snapshot.exists) return null;
  const envelope = z.object({ payload: z.string(), hash: z.string() }).parse(snapshot.data());
  if (hash(envelope.payload) !== envelope.hash) throw new Error(`Study catalogue integrity check failed: ${ref.path}`);
  return JSON.parse(envelope.payload) as unknown;
}

export const readStudySummary = requestCache(async (): Promise<CourseSummary[]> => {
  const raw = await read("all");
  if (!raw) throw new Error("Study catalogue summary is missing");
  return z.array(z.object({ id: z.string(), slug: z.string(), title: z.string(),
    description: z.string().nullable(), level: z.enum(["N5", "N4", "N3", "N2", "N1"]).nullable(),
    units: z.array(z.object({ id: z.string(), slug: z.string(), title: z.string(), summary: z.string().nullable(),
      lessons: z.array(z.object({ id: z.string(), slug: z.string(), title: z.string(), objective: z.string().nullable(),
        kind: z.string(), estMinutes: z.number(), taught: z.number().int(), started: z.number().int(), mastered: z.number().int() })) }))
  })).parse(raw) as CourseSummary[];
});

export const readStudyRefs = requestCache(async (): Promise<Record<string, string[]>> => {
  const raw = await read("refs");
  if (!raw) throw new Error("Study lesson reference index is missing");
  return z.record(z.string(), z.array(z.string())).parse(raw);
});

export const readStudyLesson = requestCache(async (course: string, lesson: string): Promise<LessonDetail | null> => {
  if (!/^[a-z0-9-]{1,200}$/.test(course) || !/^[a-z0-9-]{1,200}$/.test(lesson)) return null;
  const raw = await read({ course, lesson });
  if (!raw) return null;
  const value = z.object({ id: z.string(), slug: z.string(), courseSlug: z.string(),
    title: z.string(), blocks: z.array(z.object({ kind: z.string() }).passthrough()),
  }).passthrough().parse(raw);
  if (value.courseSlug !== course || value.slug !== lesson) throw new Error("Study lesson path mismatch");
  return value as unknown as LessonDetail;
});
