import { describe, expect, it } from "vitest";
import { speakingVisibility } from "./visibility";

const signed = { status: "PUBLISHED", reviewedBy: "A. Editor", reviewedAt: new Date("2026-10-14") };

describe("speaking visibility", () => {
  it("publishes only what a named editor signed off", () => {
    expect(speakingVisibility(signed, false)).toEqual({ listed: true, practisable: true, counts: true, reviewed: true, banner: "none" });
    expect(speakingVisibility({ status: "PUBLISHED", reviewedBy: null, reviewedAt: null }, false).reviewed).toBe(false);
    expect(speakingVisibility({ status: "PUBLISHED", reviewedBy: " ", reviewedAt: new Date() }, false).reviewed).toBe(false);
  });

  it("lets learners practise drafts with a label; drafts do not count towards Can-do coverage", () => {
    expect(speakingVisibility({ status: "IN_REVIEW" }, false)).toEqual({ listed: true, practisable: true, counts: false, reviewed: false, banner: "draft" });
  });

  it("counts drafts only with the preview flag, still labelled", () => {
    expect(speakingVisibility({ status: "IN_REVIEW" }, true)).toMatchObject({ counts: true, reviewed: false, banner: "draft" });
  });

  it("hides archived and deleted items", () => {
    expect(speakingVisibility({ ...signed, status: "ARCHIVED" }, true).listed).toBe(false);
    expect(speakingVisibility({ ...signed, deletedAt: new Date() }, true).practisable).toBe(false);
  });
});
