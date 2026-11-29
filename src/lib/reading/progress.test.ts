import { describe, expect, it } from "vitest";
import { formatProgress, median, nextAction, weakFormats, weakTypes, type AnswerFact, type AttemptFact } from "./progress";

const at = (d: number) => new Date(Date.UTC(2026, 9, d));
const attempt = (o: Partial<AttemptFact> & Pick<AttemptFact, "passageId" | "format">): AttemptFact => ({
  id: `${o.passageId}-${o.finishedAt?.getTime() ?? 0}`,
  finishedAt: at(1),
  seconds: 300,
  chars: 350,
  correct: 3,
  total: 3,
  ...o,
});

describe("reading progress", () => {
  it("uses each passage's latest attempt for accuracy and recent attempts for speed", () => {
    const attempts = [
      attempt({ passageId: "a", format: "mid", correct: 0, finishedAt: at(1) }),
      attempt({ passageId: "a", format: "mid", correct: 3, finishedAt: at(2), seconds: 420 }),
      attempt({ passageId: "b", format: "mid", correct: 1, finishedAt: at(3), seconds: 350 }),
    ];
    const [mid] = formatProgress({ short: 4, mid: 2, long: 0, integrated: 0, thematic: 0, info: 1 }, attempts).filter((p) => p.format === "mid");
    expect(mid).toMatchObject({ available: 2, done: 2, answered: 6 });
    expect(mid!.accuracy).toBeCloseTo(4 / 6);
    // speeds 70, 50, 60 字/分 → median 60
    expect(mid!.medianCpm).toBe(60);
  });

  it("lists formats with no passages only when they have attempts", () => {
    const rows = formatProgress({ short: 2, mid: 1, long: 0, integrated: 0, thematic: 0, info: 1 }, []);
    expect(rows.map((r) => r.format)).toEqual(["short", "mid", "info"]);
    expect(rows[0]).toMatchObject({ done: 0, accuracy: null, medianCpm: null });
  });

  it("hides weak formats until there is enough evidence", () => {
    const few = formatProgress({ short: 4, mid: 2, long: 1, integrated: 0, thematic: 0, info: 1 }, [
      attempt({ passageId: "a", format: "long", correct: 0, total: 4 }),
    ]);
    expect(weakFormats(few)).toEqual([]);
    const enough = formatProgress({ short: 4, mid: 2, long: 2, integrated: 0, thematic: 0, info: 1 }, [
      attempt({ passageId: "a", format: "long", correct: 1, total: 4 }),
      attempt({ passageId: "b", format: "long", correct: 2, total: 4 }),
      attempt({ passageId: "c", format: "mid", correct: 3, total: 3 }),
      attempt({ passageId: "d", format: "mid", correct: 3, total: 3 }),
    ]);
    expect(weakFormats(enough).map((w) => w.format)).toEqual(["long"]);
  });

  it("finds question types missed within a format, by latest answer", () => {
    const ans = (questionId: string, type: AnswerFact["type"], correct: boolean, d = 1): AnswerFact => ({
      attemptId: "x",
      passageId: "p",
      questionId,
      format: "mid",
      type,
      correct,
      at: at(d),
    });
    const w = weakTypes([ans("1", "reason", false), ans("2", "reason", false), ans("3", "reason", true), ans("4", "reference", false), ans("1", "reason", true, 2)]);
    // q1 was answered right later, so reason is 2/3 = 67% (< 70%) with 3 answers; reference has only 1 answer.
    expect(w).toEqual([{ format: "mid", type: "reason", answered: 3, accuracy: 2 / 3 }]);
  });

  it("computes the median", () => {
    expect(median([])).toBeNull();
    expect(median([3, 1, 2])).toBe(2);
    expect(median([1, 2, 3, 4])).toBe(3);
  });

  it("reserves available mock texts until their mock has been taken", () => {
    const input = {
      ladder: [{ id: "held", slug: "held", format: "short" as const, mockSet: 1 }],
      attempted: new Set<string>(), openMock: null, weak: [],
      mocksAvailable: [1], mocksTaken: new Set<number>(), missed: [],
    };
    expect(nextAction(input)).toEqual({ kind: "mock", set: 1 });
    expect(nextAction({ ...input, mocksTaken: new Set([1]) }).kind).toBe("read");
    expect(nextAction({ ...input, mocksAvailable: [] }).kind).toBe("read");
  });

  it("picks one next action", () => {
    const ladder = [
      { id: "s1", slug: "n3-short-01", format: "short" as const },
      { id: "m1", slug: "n3-mid-01", format: "mid" as const },
      { id: "m2", slug: "n3-mid-02", format: "mid" as const },
    ];
    const base = { ladder, attempted: new Set<string>(), openMock: null, weak: [], mocksAvailable: [1], mocksTaken: new Set<number>(), missed: [] };
    expect(nextAction({ ...base, openMock: { id: "mk", set: 1 } })).toEqual({ kind: "resume-mock", mockId: "mk", set: 1 });
    expect(nextAction({ ...base, attempted: new Set(["s1", "m1"]) })).toEqual({ kind: "read", slug: "n3-mid-02", format: "mid", position: 2, ofFormat: 2 });
    const all = new Set(["s1", "m1", "m2"]);
    expect(nextAction({ ...base, attempted: all })).toEqual({ kind: "mock", set: 1 });
    expect(nextAction({ ...base, attempted: all, mocksTaken: new Set([1]), missed: ["n3-mid-01"] })).toEqual({ kind: "review", slug: "n3-mid-01" });
    expect(nextAction({ ...base, attempted: all, mocksTaken: new Set([1]) })).toEqual({ kind: "done" });
  });
});
