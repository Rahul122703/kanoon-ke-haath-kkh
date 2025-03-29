import { NextResponse } from 'next/server';
import { NextRequestWithAuth, withAuth } from 'next-auth/middleware';

export default async function middleware(req: NextRequestWithAuth) {
  console.log("Middleware is running for:", req.nextUrl.pathname);

  return new NextResponse(
    JSON.stringify({ message: "Middleware executed successfully", path: req.nextUrl.pathname }),
    { status: 200, headers: { "Content-Type": "application/json" } }
  );
}

export const config = {
  matcher: ['app/api/v1/:path*'],
};
