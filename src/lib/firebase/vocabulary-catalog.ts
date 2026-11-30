import { publicCatalog } from "./public-catalog-cache";
import { z } from "zod";
import { readFile } from "node:fs/promises";
import { promisify } from "node:util";
import { join } from "node:path";
import { gunzip } from "node:zlib";
import type { JlptLevel } from "@/lib/types";

const level = z.enum(["N5", "N4", "N3", "N2", "N1"]);
const levels: JlptLevel[] = ["N5", "N4", "N3", "N2", "N1"];
const SHARD_SIZE = 100;
const summary = z.object({
  id: z.number().int(), word: z.string(), reading: z.string(), jlpt: level.nullable(),
  frequency: z.number().int().nullable(), meanings: z.array(z.string()), pos: z.array(z.string()),
});
const detail = summary.extend({
  altReadings: z.array(z.string()), jlptSources: z.record(z.string(), z.string()).nullable(),
  jlptConflict: z.boolean(), needsReview: z.boolean(), pitchAccent: z.number().int().nullable(),
  audioUrl: z.string().nullable(), usageNotes: z.string().nullable(), source: z.array(z.string()),
  mastery: z.number().optional(),
  review: z.object({ id: z.string(), status: z.string(), dueAt: z.string(), suspended: z.boolean() }).nullable(),
  kanji: z.array(z.object({ literal: z.string(), meanings: z.array(z.string()), jlpt: level.nullable() })),
  sentences: z.array(z.object({ japanese: z.string(), furigana: z.string().nullable(), english: z.string(), audioUrl: z.string().nullable() })),
  collocations: z.array(z.object({ id: z.number().int(), word: z.string(), reading: z.string(), meanings: z.array(z.string()), jlpt: level.nullable(), note: z.string().nullable() })),
  tags: z.array(z.object({ label: z.string(), kind: z.string() })),
});
export type FirestoreVocabularyDetail = z.infer<typeof detail>;
const counts = z.object({ N5: z.number().int(), N4: z.number().int(), N3: z.number().int(), N2: z.number().int(), N1: z.number().int(), total: z.number().int(), tagged: z.number().int() });
export type VocabularySummary = z.infer<typeof summary>;
export type VocabularyCounts = z.infer<typeof counts>;
export function validateVocabularyList(raw: unknown) { return z.array(summary).parse(raw); }
export function validateVocabularyDetail(raw: unknown): FirestoreVocabularyDetail { return detail.parse(raw); }
export function validateVocabularyCounts(raw: unknown) { return counts.parse(raw); }

const decompress = promisify(gunzip);
let dictionaryIndex: Promise<VocabularySummary[]> | undefined;
function fullDictionaryIndex() {
  dictionaryIndex ??= readFile(join(process.cwd(), "data/vocabulary-search.json.gz"))
    .then(bytes => decompress(bytes))
    .then(bytes => validateVocabularyList(JSON.parse(bytes.toString("utf8"))))
    .catch(error => { dictionaryIndex = undefined; throw error; });
  return dictionaryIndex;
}

async function read(path: string): Promise<unknown | null> {
  return publicCatalog("vocabulary:" + path, async () => {
    const project = process.env.FIREBASE_PROJECT_ID;
    if (!project) throw new Error("Firebase project is not configured");
    const response = await fetch(`https://firestore.googleapis.com/v1/projects/${encodeURIComponent(project)}/databases/(default)/documents/catalog/vocabulary${path ? `/${path}` : ""}`, { next: { revalidate: 3600 } });
    if (response.status === 404) return null;
    if (!response.ok) throw new Error(`Firestore vocabulary read failed: ${response.status}`);
    const envelope = z.object({ fields: z.object({ payload: z.object({ stringValue: z.string() }) }) }).parse(await response.json());
    return JSON.parse(envelope.fields.payload.stringValue) as unknown;
  });
}

export async function getFirestoreVocabularyCounts(): Promise<VocabularyCounts> {
  const raw = await read("");
  if (!raw) throw new Error("Vocabulary catalogue metadata is missing");
  return validateVocabularyCounts(raw);
}

export async function listFirestoreVocabulary(params: { level?: JlptLevel; search?: string; take?: number; skip?: number; tagged?: boolean } = {}) {
  if (!params.level && !params.tagged) {
    const q = params.search?.trim();
    const dictionary = await fullDictionaryIndex();
    const filtered = q ? dictionary.filter((item) =>
      item.word.includes(q) || item.reading.includes(q) || item.meanings.includes(q.toLowerCase()),
    ) : dictionary;
    const skip = Math.max(0, params.skip ?? 0);
    const take = Math.max(0, params.take ?? 60);
    return { total: filtered.length, items: filtered.slice(skip, skip + take) };
  }
  const selected = params.level ? [params.level] : levels;
  const lists = await Promise.all(selected.map(async (item) => {
    const raw = await read(`levels/${item}`);
    if (!raw) throw new Error(`Vocabulary list ${item} is missing`);
    return validateVocabularyList(raw);
  }));
  const all = lists.flat();
  const q = params.search?.trim();
  const filtered = q ? all.filter((item) =>
    item.word.includes(q) || item.reading.includes(q) || item.meanings.includes(q.toLowerCase()),
  ) : all;
  const skip = Math.max(0, params.skip ?? 0);
  const take = Math.max(0, params.take ?? 60);
  return { total: filtered.length, items: filtered.slice(skip, skip + take) };
}

export async function getFirestoreVocabularyDetail(id: number): Promise<FirestoreVocabularyDetail | null> {
  if (!Number.isSafeInteger(id) || id < 1) return null;
  const raw = await read(`items/${id}`);
  if (raw) return validateVocabularyDetail(raw);
  const bucket = Math.floor(id / SHARD_SIZE);
  const shard = await read(`untagged/${bucket}`);
  if (!shard) return null;
  return z.array(detail).parse(shard).find((item) => item.id === id) ?? null;
}
