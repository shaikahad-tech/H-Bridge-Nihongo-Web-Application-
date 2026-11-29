/**
 * Content lint over the real reading packs (docs/READING_AUDIT_AND_SPEC.md §7,
 * hard requirement 8). Fails on any validator error — wrong length band or
 * question count, English in a question, not four options, missing feedback
 * or proof, unbalanced answer positions, a kanji without a reading, an
 * unglossed above-level word, a broken table, a near-duplicate text, or word
 * boundaries that are stale (run `npm run reading:tokens`).
 */
import { describe, expect, it } from "vitest";
import { GRAMMAR_PACKS } from "@/lib/grammar/content";
import type { JlptLevel } from "@/lib/types";
import { MIN_MOCK_SETS, READING_LEVELS, STANDARDS } from "../standards";
import { completeMockSets, validateReading } from "../validate";
import { CONTEXT_PRACTICE_COURSE, LEGACY_READING, READING_LEDGER, READING_PASSAGES, READING_TOKENS } from ".";

const extraGrammar: Record<string, JlptLevel> = {};
for (const pack of Object.values(GRAMMAR_PACKS)) for (const p of pack?.points ?? []) extraGrammar[p.slug] = pack!.level;

describe("reading packs", () => {
  const issues = validateReading(READING_PASSAGES, {
    tokens: READING_TOKENS,
    ledger: READING_LEDGER,
    legacySlugs: LEGACY_READING.map((e) => e.slug),
    extraGrammar,
  });

  it("pass the content contract", () => {
    expect(issues.filter((i) => i.severity === "error").map((i) => `[${i.code}] ${i.slug ?? i.level ?? ""} — ${i.message}`)).toEqual([]);
  });

  it("are all original AI drafts with provenance, until a human signs them off", () => {
    for (const p of READING_PASSAGES) {
      expect(p.source.kind).toBe("ai-draft");
      expect(p.source.note).toMatch(/not adapted from any published test or textbook|Original independent skills practice; not a published exam question/);
    }
  });

  it("record no sign-off that a human did not make", () => {
    // The ledger is written only by `npm run reading:signoff -- --by "Name"`.
    for (const [slug, s] of Object.entries(READING_LEDGER.passages)) {
      expect(READING_PASSAGES.some((p) => p.slug === slug)).toBe(true);
      expect(s.reviewedBy.trim()).not.toBe("");
      expect(s.reviewedBy).not.toMatch(/claude|ai|bot/i);
    }
  });
});

describe("release gates — content volume (spec §7: R1 N5–N3 ≥ 4 mock sections, R2 N2/N1 ≥ 3)", () => {
  it.each(READING_LEVELS)("%s has its required complete mock sections", (level) => {
    expect(completeMockSets(READING_PASSAGES, level).length).toBeGreaterThanOrEqual(MIN_MOCK_SETS[level]);
  });

  it.each(READING_LEVELS)("%s offers every format the level is tested on", (level) => {
    const formats = new Set(READING_PASSAGES.filter((p) => p.level === level).map((p) => p.format));
    for (const f of Object.keys(STANDARDS[level])) expect(formats.has(f as never)).toBe(true);
  });

  it("asks every question in Japanese with four options and one answer", () => {
    for (const p of READING_PASSAGES)
      for (const q of p.questions) {
        expect(q.options).toHaveLength(4);
        expect(q.options.filter((o) => o.correct)).toHaveLength(1);
        expect(`${q.prompt}${q.options.map((o) => o.jp).join("")}`).not.toMatch(/[A-Za-z]/);
      }
  });
});

describe("old Reading Room reconciliation log", () => {
  it("accounts for every old lesson: 112 drills re-homed, the rest archived", () => {
    const rehome = LEGACY_READING.filter((e) => e.action === "rehome");
    const archive = LEGACY_READING.filter((e) => e.action === "archive");
    expect(rehome).toHaveLength(112);
    expect(archive).toHaveLength(51); // 48 format samples + 3 seed starters
    expect(new Set(LEGACY_READING.map((e) => e.slug)).size).toBe(LEGACY_READING.length);
  });

  it("redirects drills to Study and archived passages to the library", () => {
    for (const e of LEGACY_READING) {
      if (e.action === "rehome") expect(e.redirect).toBe(`/study/${CONTEXT_PRACTICE_COURSE}/${e.slug}`);
      else expect(e.redirect).toMatch(/^\/reading\?level=n[1-5](&format=(short|mid|long|integrated|thematic|info))?$/);
    }
  });
});
