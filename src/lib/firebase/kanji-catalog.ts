import { z } from "zod";
import type { KanjiCounts, ListKanjiParams } from "@/lib/content/queries";
import type { KanjiDetail, KanjiSummary } from "@/lib/types";

const level = z.enum(["N5", "N4", "N3", "N2", "N1"]);
const summary = z.object({
  id: z.number().int(),
  literal: z.string().min(1),
  jlpt: level.nullable(),
  grade: z.number().int().nullable(),
  strokeCount: z.number().int(),
  meanings: z.array(z.string()),
  primaryOn: z.string().nullable(),
  primaryKun: z.string().nullable(),
  mastery: z.number().min(0).max(1).optional(),
});
const detail = summary.extend({
  frequency: z.number().int().nullable(),
  mnemonic: z.string().nullable(),
  strokeData: z.object({ strokes: z.array(z.string()), viewBox: z.number().optional() }).nullable(),
  readings: z.array(z.object({ kind: z.enum(["ON", "KUN", "NANORI"]), reading: z.string(), isPrimary: z.boolean() })),
  radicals: z.array(z.object({ literal: z.string(), meaning: z.string(), isPrimary: z.boolean() })),
  compounds: z.array(z.object({ word: z.string(), reading: z.string(), meanings: z.array(z.string()), jlpt: level.nullable() })),
  similar: z.array(z.object({ literal: z.string(), reason: z.string().nullable(), meanings: z.array(z.string()) })),
  examples: z.array(z.object({ japanese: z.string(), furigana: z.string().nullable(), english: z.string() })),
});
const counts = z.object({
  N5: z.number().int(), N4: z.number().int(), N3: z.number().int(), N2: z.number().int(), N1: z.number().int(),
  total: z.number().int(), study: z.number().int(), jlptTotal: z.number().int(),
  grades: z.record(z.string(), z.number().int()), kyoiku: z.number().int(), secondary: z.number().int(),
});
const metadata = z.object({ counts, revision: z.string().length(64), publishedAt: z.string() });
const pageCache = new Map<string, { expiresAt: number; value: Promise<unknown> }>();

function cachedDocument<T>(path: string, schema: z.ZodType<T>): Promise<T | null> {
  const cached = pageCache.get(path);
  if (cached && cached.expiresAt > Date.now()) return cached.value as Promise<T | null>;
  const value = readDocument(path, schema).catch((error) => {
    pageCache.delete(path);
    throw error;
  });
  pageCache.set(path, { expiresAt: Date.now() + 3_600_000, value });
  return value;
}

async function readDocument<T>(path: string, schema: z.ZodType<T>): Promise<T | null> {
  const projectId = process.env.FIREBASE_PROJECT_ID;
  if (!projectId) throw new Error("Firebase project is not configured");
  const response = await fetch(
    `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(projectId)}/databases/(default)/documents/catalog/kanji${path}`,
    { next: { revalidate: 3600 } },
  );
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`Firestore kanji read failed: ${response.status}`);
  const envelope = z.object({ fields: z.object({ payload: z.object({ stringValue: z.string() }) }) }).parse(await response.json());
  return schema.parse(JSON.parse(envelope.fields.payload.stringValue));
}

export async function getFirestoreKanjiPage(params: ListKanjiParams): Promise<{
  list: KanjiSummary[]; count: number; counts: KanjiCounts;
}> {
  const listName = params.level ?? "study";
  const [meta, items] = await Promise.all([
    cachedDocument("", metadata),
    cachedDocument(`/levels/${listName}`, z.array(summary)),
  ]);
  if (!meta || !items) throw new Error("Published kanji catalogue is incomplete");
  const expected = params.level ? meta.counts[params.level] : meta.counts.study;
  if (items.length !== expected) throw new Error(`Published kanji count mismatch: ${listName}`);
  const filtered = params.grade ? items.filter((item) => item.grade === params.grade) : items;
  const searched = params.search ? filtered.filter((item) =>
    item.literal.includes(params.search!) || item.meanings.some((meaning) => meaning.includes(params.search!)),
  ) : filtered;
  const skip = Math.max(0, params.skip ?? 0);
  const take = Math.max(0, params.take ?? 60);
  return { list: searched.slice(skip, skip + take), count: searched.length, counts: meta.counts };
}

export async function getFirestoreKanjiDetail(literal: string): Promise<KanjiDetail | null> {
  return readDocument(`/items/${encodeURIComponent(literal)}`, detail);
}
