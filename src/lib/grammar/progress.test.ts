import { describe, expect, it } from "vitest";
import {
  checkPassed,
  diagnosticResult,
  nextAction,
  pointComplete,
  pointState,
  RETAINED_INTERVAL_DAYS,
  weakAreas,
  type PointEvidence,
  type TrackStatus,
} from "./progress";

const avail = { recognition: 2, "guided-production": 1, contrast: 1 };
const ev = (attempts: PointEvidence["attempts"], review: PointEvidence["review"] = null): PointEvidence => ({
  attempts,
  available: avail,
  review,
});
const a = (exerciseId: string, stage: "recognition" | "guided-production" | "contrast", isCorrect = true) => ({
  exerciseId,
  stage,
  isCorrect,
});
const passed = [a("r1", "recognition"), a("r2", "recognition"), a("g1", "guided-production"), a("c1", "contrast")];

describe("progress state", () => {
  it("not started without evidence — a page visit is not progress", () => {
    expect(pointState(ev([]))).toBe("not-started");
  });
  it("learning while the check is incomplete", () => {
    expect(pointState(ev([a("r1", "recognition")]))).toBe("learning");
    expect(pointState(ev([a("r1", "recognition", false)]))).toBe("learning");
  });
  it("recognition alone is not enough — guided production is required", () => {
    expect(checkPassed(ev([a("r1", "recognition"), a("r2", "recognition"), a("c1", "contrast")]))).toBe(false);
  });
  it("the same item answered twice counts once", () => {
    expect(checkPassed(ev([a("r1", "recognition"), a("r1", "recognition"), a("g1", "guided-production"), a("c1", "contrast")]))).toBe(false);
  });
  it("a point with a contrast needs the contrast answered", () => {
    expect(checkPassed(ev(passed.slice(0, 3)))).toBe(false);
    expect(checkPassed(ev(passed))).toBe(true);
  });
  it("ready to review once the check passes", () => {
    expect(pointState(ev(passed))).toBe("ready-to-review");
  });
  it("retained once the SRS interval reaches 21 days", () => {
    expect(pointState(ev(passed, { suspended: false, intervalDays: RETAINED_INTERVAL_DAYS }))).toBe("retained");
    expect(pointState(ev(passed, { suspended: false, intervalDays: 4 }))).toBe("ready-to-review");
  });
  it("a skipped (suspended) card is never retained", () => {
    expect(pointState(ev(passed, { suspended: true, intervalDays: 60 }))).toBe("ready-to-review");
  });
  it("a point with no practice items can never pass", () => {
    expect(checkPassed({ attempts: [], available: { recognition: 0, "guided-production": 0, contrast: 0 }, review: null })).toBe(false);
  });
});

describe("completion requires the check AND a review decision", () => {
  it("passing the check alone does not complete the point", () => {
    expect(pointComplete(ev(passed))).toBe(false);
  });
  it("adding to review completes it", () => {
    expect(pointComplete(ev(passed, { suspended: false, intervalDays: 0 }))).toBe(true);
  });
  it("deliberately skipping review also completes it", () => {
    expect(pointComplete(ev(passed, { suspended: true, intervalDays: 0 }))).toBe(true);
  });
  it("adding to review without passing the check does not complete it", () => {
    expect(pointComplete(ev([], { suspended: false, intervalDays: 0 }))).toBe(false);
  });
});

describe("resume card", () => {
  const track = (states: [string, boolean, string][]): TrackStatus => ({
    slug: "t1",
    title: "Sentence frame",
    lessons: [{ slug: "l1", title: "Topic and copula", estMinutes: 10, points: states.map(([slug, complete, state]) => ({ slug, title: slug, complete, state: state as never })) }],
  });
  it("due reviews come first", () => {
    expect(nextAction(3, [track([["wa", false, "not-started"]])])).toEqual({ kind: "review", count: 3 });
  });
  it("starts the first lesson for a new learner", () => {
    expect(nextAction(0, [track([["wa", false, "not-started"]])])).toMatchObject({ kind: "start", lesson: "l1" });
  });
  it("continues at the first unfinished point", () => {
    expect(nextAction(0, [track([["wa", true, "ready-to-review"], ["ga", false, "learning"]])])).toMatchObject({ kind: "continue", point: "ga" });
  });
  it("reports a finished level", () => {
    expect(nextAction(0, [track([["wa", true, "retained"]])])).toEqual({ kind: "level-complete" });
  });
  it("has nothing to offer when no tracks exist", () => {
    expect(nextAction(0, [])).toEqual({ kind: "none" });
  });
});

describe("weak areas", () => {
  it("stays hidden until there is enough evidence", () => {
    expect(weakAreas([{ slug: "wa", title: "は", attempts: [{ isCorrect: false, stage: "recognition" }] }])).toEqual([]);
  });
  it("returns at most three, weakest first, and flags missed contrasts", () => {
    const miss = (n: number, ok: number) => [
      ...Array.from({ length: n }, () => ({ isCorrect: false, stage: "contrast" as const })),
      ...Array.from({ length: ok }, () => ({ isCorrect: true, stage: "recognition" as const })),
    ];
    const w = weakAreas([
      { slug: "a", title: "a", attempts: miss(3, 1) },
      { slug: "b", title: "b", attempts: miss(2, 2) },
      { slug: "c", title: "c", attempts: miss(4, 0) },
      { slug: "d", title: "d", attempts: miss(3, 2) },
      { slug: "e", title: "e", attempts: miss(0, 5) },
    ]);
    // accuracies: c 0/4, a 1/4, d 2/5, b 2/4 — e (5/5) is not weak
    expect(w.map((x) => x.slug)).toEqual(["c", "a", "d"]);
    expect(w[0]!.missedContrast).toBe(true);
  });
});

describe("N5 exit diagnostic", () => {
  const items = (results: (boolean | null)[], critical: Record<number, string> = {}) =>
    results.map((isCorrect, i) => ({ exerciseId: `d${i}`, isCorrect, criticalKey: critical[i] ?? null }));
  it("passes at 80% with every critical contrast correct", () => {
    const r = diagnosticResult(items([...Array(16).fill(true), ...Array(4).fill(false)], { 0: "wa-ga" }), 80, 20);
    expect(r).toMatchObject({ percent: 80, passed: true, unresolved: [] });
  });
  it("fails on a missed critical contrast even above 80%", () => {
    const r = diagnosticResult(items([...Array(19).fill(true), false], { 19: "ni-de" }), 80, 20);
    expect(r.passed).toBe(false);
    expect(r.unresolved).toEqual(["ni-de"]);
  });
  it("is incomplete until every item is attempted", () => {
    expect(diagnosticResult(items([...Array(19).fill(true), null]), 80, 20).passed).toBe(false);
  });
});
