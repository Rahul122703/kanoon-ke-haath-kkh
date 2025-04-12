// export { default } from "next-auth/middleware"

import { NextRequest, NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";

export async function middleware(req: NextRequest) {
const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
console.log(token)
if (!token) {
    return NextResponse.redirect(new URL("/signup", req.url));
}

// Only allow admins to access postblog page
if (req.nextUrl.pathname.startsWith("/postblog") && token.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden: Admins only" }, { status: 403 });
}

return NextResponse.next();
}

export const config = { matcher: ["/articles", "/postblog"] }