import { FieldValue } from "firebase-admin/firestore";
import { legalAcceptanceRef } from "@/lib/firebase/legal-acceptance";
import { LEGAL_COOKIE, LEGAL_VERSION } from "@/lib/legal";
import { jsonObject } from "@/lib/http/json-body";
import { sameOrigin } from "@/lib/http/same-origin";
import { NextRequest, NextResponse } from "next/server";
import { exchangeRefreshToken, ID_COOKIE, REFRESH_COOKIE, SESSION_MAX_AGE, verifyFirebaseIdToken } from "@/lib/firebase/session";
import { clearSessionCookies, currentFirebaseSession } from "@/lib/firebase/session";
import { getAuth } from "firebase-admin/auth";
import { getFirebaseAdminApp } from "@/lib/firebase/admin";

export async function POST(request: NextRequest) {
  try {
    if (!sameOrigin(request)) return NextResponse.json({ error: "Invalid origin" }, { status: 403 });
    const body = await jsonObject(request, 24576);
    if (typeof body === "number") return NextResponse.json({ error: "Invalid request body" }, { status: body });
    const { idToken, refreshToken, legalVersion } = body;
    if (legalVersion !== LEGAL_VERSION) return NextResponse.json({ error: "Reload to see the current policies." }, { status: 400 });
    if (typeof idToken !== "string" || typeof refreshToken !== "string" || idToken.length > 10000 || refreshToken.length > 10000) {
      return NextResponse.json({ error: "Invalid token" }, { status: 400 });
    }
    const verified = await verifyFirebaseIdToken(idToken);
    const refreshed = await exchangeRefreshToken(refreshToken);
    const refreshedIdentity = await verifyFirebaseIdToken(refreshed.idToken);
    if (refreshedIdentity.sub !== verified.sub) return NextResponse.json({ error: "Token mismatch" }, { status: 403 });
    try {
      await legalAcceptanceRef(verified.sub).create({ version: LEGAL_VERSION, acceptedAt: FieldValue.serverTimestamp() });
    } catch (error) {
      if ((error as { code?: unknown }).code !== 6) return NextResponse.json({ error: "Could not save policy acknowledgment. Please try again." }, { status: 503 });
    }
    const response = NextResponse.json({ userId: verified.sub });
    const options = { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax" as const, path: "/", maxAge: SESSION_MAX_AGE };
    response.cookies.set(ID_COOKIE, refreshed.idToken, options);
    response.cookies.set(REFRESH_COOKIE, refreshed.refreshToken, options);
    response.cookies.set(LEGAL_COOKIE, LEGAL_VERSION, options);
    return response;
  } catch {
    return NextResponse.json({ error: "Unable to sign in" }, { status: 401 });
  }
}

export async function DELETE(request: NextRequest) {
  if (!sameOrigin(request)) return NextResponse.json({ error: "Invalid origin" }, { status: 403 });
  try {
    const session = await currentFirebaseSession(false, false);
    if (session) await getAuth(getFirebaseAdminApp()).revokeRefreshTokens(session.identity.sub);
  } catch {
    return NextResponse.json({ error: "Unable to sign out" }, { status: 503 });
  }
  return clearSessionCookies(NextResponse.json({ ok: true }));
}
