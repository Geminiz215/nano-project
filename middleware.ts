import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // 🚦 Jalankan hanya untuk route api/transactions
  if (pathname.startsWith("/api/transactions")) {
    console.log(`[API] ${req.method} ${pathname}`);

    // ✅ contoh: cek token dari header Authorization
    const authHeader = req.headers.get("authorization");
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json(
        { error: "Unauthorized, missing token" },
        { status: 401 }
      );
    }

    const token = authHeader.split(" ")[1];
    // TODO: verify token (JWT misalnya)
    if (token !== process.env.API_SECRET) {
      return NextResponse.json(
        { error: "Forbidden, invalid token" },
        { status: 403 }
      );
    }
  }

  return NextResponse.next();
}

// 🔥 Tentukan matcher agar hanya aktif di /api/transactions/*
export const config = {
  matcher: ["/api/transactions/:path*"],
};
