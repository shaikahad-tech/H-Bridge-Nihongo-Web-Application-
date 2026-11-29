import { describe, expect, it } from "vitest";
import { grammarItemRef, planReview } from "./review-plan";

describe("add to review — idempotent", () => {
  it("creates a card the first time", () => {
    expect(planReview(null, "add")).toEqual({ op: "create", suspended: false });
  });
  it("adding again is a no-op that keeps the card's history", () => {
    expect(planReview({ id: "c1", suspended: false }, "add")).toEqual({ op: "noop", id: "c1" });
  });
  it("re-adding a skipped point resumes the same card", () => {
    expect(planReview({ id: "c1", suspended: true }, "add")).toEqual({ op: "update", id: "c1", suspended: false, resetDue: true });
  });
});

describe("skip and remove", () => {
  it("a deliberate skip is recorded as a suspended card", () => {
    expect(planReview(null, "skip")).toEqual({ op: "create", suspended: true });
  });
  it("skipping twice is a no-op", () => {
    expect(planReview({ id: "c1", suspended: true }, "skip")).toEqual({ op: "noop", id: "c1" });
  });
  it("removing suspends rather than deletes, so history survives", () => {
    expect(planReview({ id: "c1", suspended: false }, "remove")).toEqual({ op: "update", id: "c1", suspended: true, resetDue: false });
  });
  it("removing something never added does nothing", () => {
    expect(planReview(null, "remove")).toEqual({ op: "noop", id: null });
  });
});

describe("item reference", () => {
  it("matches the shared SRS key format", () => {
    expect(grammarItemRef(42)).toBe("grammar:42");
  });
});
