import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";

// Routes that require authentication
const protectedRoutes = ["/admin", "/community"];

// Routes that are public (no auth required)
const publicRoutes = ["/admin/login", "/auth/community-signin", "/api/auth"];

export async function proxy(request: NextRequest) {
    const { pathname } = request.nextUrl;

    // Check if this is a public route
    const isPublicRoute = publicRoutes.some((route) => pathname.startsWith(route));
    if (isPublicRoute) {
        return NextResponse.next();
    }

    // Check if this is a protected route
    const isProtectedRoute = protectedRoutes.some((route) => pathname.startsWith(route));
    if (!isProtectedRoute) {
        return NextResponse.next();
    }

    // Get the JWT token
    const token = await getToken({
        req: request,
        secret: process.env.NEXTAUTH_SECRET,
    });

    // If no token and trying to access protected route, redirect to appropriate login
    if (!token) {
        // Use community sign-in for community routes, admin login for admin routes
        const isCommunityRoute = pathname.startsWith("/community");
        const loginPath = isCommunityRoute ? "/auth/community-signin" : "/admin/login";

        const loginUrl = new URL(loginPath, request.url);
        loginUrl.searchParams.set("callbackUrl", pathname);
        return NextResponse.redirect(loginUrl);
    }

    return NextResponse.next();
}

export const config = {
    matcher: [
        // Match all admin routes
        "/admin/:path*",
        // Match all community routes
        "/community/:path*",
        // Match API routes that need protection
        "/api/admin/:path*",
    ],
};

