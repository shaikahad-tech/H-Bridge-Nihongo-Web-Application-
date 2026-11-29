import { afterEach, expect, it, vi } from "vitest";
import { getFirestoreListening, listFirestoreListening } from "./listening-catalog";

afterEach(() => { vi.unstubAllGlobals(); delete process.env.FIREBASE_PROJECT_ID; });
const wrap = (payload: unknown) => ({ fields: { payload: { stringValue: JSON.stringify(payload) } } });

it("filters the published list by level", async () => {
  process.env.FIREBASE_PROJECT_ID = "test-project";
  const make = (slug: string, jlpt: "N5" | "N1") => ({ slug, title: slug, titleJa: slug, summary: null, jlpt, listeningType: "課題理解", minutes: 2, lines: 1 });
  vi.stubGlobal("fetch", vi.fn(async () => new Response(JSON.stringify(wrap([make("first", "N5"), make("second", "N1")])))));
  expect((await listFirestoreListening("N5")).map((item) => item.slug)).toEqual(["first"]);
});

it("returns lesson choices without an answer index", async () => {
  process.env.FIREBASE_PROJECT_ID = "test-project";
  const lesson = {
    slug: "first", title: "First", titleJa: "最初", summary: null, jlpt: "N5", listeningType: "課題理解", minutes: 2, lines: 1,
    situation: null, script: [{ speaker: "A", furigana: "こんにちは", english: "Hello" }],
    questions: [{ prompt: "What?", promptFurigana: null, promptEn: null, options: [
      { key: 0, text: "A", furigana: null, gloss: null }, { key: 1, text: "B", furigana: null, gloss: null },
    ] }], last: null, prev: null, next: null,
  };
  vi.stubGlobal("fetch", vi.fn(async () => new Response(JSON.stringify(wrap(lesson)))));
  const result = await getFirestoreListening("first", "learner-1");
  expect(result?.questions[0]?.options.map((option) => option.key).sort()).toEqual([0, 1]);
  expect(JSON.stringify(result)).not.toContain("answerIndex");
});
