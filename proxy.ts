import { NextResponse, type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/proxy";
export async function proxy(request: NextRequest) {
  const { response, user } = await updateSession(request);
  const path = request.nextUrl.pathname;
  if (path.startsWith("/dashboard") && !user) return NextResponse.redirect(new URL("/login", request.url));
  if ((path === "/login" || path === "/signup") && user) return NextResponse.redirect(new URL("/dashboard", request.url));
  return response;
}
export const config = { matcher: ["/dashboard/:path*", "/login", "/signup"] };
