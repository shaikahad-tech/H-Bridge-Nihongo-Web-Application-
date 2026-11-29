/**
 * Who may see what, for every reading passage (pure — unit-tested).
 *
 * The editorial rule (spec §7, "Provenance + human sign-off exactly like
 * grammar"): a passage counts as published only when a named editor has
 * signed off on its exact current content. Unlike grammar explanations, an
 * unreviewed reading text can still be practised — it is clearly labelled
 * "Draft — not yet reviewed" — but it never counts in a scored mock section:
 *
 *   signed off            listed · practisable · in scored mocks · no label
 *   draft                 listed · practisable · "Draft" label · not in mocks
 *   draft + preview flag  as draft, and mocks may use it — marked "preview"
 *   archived / deleted    hidden (old links still resolve to history)
 *
 * READING_PREVIEW_DRAFTS=true is for an editor's own machine.
 */
export type ReadingBanner = "none" | "draft";

export interface ReadingVisibility {
  listed: boolean;
  practisable: boolean;
  /** May be part of a mock section (a scored one when `reviewed`). */
  mockEligible: boolean;
  reviewed: boolean;
  banner: ReadingBanner;
}

export interface ReadingVisibilityRow {
  status: string;
  deletedAt?: Date | null;
  reviewedBy?: string | null;
  reviewedAt?: Date | null;
}

const HIDDEN: ReadingVisibility = { listed: false, practisable: false, mockEligible: false, reviewed: false, banner: "none" };

export function readingVisibility(row: ReadingVisibilityRow, preview: boolean): ReadingVisibility {
  if (row.deletedAt || row.status === "ARCHIVED") return HIDDEN;
  const reviewed = row.status === "PUBLISHED" && !!row.reviewedBy?.trim() && !!row.reviewedAt;
  if (reviewed) return { listed: true, practisable: true, mockEligible: true, reviewed: true, banner: "none" };
  if (row.status === "IN_REVIEW" || row.status === "DRAFT" || row.status === "PUBLISHED")
    return { listed: true, practisable: true, mockEligible: preview, reviewed: false, banner: "draft" };
  return HIDDEN;
}

/** The editor's preview switch (server-only; set in .env). */
export const readingPreviewDrafts = () => process.env.READING_PREVIEW_DRAFTS === "true";

export const READING_VISIBILITY_SELECT = { status: true, deletedAt: true, reviewedBy: true, reviewedAt: true } as const;

/** Statuses a learner-facing listing may include. */
export const LISTED_STATUSES = ["PUBLISHED", "IN_REVIEW", "DRAFT"] as const;

export function readingBannerText(preview: boolean): { title: string; body: string } {
  return preview
    ? {
        title: "Draft — not yet reviewed (preview on)",
        body: "An AI-drafted passage awaiting an editor's sign-off. READING_PREVIEW_DRAFTS is on, so mock sections may include it; those mocks are marked preview and are not scored.",
      }
    : {
        title: "Draft — not yet reviewed",
        body: "An original AI-drafted passage awaiting an editor's sign-off. You can practise it; it joins scored mock sections once a named editor approves it.",
      };
}
