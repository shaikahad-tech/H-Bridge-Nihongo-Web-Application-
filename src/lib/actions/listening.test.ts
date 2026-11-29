import { beforeEach, describe, expect, it, vi } from "vitest";

const state = vi.hoisted(() => ({
  uid: "learner-1" as string | null,
  saved: new Map<string, unknown>(),
}));

vi.mock("next/cache", () => ({ revalidatePath: () => {} }));
vi.mock("@/lib/firebase/session", () => ({ getCurrentFirebaseUid: async () => state.uid }));
vi.mock("@/lib/firebase/listening-catalog", () => ({
  firestoreListeningKey: async (slug: string) => slug === "sample" ? [{
    prompt: "何を買いますか。", choices: ["水", "パン"], answerIndex: 1, explain: "パンです。",
  }] : null,
}));
vi.mock("@/lib/firebase/listening-attempts", () => ({
  saveListeningAttempt: async (attempt: { clientKey: string }) => {
    const saved = state.saved.get(attempt.clientKey);
    if (saved) return saved;
    state.saved.set(attempt.clientKey, attempt);
    return attempt;
  },
}));

import { submitListeningAttempt } from "./listening";

const input = { slug: "sample", clientKey: "attempt-123", startedAt: Date.now() - 5000, seconds: 5, answers: [1] };

describe("listening submission", () => {
  beforeEach(() => { state.uid = "learner-1"; state.saved.clear(); });

  it("requires a signed-in learner and validates the stored answer shape", async () => {
    state.uid = null;
    expect(await submitListeningAttempt(input)).toEqual({ ok: false, error: "unauthenticated" });
    state.uid = "learner-1";
    expect(await submitListeningAttempt({ ...input, answers: [2] })).toEqual({ ok: false, error: "invalid-response" });
    expect(await submitListeningAttempt({ ...input, answers: [1, 0] })).toEqual({ ok: false, error: "invalid-response" });
    expect(state.saved.size).toBe(0);
  });

  it("grades against the server key and keeps the first result on retry", async () => {
    const first = await submitListeningAttempt({ ...input, answers: [0] });
    expect(first).toEqual({ ok: true, grade: { correct: 0, total: 1, questions: [
      { chosen: 0, answer: 1, isCorrect: false, explain: "パンです。" },
    ] } });
    expect(await submitListeningAttempt({ ...input, answers: [1] })).toEqual(first);
    expect(state.saved.size).toBe(1);
  });
});
