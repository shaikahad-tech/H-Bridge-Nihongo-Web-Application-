import { beforeEach, expect, it, vi } from "vitest";
import { listListeningAttempts, saveListeningAttempt } from "./listening-attempts";
import { currentFirebaseSession } from "./session";

const fake = vi.hoisted(() => ({
  store: new Map<string, unknown>(),
  userPaths: [] as string[],
}));
vi.mock("./session", () => ({
  currentFirebaseSession: vi.fn(async () => ({ identity: { sub: "learner-1" } })),
}));
vi.mock("./admin", () => ({ getFirebaseAdminApp: vi.fn(() => ({})) }));
vi.mock("firebase-admin/firestore", () => ({
  getFirestore: () => ({
    collection: () => ({ doc: (uid: string) => {
      fake.userPaths.push(uid);
      return { collection: () => ({
        doc: (id: string) => ({
          create: async (value: unknown) => {
            if (fake.store.has(id)) throw Object.assign(new Error("already exists"), { code: 6 });
            fake.store.set(id, value);
          },
          get: async () => ({ exists: fake.store.has(id), data: () => fake.store.get(id) }),
        }),
        get: async () => ({ docs: [...fake.store.values()].map((value) => ({ data: () => value })) }),
      }) };
    } }),
  }),
}));

const grade = { correct: 1, total: 1, questions: [{ chosen: 0, answer: 0, isCorrect: true, explain: null }] };
const attempt = { slug: "n5-01", clientKey: "repeat-key", createdAt: "2026-11-24T00:00:00.000Z", seconds: 20, grade };
beforeEach(() => { fake.store.clear(); fake.userPaths.length = 0; });

it("saves once and returns the original grade when a request is retried", async () => {
  expect((await saveListeningAttempt(attempt)).grade.correct).toBe(1);
  expect((await saveListeningAttempt({ ...attempt, grade: { ...grade, correct: 0 } })).grade.correct).toBe(1);
  expect(fake.store.size).toBe(1);
  expect(fake.userPaths).toEqual(["learner-1", "learner-1"]);
});

it("rejects reuse of an attempt key for a different lesson", async () => {
  await saveListeningAttempt(attempt);
  await expect(saveListeningAttempt({ ...attempt, slug: "n5-02" })).rejects.toThrow("another lesson");
  expect(fake.store.size).toBe(1);
});

it("reads only through the authenticated learner's collection", async () => {
  await saveListeningAttempt(attempt);
  expect((await listListeningAttempts()).map((item) => item.slug)).toEqual(["n5-01"]);
  expect(fake.userPaths).toEqual(["learner-1", "learner-1"]);
});

it("rejects a write without a verified learner session", async () => {
  vi.mocked(currentFirebaseSession).mockResolvedValueOnce(null);
  await expect(saveListeningAttempt(attempt)).rejects.toThrow("No learner is signed in");
  expect(fake.store.size).toBe(0);
  expect(fake.userPaths).toEqual([]);
});
