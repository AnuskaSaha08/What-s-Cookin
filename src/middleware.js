import { NextResponse } from "next/server";

export async function middleware(request) {
  // Client-side pages (/profile, /dashboard, etc.) manage authentication via AuthContext.
  // We pass through all requests to avoid SSR cookie redirection loops.
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/favorites/:path*",
    "/meal-planner/:path*",
    "/grocery-list/:path*",
    "/profile/:path*",
    "/admin/:path*"
  ],
};
