import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const authToken = process.env.MC_AUTH_TOKEN;

  // API routes: check Authorization header or cookie
  if (pathname.startsWith("/api/")) {
    // Skip auth check for login/logout endpoints
    if (pathname.startsWith("/api/auth/")) {
      return NextResponse.next();
    }

    const bearerToken = request.headers
      .get("authorization")
      ?.replace("Bearer ", "");
    const cookieToken = request.cookies.get("mc_session")?.value;
    const token = bearerToken || cookieToken;

    if (!token || token !== authToken) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    return NextResponse.next();
  }

  // Page routes: check cookie, redirect to /login if missing
  if (pathname === "/login") {
    return NextResponse.next();
  }

  // Static assets and _next paths pass through
  if (pathname.startsWith("/_next") || pathname.startsWith("/favicon")) {
    return NextResponse.next();
  }

  const cookieToken = request.cookies.get("mc_session")?.value;
  if (!cookieToken || cookieToken !== authToken) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
