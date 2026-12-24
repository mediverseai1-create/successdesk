/* Public origin of the site. Behind Hostinger's proxy, request.url can report localhost, so never rely on it alone. */
export function siteOrigin(request: Request): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "");
  if (configured) return configured;
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (!host) return new URL(request.url).origin;
  const local = /^(localhost|127\.0\.0\.1)(:|$)/.test(host);
  return `${request.headers.get("x-forwarded-proto")?.split(",")[0] ?? (local ? "http" : "https")}://${host}`;
}
export const safePath = (v: string | null | undefined, fallback = "/dashboard") => (v && v.startsWith("/") && !v.startsWith("//") && !v.includes("\\") ? v : fallback);
