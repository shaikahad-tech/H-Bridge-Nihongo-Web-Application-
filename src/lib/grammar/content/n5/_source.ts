/**
 * Provenance for the N5 draft pack. Every point records where its content
 * came from; whether a human has approved it lives in review-ledger.json.
 *
 * `guide` names the matching entry in the app's static grammar guide
 * (src/lib/content/data/grammar-jlpt.ts) when one exists — it is cited only
 * when it was actually consulted, so provenance never overclaims.
 */
const DRAFT = "AI draft (Claude) for H-Bridge editorial review, 2026-10-06";

const guideNote = (guide?: string) =>
  guide ? `; cross-checked against the app guide entry "${guide}" (src/lib/content/data/grammar-jlpt.ts)` : "";

/** A rewrite of an existing live record. */
export const rewrite = (liveSlug: string, guide?: string) =>
  `${DRAFT}. Original content written to the grammar contract, replacing the imported text of live record ${liveSlug}${guideNote(guide)}.`;

/** A point the spec's N5 table requires that did not exist live. */
export const added = (guide?: string) =>
  `${DRAFT}. New point required by docs/GRAMMAR_PRODUCT_SPEC.md §4 (N5 table)${guideNote(guide)}.`;
