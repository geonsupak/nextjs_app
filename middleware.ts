import { auth } from "@/lib/auth";
import { NextResponse } from "next/server";

const protectedRoutes = ["/dashboard", "/settings"];
const authRoutes = ["/login", "/register"];

export default auth((req) => {
  const { nextUrl, auth: session } = req;
  const isLoggedIn = !!session;
  const isProtectedRoute = protectedRoutes.some((r) => nextUrl.pathname.startsWith(r));
  const isAuthRoute = authRoutes.some((r) => nextUrl.pathname.startsWith(r));

  // 보호된 라우트에 미인증 접근 → 로그인 페이지로
  if (isProtectedRoute && !isLoggedIn) {
    return NextResponse.redirect(new URL("/login", nextUrl));
  }

  // 이미 로그인한 상태로 auth 페이지 접근 → 대시보드로
  if (isAuthRoute && isLoggedIn) {
    return NextResponse.redirect(new URL("/dashboard", nextUrl));
  }

  return NextResponse.next();
});

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|public).*)"],
};
