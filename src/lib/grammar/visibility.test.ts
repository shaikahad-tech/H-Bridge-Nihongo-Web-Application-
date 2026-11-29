import { describe, expect, it } from "vitest";
import { grammarVisibility, visibilityOf } from "./visibility";

const pack = (status: string, reviewed: boolean) => ({ status, packManaged: true, reviewed });

describe("grammarVisibility", () => {
  it("shows a signed-off pack point in full, with no label", () => {
    expect(grammarVisibility(pack("PUBLISHED", true), false)).toEqual({ listed: true, fullText: true, learnable: true, banner: "none" });
  });

  it("keeps an unreviewed, previously live pack point findable — essentials only, labelled", () => {
    expect(grammarVisibility(pack("PUBLISHED", false), false)).toEqual({ listed: true, fullText: false, learnable: false, banner: "draft" });
  });

  it("hides a new, unreviewed pack point outside preview", () => {
    expect(grammarVisibility(pack("IN_REVIEW", false), false)).toEqual({ listed: false, fullText: false, learnable: false, banner: "none" });
  });

  it("lets an editor preview every draft in full, labelled", () => {
    const preview = { listed: true, fullText: true, learnable: true, banner: "draft" };
    expect(grammarVisibility(pack("IN_REVIEW", false), true)).toEqual(preview);
    expect(grammarVisibility(pack("PUBLISHED", false), true)).toEqual(preview);
  });

  it("shows legacy reference content as before but never teaches it, even in preview", () => {
    const legacy = { status: "PUBLISHED", packManaged: false, reviewed: false };
    const expected = { listed: true, fullText: true, learnable: false, banner: "legacy" };
    expect(grammarVisibility(legacy, false)).toEqual(expected);
    expect(grammarVisibility(legacy, true)).toEqual(expected);
  });

  it("hides archived and soft-deleted records in every mode", () => {
    for (const preview of [false, true]) {
      expect(grammarVisibility(pack("ARCHIVED", true), preview).listed).toBe(false);
      expect(grammarVisibility({ ...pack("PUBLISHED", true), deletedAt: new Date() }, preview).listed).toBe(false);
    }
  });

  it("derives inputs from a row: content hash marks pack management, a named reviewer marks review", () => {
    const row = { status: "PUBLISHED", contentHash: "abc", reviewedBy: "Editor", reviewedAt: new Date() };
    expect(visibilityOf(row, false).banner).toBe("none");
    expect(visibilityOf({ ...row, reviewedBy: "  " }, false).banner).toBe("draft");
    expect(visibilityOf({ ...row, reviewedAt: null }, false).learnable).toBe(false);
    expect(visibilityOf({ ...row, contentHash: null }, false).banner).toBe("legacy");
  });
});
