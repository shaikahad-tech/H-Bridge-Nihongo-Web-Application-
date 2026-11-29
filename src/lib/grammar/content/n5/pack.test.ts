/**
 * Content lint over the real N5 pack: the authored content must satisfy the
 * grammar contract, and the editorial release gate must block publication
 * until a human signs off.
 */
import { describe, expect, it } from "vitest";
import { contentHash } from "../../hash";
import { errorsOf, isSignedOff, releaseGate, validatePack } from "../../validate";
import { REVIEW_LEDGER } from "../index";
import type { ReviewLedger } from "../../contract";
import { N5_PACK } from "./index";

const fmt = (issues: { code: string; slug?: string; message: string }[]) =>
  issues.map((i) => `[${i.code}] ${i.slug ?? ""} ${i.message}`).join("\n");

describe("N5 pack content", () => {
  const issues = validatePack(N5_PACK);

  it("passes the grammar contract with no errors", () => {
    const errors = errorsOf(issues);
    expect(errors, fmt(errors)).toEqual([]);
  });

  it("has no warnings either", () => {
    expect(issues, fmt(issues)).toEqual([]);
  });

  it("teaches every kept and new live decision, in eight ordered tracks", () => {
    const slugs = new Set(N5_PACK.points.map((p) => p.slug));
    const taught = N5_PACK.reconciliation.filter((d) => d.action === "keep" || d.action === "new");
    for (const d of taught) expect(slugs.has(d.slug), d.slug).toBe(true);
    expect(slugs.size).toBe(taught.length);
    expect(N5_PACK.tracks.map((t) => t.order)).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
  });

  it("accounts for every live N5 record exactly once", () => {
    const decided = N5_PACK.reconciliation.map((d) => d.slug);
    expect(new Set(decided).size).toBe(decided.length);
    for (const s of N5_PACK.liveSnapshot) expect(decided, s).toContain(s);
  });

  it("covers every critical contrast on both sides and in the exit diagnostic", () => {
    const bySlug = new Map(N5_PACK.points.map((p) => [p.slug, p]));
    const diagnostic = N5_PACK.tracks.find((t) => t.diagnostic)!.diagnostic!;
    expect(N5_PACK.criticalContrasts.map((c) => c.key).sort()).toEqual(["aru-iru", "ni-de", "temoii-tewaikenai", "wa-ga"]);
    for (const c of N5_PACK.criticalContrasts) {
      expect(bySlug.get(c.a)!.practice.some((i) => i.contrastWith === c.b), `${c.a} vs ${c.b}`).toBe(true);
      expect(bySlug.get(c.b)!.practice.some((i) => i.contrastWith === c.a), `${c.b} vs ${c.a}`).toBe(true);
      const tested = diagnostic.items.filter(
        (i) => (i.target === c.a && i.contrastWith === c.b) || (i.target === c.b && i.contrastWith === c.a),
      );
      expect(tested.length, c.key).toBeGreaterThanOrEqual(2);
    }
  });

  it("sizes the mixed application and the diagnostic to the spec", () => {
    const t8 = N5_PACK.tracks.find((t) => t.order === 8)!;
    expect(t8.mixed!.items.length).toBeGreaterThanOrEqual(12);
    expect(t8.mixed!.items.length).toBeLessThanOrEqual(16);
    expect(t8.mixed!.items.some((i) => i.kind === "order")).toBe(true);
    expect(t8.diagnostic!.items.length).toBeGreaterThanOrEqual(20);
    expect(t8.diagnostic!.passPercent).toBe(80);
  });

  it("gives every answer option its own feedback", () => {
    for (const p of N5_PACK.points)
      for (const item of p.practice) {
        if (item.kind === "mcq" || item.kind === "cloze")
          for (const o of item.options) expect(o.feedback.trim().length, `${p.slug}: ${o.text}`).toBeGreaterThan(0);
        if (item.kind === "order")
          for (const t of [...item.tokens, ...(item.distractors ?? [])]) expect(t.feedback.trim().length).toBeGreaterThan(0);
      }
  });

  it("records honest provenance on every point", () => {
    for (const p of N5_PACK.points) expect(p.source, p.slug).toMatch(/^AI draft \(Claude\) for H-Bridge editorial review/);
  });
});

describe("N5 editorial release gate", () => {
  it("blocks release until every point is signed off and every reclassification is decided", () => {
    const gate = releaseGate(N5_PACK, REVIEW_LEDGER);
    const pending = gate.filter((g) => g.code === "review.pending").length;
    const reclass = N5_PACK.reconciliation.filter((d) => d.action === "propose-reclassify" && !d.decision).length;
    // The shipped ledger is empty: nothing is signed off yet.
    expect(Object.keys(REVIEW_LEDGER.points)).toEqual([]);
    expect(pending).toBe(N5_PACK.points.length);
    expect(gate.filter((g) => g.code === "reconcile.pending").length).toBe(reclass);
  });

  it("accepts a complete sign-off and invalidates it when content changes", () => {
    const ledger: ReviewLedger = { points: {} };
    for (const p of N5_PACK.points)
      ledger.points[p.slug] = { reviewedBy: "Editor", reviewedAt: "2026-10-06", contentHash: contentHash(p) };
    const decided = {
      ...N5_PACK,
      reconciliation: N5_PACK.reconciliation.map((d) =>
        d.action === "propose-reclassify" ? { ...d, decision: "approved" as const } : d,
      ),
    };
    expect(releaseGate(decided, ledger)).toEqual([]);

    const first = N5_PACK.points[0]!;
    expect(isSignedOff(first, ledger)).toBe(true);
    const edited = { ...first, summary: `${first.summary} (edited)` };
    expect(isSignedOff(edited, ledger)).toBe(false);
    const stale = releaseGate({ ...decided, points: [edited, ...N5_PACK.points.slice(1)] }, ledger);
    expect(stale.map((g) => g.code)).toEqual(["review.stale"]);
  });
});
