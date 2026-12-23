import crypto from "node:crypto";

/** Verifies a Stripe-Signature header (t=timestamp,v1=hmac) against the raw request body. */
export function verifyStripeSignature(raw: string, header: string | null, secret: string, toleranceSec = 300, nowSec = Date.now() / 1000): boolean {
  if (!header || !secret) return false;
  let t = ""; const sigs: string[] = [];
  for (const part of header.split(",")) {
    const i = part.indexOf("="); if (i < 0) continue;
    const k = part.slice(0, i).trim(), v = part.slice(i + 1).trim();
    if (k === "t") t = v; else if (k === "v1") sigs.push(v);
  }
  const ts = Number(t);
  if (!t || !Number.isFinite(ts) || sigs.length === 0) return false;
  if (Math.abs(nowSec - ts) > toleranceSec) return false;
  const expected = crypto.createHmac("sha256", secret).update(`${t}.${raw}`).digest();
  return sigs.some((s) => {
    if (!/^[0-9a-f]{64}$/i.test(s)) return false;
    return crypto.timingSafeEqual(expected, Buffer.from(s, "hex"));
  });
}

/** Plan price in cents (USD, before discounts) -> plan id. Must match the three Stripe payment links. */
export const PLAN_BY_AMOUNT: Record<number, "growth" | "scale" | "enterprise"> = { 4700: "growth", 5700: "scale", 9700: "enterprise" };
