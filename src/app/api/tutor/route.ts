import { jsonObject } from "@/lib/http/json-body";
import { NextResponse } from "next/server";
import { buildGrounding, type Facts } from "@/lib/llm/grounding";
import { getProvider } from "@/lib/llm";
import { getCurrentFirebaseUid } from "@/lib/firebase/session";
import { sameOrigin } from "@/lib/http/same-origin";

export const runtime = "nodejs";

/**
 * POST /api/tutor — contextual tutor endpoint.
 * Body: { kind, message?, itemType?, itemRef?, level? }
 * Resolves grounding from the content graph, then delegates to the configured
 * provider (Anthropic, or the offline fallback). Never throws to the client.
 */
export async function POST(req: Request) {
  if (!await getCurrentFirebaseUid(true)) return NextResponse.json({ error: "Sign in required" }, { status: 401 });
  if (!sameOrigin(req)) return NextResponse.json({ error: "Invalid origin" }, { status: 403 });
  const body = await jsonObject(req, 8192);
  if (typeof body === "number") return NextResponse.json({ error: body === 413 ? "Request too large" : "Invalid JSON object" }, { status: body });
  const kind = typeof body.kind === "string" ? body.kind : "EXPLAIN";
  const message = typeof body.message === "string" ? body.message : undefined;
  const itemType = typeof body.itemType === "string" ? body.itemType : undefined;
  const itemRef = typeof body.itemRef === "string" ? body.itemRef : undefined;
  const level = typeof body.level === "string" ? body.level : undefined;
  if ([kind, message, itemType, itemRef, level].some((value) => value && value.length > 2000)) {
    return NextResponse.json({ error: "Request too large" }, { status: 413 });
  }

  let context: string | undefined;
  let facts: Facts = { type: "none" };
  try {
    const g = await buildGrounding(itemType, itemRef);
    context = g.context;
    facts = g.facts;
  } catch {
    // Catalogue unavailable — proceed ungrounded.
  }

  try {
    const resp = await getProvider().tutor({ kind, message, context, facts, level });
    return NextResponse.json(resp);
  } catch {
    return NextResponse.json(
      {
        text: "The tutor had trouble responding just now. Please try again.",
        grounded: false,
        provider: "error",
      },
      { status: 200 },
    );
  }
}
