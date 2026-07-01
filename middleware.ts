import { NextResponse, type NextRequest } from "next/server";

const AUTH_COOKIE = "mediflow_token";

const protectedPaths = ["/dashboard", "/patients", "/doctors", "/appointments", "/records", "/billing", "/analytics", "/settings"];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isProtected = protectedPaths.some((path) => pathname.startsWith(path));
  if (!isProtected) return NextResponse.next();

  const token = request.cookies.get(AUTH_COOKIE)?.value;
  if (token) return NextResponse.next();

  const loginUrl = new URL("/login", request.url);
  loginUrl.searchParams.set("next", pathname);
  return NextResponse.redirect(loginUrl);
}

export const config = {
  matcher: ["/dashboard/:path*", "/patients/:path*", "/doctors/:path*", "/appointments/:path*", "/records/:path*", "/billing/:path*", "/analytics/:path*", "/settings/:path*"]
};
