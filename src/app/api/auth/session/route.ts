import { jsonObject } from "@/lib/http/json-body";
import { sameOrigin } from "@/lib/http/same-origin";
import { NextRequest, NextResponse } from "next/server";
import { exchangeRefreshToken, ID_COOKIE, REFRESH_COOKIE, SESSION_MAX_AGE, verifyFirebaseIdToken } from "@/lib/firebase/session";
import { currentFirebaseSession } from "@/lib/firebase/session";
import { getAuth } from "firebase-admin/auth";
import { getFirebaseAdminApp } from "@/lib/firebase/admin";
import { LEGAL_COOKIE } from "@/lib/legal";

export async function POST(request: NextRequest) {
  try {
    if (!sameOrigin(request)) return NextResponse.json({ error: "Invalid origin" }, { status: 403 });
    const body = await jsonObject(request, 24576);
    if (typeof body === "number") return NextResponse.json({ error: "Invalid request body" }, { status: body });
    const { idToken, refreshToken } = body;
    if (typeof idToken !== "string" || typeof refreshToken !== "string" || idToken.length > 10000 || refreshToken.length > 10000) {
      return NextResponse.json({ error: "Invalid token" }, { status: 400 });
    }
    const verified = await verifyFirebaseIdToken(idToken);
    const refreshed = await exchangeRefreshToken(refreshToken);
    const refreshedIdentity = await verifyFirebaseIdToken(refreshed.idToken);
    if (refreshedIdentity.sub !== verified.sub) return NextResponse.json({ error: "Token mismatch" }, { status: 403 });
    const response = NextResponse.json({ userId: verified.sub });
    const options = { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax" as const, path: "/", maxAge: SESSION_MAX_AGE };
    response.cookies.set(ID_COOKIE, refreshed.idToken, options);
    response.cookies.set(REFRESH_COOKIE, refreshed.refreshToken, options);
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
  const response = NextResponse.json({ ok: true });
  const options = { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax" as const, path: "/", maxAge: 0 };
  response.cookies.set(ID_COOKIE, "", options);
  response.cookies.set(REFRESH_COOKIE, "", options);
  response.cookies.set(LEGAL_COOKIE, "", options);
  return response;
}
