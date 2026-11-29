/**
 * Registry of editorial grammar packs and the human review ledger.
 *
 * Release 1 ships N5 only. N4–N1 stay as reference content (the live records
 * imported earlier) until their own packs are written and reviewed.
 */
import type { GrammarPack, JlptLevel, ReviewLedger } from "../contract";
import ledgerJson from "./review-ledger.json";
import { N5_PACK } from "./n5";

export const GRAMMAR_PACKS: Partial<Record<JlptLevel, GrammarPack>> = { N5: N5_PACK };

export const REVIEW_LEDGER: ReviewLedger = ledgerJson as ReviewLedger;

/** Levels whose grammar is taught through tracks (others are reference-only). */
export const TRACK_LEVELS = Object.keys(GRAMMAR_PACKS) as JlptLevel[];

export function packFor(level: JlptLevel): GrammarPack | undefined {
  return GRAMMAR_PACKS[level];
}

/**
 * Slugs an editorial pack owns (its points and the records it merged away).
 * Legacy bulk importers must skip these, or they would overwrite reviewed
 * content with the raw imported text.
 */
export function packManagedSlugs(): Set<string> {
  const out = new Set<string>();
  for (const pack of Object.values(GRAMMAR_PACKS)) {
    for (const p of pack?.points ?? []) out.add(p.slug);
    for (const d of pack?.reconciliation ?? []) if (d.action === "merge") out.add(d.slug);
  }
  return out;
}

/** Slugs retired by a pack merge, mapped to the point that absorbed them. */
export function mergedSlugs(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const pack of Object.values(GRAMMAR_PACKS))
    for (const d of pack?.reconciliation ?? []) if (d.action === "merge") out[d.slug] = d.into;
  return out;
}
