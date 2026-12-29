import { NextRequest, NextResponse } from "next/server";
import { getSessionCookie } from "better-auth/cookies";

/**
 * Quick redirect for visitors with no login cookie. It does not prove the cookie is
 * valid: the real check is requireUser() in server/session.ts.
 */
export function proxy(request: NextRequest) {
  if (getSessionCookie(request)) return NextResponse.next();
  const url = new URL("/login", request.url);
  url.searchParams.set("next", request.nextUrl.pathname + request.nextUrl.search);
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/dashboard/:path*", "/organizations/:path*", "/branches/:path*", "/payslips/:path*", "/onboarding/:path*"],
};
