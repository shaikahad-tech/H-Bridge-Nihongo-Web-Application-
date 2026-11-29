import { NextRequest, NextResponse } from "next/server";
import { LEGAL_COOKIE, LEGAL_VERSION } from "@/lib/legal";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (["/login", "/consent", "/terms", "/privacy", "/cookies"].includes(pathname)) return NextResponse.next();
  if (!request.cookies.has("hbridge_id_token") && !request.cookies.has("hbridge_refresh_token")) {
    return NextResponse.redirect(new URL("/login", request.url));
  }
  if (request.cookies.get(LEGAL_COOKIE)?.value !== LEGAL_VERSION) {
    return NextResponse.redirect(new URL("/consent", request.url));
  }
  return NextResponse.next();
}

export const config = { matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"] };
