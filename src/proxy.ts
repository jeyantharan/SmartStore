import { NextResponse, type NextRequest } from "next/server";
import { ADMIN_COOKIE, readSessionToken } from "@/lib/server/token";

/**
 * First line of defence for the admin area. Every admin page, Server Action and
 * Route Handler also checks the session itself, so this is not the only check.
 */
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  if (pathname === "/admin/login") return NextResponse.next();

  if (readSessionToken(request.cookies.get(ADMIN_COOKIE)?.value, Date.now())) return NextResponse.next();

  if (pathname.startsWith("/api/")) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const login = new URL("/admin/login", request.url);
  login.searchParams.set("next", pathname + search);
  return NextResponse.redirect(login);
}

export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*"],
};
