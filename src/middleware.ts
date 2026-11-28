import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import type { UserRole } from "@/lib/types/roles";
import {
  getDashboardForRole,
  hasRouteAccess,
} from "@/lib/auth";

const AUTH_COOKIE = "tasker-user";

const publicRoutes = [
  "/",
  "/login",
  "/register",
  "/accept-invitation",
  "/forgot-password",
  "/reset-password",
  "/set-password",
];

const adminRoutes = ["/admin"];
const organizationRoutes = ["/organization"];
const teamRoutes = ["/team"];
const memberRoutes = ["/member"];

function isPublicRoute(pathname: string) {
  return publicRoutes.some(
    (route) => pathname === route || pathname.startsWith(route + "/")
  );
}

function getRouteCategory(pathname: string): string | null {
  if (adminRoutes.some((r) => pathname.startsWith(r))) return "admin";
  if (organizationRoutes.some((r) => pathname.startsWith(r)))
    return "organization";
  if (teamRoutes.some((r) => pathname.startsWith(r))) return "team";
  if (memberRoutes.some((r) => pathname.startsWith(r))) return "member";
  return null;
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (isPublicRoute(pathname)) {
    return NextResponse.next();
  }

  const category = getRouteCategory(pathname);

  if (!category) {
    return NextResponse.next();
  }

  const userCookie = request.cookies.get(AUTH_COOKIE);

  if (!userCookie) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(loginUrl);
  }

  let userRole: UserRole | null = null;
  try {
    const user = JSON.parse(userCookie.value) as { role: UserRole };
    userRole = user.role;
  } catch {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(loginUrl);
  }

  if (userRole === "super_admin") {
    return NextResponse.next();
  }

  if (!hasRouteAccess(pathname, userRole)) {
    const dashboard = getDashboardForRole(userRole);
    return NextResponse.redirect(new URL(dashboard, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/admin/:path*",
    "/organization/:path*",
    "/team/:path*",
    "/member/:path*",
  ],
};
