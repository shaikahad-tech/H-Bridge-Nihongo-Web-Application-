import { afterEach, expect, it, vi } from "vitest";
import { listFirestoreVocabulary, validateVocabularyDetail } from "./vocabulary-catalog";

afterEach(() => { vi.unstubAllGlobals(); delete process.env.FIREBASE_PROJECT_ID; });

it("filters levelled words with the existing word, reading, and exact-meaning search rules", async () => {
  process.env.FIREBASE_PROJECT_ID = "test-project";
  const rows = [
    { id: 1, word: "学校", reading: "がっこう", jlpt: "N5", frequency: 10, meanings: ["school"], pos: ["NOUN"] },
    { id: 2, word: "学生", reading: "がくせい", jlpt: "N5", frequency: 11, meanings: ["student"], pos: ["NOUN"] },
  ];
  vi.stubGlobal("fetch", vi.fn(async () => new Response(JSON.stringify({ fields: { payload: { stringValue: JSON.stringify(rows) } } }))));
  expect((await listFirestoreVocabulary({ level: "N5", search: "学校" })).items.map((row) => row.id)).toEqual([1]);
  expect((await listFirestoreVocabulary({ level: "N5", search: "school" })).items.map((row) => row.id)).toEqual([1]);
  expect((await listFirestoreVocabulary({ level: "N5", search: "sch" })).items).toEqual([]);
});

it("searches the complete published dictionary without a database request", async () => {
  const fetchSpy = vi.fn();
  vi.stubGlobal("fetch", fetchSpy);
  const result = await listFirestoreVocabulary({ search: "school", take: 5 });
  expect(result.total).toBeGreaterThan(0);
  expect(result.items).toHaveLength(5);
  expect(result.items.every((item) => item.meanings.includes("school"))).toBe(true);
  expect(fetchSpy).not.toHaveBeenCalled();
});

it("rejects malformed published details", () => {
  expect(() => validateVocabularyDetail({ id: 1, word: "学校" })).toThrow();
});
