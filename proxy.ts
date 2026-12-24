import { NextResponse, type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/proxy";

export async function proxy(request: NextRequest) {
  const { response, user } = await updateSession(request);
  const { pathname, searchParams } = request.nextUrl;
  const go = (path: string, search = "") => { const url = request.nextUrl.clone(); url.pathname = path; url.search = search; return NextResponse.redirect(url); };
  if (pathname.startsWith("/dashboard") && !user) return go("/login");
  if ((pathname === "/login" || pathname === "/signup") && user) {
    const plan = searchParams.get("plan");
    return plan ? go("/checkout", `?plan=${encodeURIComponent(plan)}`) : go("/dashboard");
  }
  return response;
}
export const config = { matcher: ["/dashboard/:path*", "/login", "/signup"] };
