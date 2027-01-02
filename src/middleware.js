import { NextResponse } from "next/server";
import { jwtVerify } from "jose";
// Sends visitors without a valid login cookie to the admin login page
export async function middleware(req) {
  if (req.nextUrl.pathname === "/admin/login") return NextResponse.next();
  const t = req.cookies.get("admin_token")?.value;
  let ok = false;
  if (t && process.env.JWT_SECRET) { try { await jwtVerify(t, new TextEncoder().encode(process.env.JWT_SECRET)); ok = true; } catch {} }
  return ok ? NextResponse.next() : NextResponse.redirect(new URL("/admin/login", req.url));
}
export const config = { matcher: ["/admin/:path*"] };
