/**
 * Content lint over the real speaking packs (docs/SPEAKING_AUDIT_AND_SPEC.md
 * §4). Fails on any validator error — not three options, no single right
 * answer, feedback missing, unbalanced answer positions, a kanji without a
 * reading, English in the Japanese, an unglossed above-level word, a broken
 * role-play graph, a drill answer the conjugation engine disagrees with, or
 * word boundaries that are stale (run `npm run speaking:tokens`).
 */
import { describe, expect, it } from "vitest";
import { GRAMMAR_PACKS } from "@/lib/grammar/content";
import { READING_PASSAGES } from "@/lib/reading/content";
import type { JlptLevel } from "@/lib/types";
import { CAN_DO, LEVEL_KINDS, SPEAKING_LEVELS, VOLUME } from "../standards";
import { validateSpeaking, volumeOf } from "../validate";
import { SPEAKING_ITEMS, SPEAKING_LEDGER, SPEAKING_TOKENS } from ".";

const extraGrammar: Record<string, JlptLevel> = {};
for (const pack of Object.values(GRAMMAR_PACKS)) for (const p of pack?.points ?? []) extraGrammar[p.slug] = pack!.level;
const readingLevels = Object.fromEntries(READING_PASSAGES.map((p) => [p.slug, p.level]));

describe("speaking packs", () => {
  const issues = validateSpeaking(SPEAKING_ITEMS, { tokens: SPEAKING_TOKENS, ledger: SPEAKING_LEDGER, readingLevels, extraGrammar });

  it("pass the content contract", () => {
    expect(issues.filter((i) => i.severity === "error").map((i) => `[${i.code}] ${i.slug ?? i.level ?? ""} — ${i.message}`)).toEqual([]);
  });

  it("are all original AI drafts with provenance, until a human signs them off", () => {
    for (const i of SPEAKING_ITEMS) {
      expect(i.source.kind).toBe("ai-draft");
      expect(i.source.note).toMatch(/not adapted from any published test or textbook/);
    }
  });

  it("record no sign-off that a human did not make", () => {
    // The ledger is written only by `npm run speaking:signoff -- --by "Name"`.
    for (const [slug, s] of Object.entries(SPEAKING_LEDGER.items)) {
      expect(SPEAKING_ITEMS.some((i) => i.slug === slug)).toBe(true);
      expect(s.reviewedBy.trim()).not.toBe("");
      expect(s.reviewedBy).not.toMatch(/claude|\bai\b|bot/i);
    }
  });

  it("speak Japanese in every exam-shaped option, with English only in glosses and feedback", () => {
    for (const i of SPEAKING_ITEMS)
      if (i.kind === "quick-response" || i.kind === "verbal-expression") {
        expect(i.choices).toHaveLength(3);
        expect(i.choices.filter((c) => c.correct)).toHaveLength(1);
        for (const c of i.choices) expect(c.jp).not.toMatch(/[A-Za-z]/);
      }
  });
});

describe("release gates — content volume (spec §4: S1 exam kinds + shadowing, S2 production, S3 pronunciation)", () => {
  for (const level of SPEAKING_LEVELS)
    it.each(LEVEL_KINDS[level])(`${level} has its target volume of %s`, (kind) => {
      expect(volumeOf(SPEAKING_ITEMS, level, kind)).toBeGreaterThanOrEqual(VOLUME[level][kind]!);
    });

  it.each(CAN_DO.map((c) => [c.id, c.level, c.summary] as const))("Can-do %i (%s) has a role-play at its level", (id, level) => {
    expect(SPEAKING_ITEMS.some((i) => i.kind === "role-play" && i.level === level && (i.canDo ?? []).includes(id))).toBe(true);
  });
});
