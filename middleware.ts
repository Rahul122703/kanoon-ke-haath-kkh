// export { default } from "next-auth/middleware"

import { NextRequest, NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";

export async function middleware(req: NextRequest) {
  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });

  if (!token) {
    return NextResponse.redirect(new URL("/signin", req.url));
  }

  // Only allow admins to access upload_blog API route
  if (req.nextUrl.pathname.startsWith("/api/v1/blogs") && token.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden: Admins only" }, { status: 403 });
  }

  return NextResponse.next();
}


export const config = { matcher: ["/articles", "/api/v1/blogs"] }