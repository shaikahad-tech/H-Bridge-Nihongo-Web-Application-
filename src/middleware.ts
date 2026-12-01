import { decodeJwt } from "jose/jwt/decode";
import { exchangeRefreshToken } from "@/lib/firebase/refresh-token";
import { NextRequest, NextResponse } from "next/server";
import { LEGAL_COOKIE, LEGAL_VERSION } from "@/lib/legal";

// Expiry only schedules renewal. The server verifies the signature and permissions.
function needsRefresh(id?: string) {
  try { return !id || (decodeJwt(id).exp ?? 0) <= Date.now() / 1000 + 30; }
  catch { return true; }
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname === "/consent") return NextResponse.redirect(new URL("/", request.url));
  if (pathname === "/")
    return NextResponse.redirect(new URL(request.cookies.has("hbridge_id_token") && request.cookies.get(LEGAL_COOKIE)?.value === LEGAL_VERSION ? "/dashboard" : "/login", request.url));
  const protectedSections = ["dashboard","admin","episodes","grammar","kanji","listening","profile","reading","review","settings","speaking","study","tutor","vocabulary","writing"];
  if (!protectedSections.includes(pathname.split("/")[1] ?? "")) return NextResponse.next();
  if ((!request.cookies.has("hbridge_id_token") && !request.cookies.has("hbridge_refresh_token")) ||
      request.cookies.get(LEGAL_COOKIE)?.value !== LEGAL_VERSION) {
    return NextResponse.redirect(new URL("/login", request.url));
  }
  const id = request.cookies.get("hbridge_id_token")?.value;
  const refresh = request.cookies.get("hbridge_refresh_token")?.value;
  if (refresh && needsRefresh(id)) {
    try {
      const fresh = await exchangeRefreshToken(refresh);
      const now = Math.floor(Date.now() / 1000);
      const claims = decodeJwt(fresh.idToken);
      const remaining = Math.min((claims.exp ?? now) - now, Number(claims.auth_time) + 5 * 86400 - now);
      if (remaining > 0) {
        request.cookies.set("hbridge_id_token", fresh.idToken);
        const response = NextResponse.next({ request: { headers: request.headers } });
        const options = { httpOnly: true, secure: process.env.NODE_ENV === "production",
          sameSite: "lax" as const, path: "/" };
        response.cookies.set("hbridge_id_token", fresh.idToken, { ...options, maxAge: remaining });
        if (fresh.refreshToken !== refresh) response.cookies.set("hbridge_refresh_token", fresh.refreshToken,
          { ...options, maxAge: Number(claims.auth_time) + 5 * 86400 - now });
        response.headers.set("Cache-Control", "private, no-store");
        return response;
      }
    } catch {
      // Session verification handles revoked or unavailable credentials.
    }
  }
  return NextResponse.next();
}

export const config = { matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"] };
