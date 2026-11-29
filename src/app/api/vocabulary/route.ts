import { NextResponse } from "next/server";
import { getFirestoreVocabularyCounts, listFirestoreVocabulary } from "@/lib/firebase/vocabulary-catalog";
import { JLPT_LEVELS, type JlptLevel } from "@/lib/types";

/**
 * GET /api/vocabulary — JSON vocabulary API (Phase 8).
 *
 *   ?level=N5|N4|N3|N2|N1   filter by JLPT level
 *   ?q=<term>               search JP (kanji/kana) or English
 *   ?page=<n>&limit=<n>     pagination (limit capped at 100)
 *   ?counts=1              also return per-level counts
 *
 * Returns real database rows, level-filtered and paginated — never the whole
 * dataset at once (step 45, 63).
 */
export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const levelParam = url.searchParams.get("level") ?? undefined;
  const level = JLPT_LEVELS.includes(levelParam as JlptLevel)
    ? (levelParam as JlptLevel)
    : undefined;
  const q = url.searchParams.get("q")?.trim() || undefined;
  const page = Math.max(1, Number(url.searchParams.get("page") ?? 1) || 1);
  const limit = Math.min(100, Math.max(1, Number(url.searchParams.get("limit") ?? 60) || 60));
  const withCounts = url.searchParams.get("counts") === "1";

  try {
    const [data, counts] = await Promise.all([
      listFirestoreVocabulary({ level, search: q, take: limit, skip: (page - 1) * limit }),
      withCounts ? getFirestoreVocabularyCounts() : Promise.resolve(undefined),
    ]);
    return NextResponse.json({
      total: data.total,
      page,
      limit,
      pages: Math.max(1, Math.ceil(data.total / limit)),
      level: level ?? "all",
      query: q ?? null,
      items: data.items,
      ...(counts ? { counts } : {}),
    });
  } catch {
    return NextResponse.json(
      { error: "Vocabulary is unavailable" },
      { status: 503 },
    );
  }
}
