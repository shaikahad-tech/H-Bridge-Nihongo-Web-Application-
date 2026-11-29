import { describe, expect, it } from "vitest";
import { readingVisibility } from "./visibility";

const signed = { status: "PUBLISHED", reviewedBy: "A. Editor", reviewedAt: new Date("2026-10-08") };

describe("reading visibility", () => {
  it("publishes only what a named editor signed off", () => {
    expect(readingVisibility(signed, false)).toEqual({ listed: true, practisable: true, mockEligible: true, reviewed: true, banner: "none" });
    // PUBLISHED without a reviewer is not a sign-off.
    expect(readingVisibility({ status: "PUBLISHED", reviewedBy: null, reviewedAt: null }, false).reviewed).toBe(false);
    expect(readingVisibility({ status: "PUBLISHED", reviewedBy: "  ", reviewedAt: new Date() }, false).reviewed).toBe(false);
  });

  it("lets learners practise drafts with a label, but keeps them out of mocks", () => {
    expect(readingVisibility({ status: "IN_REVIEW" }, false)).toEqual({ listed: true, practisable: true, mockEligible: false, reviewed: false, banner: "draft" });
  });

  it("lets an editor preview drafts in mocks", () => {
    expect(readingVisibility({ status: "IN_REVIEW" }, true).mockEligible).toBe(true);
    expect(readingVisibility({ status: "IN_REVIEW" }, true).reviewed).toBe(false);
  });

  it("hides archived and deleted passages", () => {
    expect(readingVisibility({ ...signed, status: "ARCHIVED" }, true).listed).toBe(false);
    expect(readingVisibility({ ...signed, deletedAt: new Date() }, true).practisable).toBe(false);
  });
});
