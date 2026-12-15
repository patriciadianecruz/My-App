import { NextResponse } from "next/server";

export async function proxy(request) {
  const session = request.cookies.get("avasia_session")?.value;

  if (!session) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  const backendUrl = process.env.NEXT_PUBLIC_NEST_API_URL || "http://localhost:3001";
  try {
    const response = await fetch(`${backendUrl}/api/auth/profile`, {
      headers: { cookie: `avasia_session=${encodeURIComponent(session)}` },
      cache: "no-store",
    });
    if (!response.ok) return NextResponse.redirect(new URL("/login", request.url));
  } catch {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/home/:path*", "/settings/:path*"],
};
