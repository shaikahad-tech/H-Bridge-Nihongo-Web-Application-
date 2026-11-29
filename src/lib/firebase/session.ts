import type { NextResponse } from "next/server";
import { LEGAL_COOKIE } from "@/lib/legal";
import { importX509, jwtVerify, type JWTPayload } from "jose";
import { cookies } from "next/headers";
import { getAuth } from "firebase-admin/auth";
import { getFirebaseAdminApp } from "./admin";
import { hasLegalAcceptance } from "./legal-acceptance";

export const ID_COOKIE = "hbridge_id_token";
export const REFRESH_COOKIE = "hbridge_refresh_token";
export const SESSION_MAX_AGE = 60 * 60 * 24 * 5;

const CERT_URL = "https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com";
let certCache: { keys: Record<string, string>; expiresAt: number } | null = null;

async function signingCertificate(keyId: string): Promise<string> {
  if (!certCache || Date.now() >= certCache.expiresAt) {
    const response = await fetch(CERT_URL);
    if (!response.ok) throw new Error("Firebase signing certificates are unavailable");
    const keys = await response.json() as Record<string, string>;
    const maxAge = Number(response.headers.get("cache-control")?.match(/max-age=(\d+)/)?.[1] ?? 300);
    certCache = { keys, expiresAt: Date.now() + Math.max(60, maxAge) * 1000 };
  }
  const certificate = certCache.keys[keyId];
  if (!Object.hasOwn(certCache.keys, keyId) || typeof certificate !== "string") throw new Error("Unknown Firebase signing key");
  return certificate;
}

export async function verifyFirebaseIdToken(token: string): Promise<JWTPayload & { sub: string; email: string }> {
  const projectId = process.env.FIREBASE_PROJECT_ID;
  if (!projectId) throw new Error("Firebase project is not configured");
  const { payload } = await jwtVerify(token, async ({ alg, kid }) => {
    if (alg !== "RS256" || !kid) throw new Error("Invalid Firebase token header");
    return importX509(await signingCertificate(kid), "RS256");
  }, { issuer: `https://securetoken.google.com/${projectId}`, audience: projectId, algorithms: ["RS256"], requiredClaims: ["exp"] });
  const now = Math.floor(Date.now() / 1000);
  if (!payload.sub || typeof payload.email !== "string" || payload.email_verified !== true ||
      typeof payload.iat !== "number" || payload.iat > now ||
      typeof payload.auth_time !== "number" || payload.auth_time > now) {
    throw new Error("Invalid Firebase identity claims");
  }
  return payload as JWTPayload & { sub: string; email: string };
}

export async function exchangeRefreshToken(refreshToken: string) {
  const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
  if (!apiKey) throw new Error("Firebase API key is not configured");
  const response = await fetch(`https://securetoken.googleapis.com/v1/token?key=${encodeURIComponent(apiKey)}`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "refresh_token", refresh_token: refreshToken }),
    cache: "no-store",
  });
  if (!response.ok) throw new Error("Firebase refresh token was rejected");
  const result = await response.json() as { id_token?: string; refresh_token?: string };
  if (!result.id_token || !result.refresh_token) throw new Error("Firebase refresh response was incomplete");
  return { idToken: result.id_token, refreshToken: result.refresh_token };
}

export async function currentFirebaseSession(checkRevoked = false, requireLegalAcceptance = true) {
  const cookieStore = await cookies();
  const idToken = cookieStore.get(ID_COOKIE)?.value;
  const refreshToken = cookieStore.get(REFRESH_COOKIE)?.value;
  if (!idToken && !refreshToken) return null;
  try {
    if (idToken) {
      const identity = await verifyFirebaseIdToken(idToken);
      if (checkRevoked) await getAuth(getFirebaseAdminApp()).verifyIdToken(idToken, true);
      if (requireLegalAcceptance && !(await hasLegalAcceptance(identity.sub))) return null;
      return { token: idToken, identity };
    }
  } catch {
    // The refresh cookie can replace an expired ID token.
  }
  if (!refreshToken) return null;
  try {
    const refreshed = await exchangeRefreshToken(refreshToken);
    const identity = await verifyFirebaseIdToken(refreshed.idToken);
    if (checkRevoked) await getAuth(getFirebaseAdminApp()).verifyIdToken(refreshed.idToken, true);
    if (requireLegalAcceptance && !(await hasLegalAcceptance(identity.sub))) return null;
    return { token: refreshed.idToken, identity };
  } catch {
    return null;
  }
}

export async function getCurrentFirebaseUid(checkRevoked = false): Promise<string | null> {
  return (await currentFirebaseSession(checkRevoked))?.identity.sub ?? null;
}

export function clearSessionCookies(response: NextResponse) {
  for (const name of [ID_COOKIE, REFRESH_COOKIE, LEGAL_COOKIE]) {
    response.cookies.set(name, "", { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: 0 });
  }
  return response;
}
