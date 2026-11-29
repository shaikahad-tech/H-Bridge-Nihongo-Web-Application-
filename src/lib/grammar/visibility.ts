/**
 * Who may see what, for every grammar record (pure — unit-tested).
 *
 * The editorial rule (product decision 2026-10-06, spec §2 content reqs 1 & 6):
 * AI-drafted explanations, examples, contrasts and answer keys are not shown
 * as teaching content until a named human editor has signed off on the exact
 * current revision. Until then:
 *
 *   • Pack points that were already live stay findable in the reference
 *     browser with their essentials (pattern, meaning, formation) and a
 *     "Draft — in editorial review" label — but no explanation, examples,
 *     practice, review cards or tracks.
 *   • Pack points that are new (status IN_REVIEW) stay hidden.
 *   • With GRAMMAR_PREVIEW_DRAFTS=true (an editor's own machine) everything
 *     is shown in full, labelled as a draft, so it can be reviewed in the UI.
 *   • Legacy points no pack manages yet (N4–N1 today) stay as they were:
 *     reference notes, labelled "Not yet editorially reviewed", never taught.
 *
 * Signed-off pack points are shown in full with no label.
 */

export type GrammarBanner = "none" | "draft" | "legacy";

export interface GrammarVisibility {
  /** Appears in the reference browser, search, and related-point links. */
  listed: boolean;
  /** Explanation, usage notes, mistakes, examples and contrast notes. */
  fullText: boolean;
  /** Practice, add-to-review, and tracks. */
  learnable: boolean;
  banner: GrammarBanner;
}

export interface VisibilityInput {
  status: "DRAFT" | "IN_REVIEW" | "PUBLISHED" | "ARCHIVED" | string;
  deletedAt?: Date | null;
  /** Written by the editorial pack importer (contentHash is set). */
  packManaged: boolean;
  /** A named editor signed off on the current revision. */
  reviewed: boolean;
}

const HIDDEN: GrammarVisibility = { listed: false, fullText: false, learnable: false, banner: "none" };

export function grammarVisibility(g: VisibilityInput, preview: boolean): GrammarVisibility {
  if (g.deletedAt || g.status === "ARCHIVED") return HIDDEN;
  if (!g.packManaged) {
    // Legacy reference content: shown as before, never taught as a lesson.
    if (g.status === "PUBLISHED" || (preview && g.status === "IN_REVIEW"))
      return { listed: true, fullText: true, learnable: false, banner: "legacy" };
    return HIDDEN;
  }
  if (g.reviewed && g.status === "PUBLISHED") return { listed: true, fullText: true, learnable: true, banner: "none" };
  if (preview && (g.status === "PUBLISHED" || g.status === "IN_REVIEW" || g.status === "DRAFT"))
    return { listed: true, fullText: true, learnable: true, banner: "draft" };
  if (g.status === "PUBLISHED") return { listed: true, fullText: false, learnable: false, banner: "draft" };
  return HIDDEN;
}

/**
 * May a grammar review card be shown? Signed-off (or previewed) points, and
 * legacy reference points a learner already had cards for — never an
 * unreviewed draft.
 */
export const reviewable = (v: GrammarVisibility) => v.listed && (v.learnable || v.banner === "legacy");

/** Statuses to query for listings: drafts join the list only in preview. */
export const listableStatuses = (preview: boolean): ("PUBLISHED" | "IN_REVIEW")[] =>
  preview ? ["PUBLISHED", "IN_REVIEW"] : ["PUBLISHED"];

/** The editor's preview switch (server-only; set in .env). */
export const previewDrafts = () => process.env.GRAMMAR_PREVIEW_DRAFTS === "true";

export interface VisibilityRow {
  status: string;
  deletedAt?: Date | null;
  contentHash?: string | null;
  reviewedBy?: string | null;
  reviewedAt?: Date | null;
}

/** Derive the visibility inputs from a Grammar row. */
export function visibilityOf(row: VisibilityRow, preview = previewDrafts()): GrammarVisibility {
  return grammarVisibility(
    {
      status: row.status,
      deletedAt: row.deletedAt ?? null,
      packManaged: !!row.contentHash,
      reviewed: !!row.reviewedBy?.trim() && !!row.reviewedAt,
    },
    preview,
  );
}

/** Select these columns wherever visibility must be decided. */
export const VISIBILITY_SELECT = {
  status: true,
  deletedAt: true,
  contentHash: true,
  reviewedBy: true,
  reviewedAt: true,
} as const;

export function bannerText(
  banner: Exclude<GrammarBanner, "none">,
  preview: boolean,
  subject: "point" | "track" = "point",
): { title: string; body: string } {
  if (banner === "draft" && subject === "track")
    return preview
      ? {
          title: "Draft preview — not yet signed off",
          body: "You are seeing unreviewed drafts because GRAMMAR_PREVIEW_DRAFTS is on. Learners get this track once every point in it is signed off.",
        }
      : {
          title: "This track is in editorial review",
          body: "Its points are waiting for an editor's approval. You can look up each point now; lessons, practice and review open once they are signed off.",
        };
  if (banner === "legacy")
    return {
      title: "Not yet editorially reviewed",
      body: "These reference notes have not completed editorial review. This entry is not yet available as a structured lesson.",
    };
  return preview
    ? {
        title: "Draft preview — not yet signed off",
        body: "You are seeing an unreviewed draft because GRAMMAR_PREVIEW_DRAFTS is on. Learners see it only after a named editor signs it off.",
      }
    : {
        title: "Draft — in editorial review",
        body: "This point is being rewritten and is waiting for an editor's approval. Its full explanation, examples and practice appear once it is signed off.",
      };
}
