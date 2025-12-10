import { NextResponse } from 'next/server'
import { verifyToken } from './lib/auth';

export async function middleware(request) {
  const token = request.cookies.get("token")?.value;
  const path = request.nextUrl.pathname.startsWith('/auth') || request.nextUrl.pathname.startsWith('/auth')

  const payload = await verifyToken(token);
  if (payload && path) {
    return NextResponse.redirect(new URL('/', request.url))

  }

  if (!payload && !path) {
    return NextResponse.redirect(new URL('/auth/login', request.url))

  }

  if (request.nextUrl.pathname.startsWith('/my-orders') && payload.role !== "user") {
    return NextResponse.redirect(new URL("/", request.url));
  }
  if (request.nextUrl.pathname.startsWith('/admin') && payload.role !== "admin") {
    return NextResponse.redirect(new URL("/", request.url));
  }
}

export const config = {
  matcher: ['/checkout', '/my-orders', '/admin/:path*', '/auth/:path*'],
}