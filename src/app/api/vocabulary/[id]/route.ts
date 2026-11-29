import { NextResponse } from "next/server";
import { getFirestoreVocabularyDetail } from "@/lib/firebase/vocabulary-catalog";

/** GET /api/vocabulary/:id — full detail for one vocabulary item (step 44). */
export const dynamic = "force-dynamic";

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const routeParams = await params;
  const id = Number(routeParams.id);
  if (!Number.isFinite(id)) return NextResponse.json({ error: "Invalid id" }, { status: 400 });
  try {
    const item = await getFirestoreVocabularyDetail(id);
    if (!item) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json(item);
  } catch {
    return NextResponse.json({ error: "Vocabulary is unavailable" }, { status: 503 });
  }
}
