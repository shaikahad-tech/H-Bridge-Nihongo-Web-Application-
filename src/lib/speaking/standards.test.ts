import { describe, expect, it } from "vitest";
import { CAN_DO, KIND_INFO, KIND_RELEASE, LEVEL_KINDS, releaseOf, SPEAKING_KINDS, SPEAKING_LEVELS, VOLUME } from "./standards";

describe("speaking standard", () => {
  it("numbers the twenty official Can-do statements once each, N5 easiest", () => {
    expect(CAN_DO.map((c) => c.id).sort((a, b) => a - b)).toEqual(Array.from({ length: 20 }, (_, i) => i + 1));
    expect(CAN_DO.filter((c) => c.level === "N5").map((c) => c.id)).toEqual([17, 18, 19, 20]);
    expect(CAN_DO.filter((c) => c.level === "N1").map((c) => c.id)).toEqual([1, 2, 3]);
  });

  it("practises the exam-shaped kinds where the test has them: 発話表現 N5–N3, 即時応答 everywhere", () => {
    for (const level of SPEAKING_LEVELS) expect(LEVEL_KINDS[level]).toContain("quick-response");
    // 発話表現 is in the test at N5–N3 only; N2/N1 keep a smaller set as practice.
    expect(VOLUME.N2["verbal-expression"]).toBeLessThan(VOLUME.N3["verbal-expression"]!);
  });

  it("gives every practised kind a volume target and a release slice", () => {
    for (const level of SPEAKING_LEVELS)
      for (const kind of LEVEL_KINDS[level]) {
        expect(VOLUME[level][kind]).toBeGreaterThan(0);
        expect([1, 2, 3]).toContain(KIND_RELEASE[kind]);
      }
    for (const kind of SPEAKING_KINDS) expect(KIND_INFO[kind].db).toMatch(/^[A-Z_]+$/);
  });

  it("ships N5–N3 exam-shaped kinds and shadowing in S1, N2–N1 in S2", () => {
    expect(releaseOf("N3", "quick-response")).toBe(1);
    expect(releaseOf("N2", "quick-response")).toBe(2);
    expect(releaseOf("N1", "shadowing")).toBe(2);
    expect(releaseOf("N5", "role-play")).toBe(2);
    expect(releaseOf("N5", "pronunciation")).toBe(3);
  });

  it("keeps retell from N3 and speeches from N2", () => {
    expect(LEVEL_KINDS.N4).not.toContain("retell");
    expect(LEVEL_KINDS.N3).toContain("retell");
    expect(LEVEL_KINDS.N3).not.toContain("speech");
    expect(LEVEL_KINDS.N2).toContain("speech");
  });
});
