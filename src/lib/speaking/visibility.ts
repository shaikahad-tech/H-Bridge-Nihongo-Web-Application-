/**
 * Who may see what, for every speaking item (pure — unit-tested). The same
 * rule as Reading: an item is published only with a named editor's sign-off
 * on its exact content. Unreviewed items can be practised with a "Draft"
 * label, but never count as "comfortable" towards Can-do coverage until
 * signed off — unless SPEAKING_PREVIEW_DRAFTS is on (an editor's machine).
 *
 *   signed off            listed · practisable · counts · no label
 *   draft                 listed · practisable · "Draft" label · does not count
 *   draft + preview flag  as draft, but counts (marked preview)
 *   archived / deleted    hidden (attempt history is kept)
 */
export interface SpeakingVisibility {
  listed: boolean;
  practisable: boolean;
  /** Counts towards Can-do coverage and "comfortable". */
  counts: boolean;
  reviewed: boolean;
  banner: "none" | "draft";
}

export interface SpeakingVisibilityRow {
  status: string;
  deletedAt?: Date | null;
  reviewedBy?: string | null;
  reviewedAt?: Date | null;
}

const HIDDEN: SpeakingVisibility = { listed: false, practisable: false, counts: false, reviewed: false, banner: "none" };

export function speakingVisibility(row: SpeakingVisibilityRow, preview: boolean): SpeakingVisibility {
  if (row.deletedAt || row.status === "ARCHIVED") return HIDDEN;
  const reviewed = row.status === "PUBLISHED" && !!row.reviewedBy?.trim() && !!row.reviewedAt;
  if (reviewed) return { listed: true, practisable: true, counts: true, reviewed: true, banner: "none" };
  if (row.status === "IN_REVIEW" || row.status === "DRAFT" || row.status === "PUBLISHED")
    return { listed: true, practisable: true, counts: preview, reviewed: false, banner: "draft" };
  return HIDDEN;
}

export const speakingPreviewDrafts = () => process.env.SPEAKING_PREVIEW_DRAFTS === "true";

export const SPEAKING_VISIBILITY_SELECT = { status: true, deletedAt: true, reviewedBy: true, reviewedAt: true } as const;
