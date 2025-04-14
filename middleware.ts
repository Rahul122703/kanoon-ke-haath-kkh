import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";

export async function middleware(req: NextRequest) {
    const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });

    // If user is not authenticated, redirect to login
    if (!token) {
        return NextResponse.redirect(new URL("/login", req.url));
    }

    // Restrict access to /admin routes for non-admin users
    if (req.nextUrl.pathname.startsWith("/admin") && token.role !== "admin") {
        return NextResponse.redirect(new URL("/", req.url)); // Redirect unauthorized users
    }

    return NextResponse.next();
}

export const config = {
    matcher: ["/articles", "/admin/:path*"], // Apply middleware to these routes
};
