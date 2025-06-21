// export { default } from "next-auth/middleware"

import { NextRequest, NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";

export async function middleware(req: NextRequest) {
const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
if (!token) {
    return NextResponse.redirect(new URL("/signup", req.url));
}

// Only allow admins to access postblog page
if ((req.nextUrl.pathname.startsWith("/postblog") || req.nextUrl.pathname.startsWith("/translate")) && token.role !== "ADMIN") {
    return NextResponse.redirect(new URL("/unauthorized", req.url)); // redirect to page not found, msg change to you need to be an admin to access this page.
}

return NextResponse.next();
}

export const config = {
  matcher: [
    "/postblog/:path*",
    "/information/:path*",
    "/translate/:path*"
  ]
};