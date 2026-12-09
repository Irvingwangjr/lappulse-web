import crypto from "node:crypto";

export interface CheckoutRequestInput {
  plan: "pro_yearly" | "pro_lifetime";
  email?: string;
}

export interface CreemConfig {
  apiKey: string;
  productIdPro: string;
  webhookSecret: string;
  apiBase: string;
  isLiveConfigured: boolean;
}

export function getCreemConfig(): CreemConfig {
  const apiKey = (process.env.CREEM_API_KEY ?? "").trim();
  const productIdPro = (process.env.CREEM_PRODUCT_ID_PRO ?? "").trim();
  const webhookSecret = (process.env.CREEM_WEBHOOK_SECRET ?? "lappulse_sandbox_webhook_secret").trim();
  const apiBase = (process.env.CREEM_API_BASE ?? "https://test-api.creem.io").trim().replace(/\/+$/, "");

  return {
    apiKey,
    productIdPro,
    webhookSecret,
    apiBase,
    isLiveConfigured: apiKey.length > 0 && productIdPro.length > 0,
  };
}

export function signCreemPayload(rawBody: string, secret: string): string {
  return crypto.createHmac("sha256", secret).update(rawBody, "utf8").digest("hex");
}

export function verifyCreemSignature(rawBody: string, signatureHeader: string | null, secret: string): boolean {
  if (!signatureHeader || !secret) return false;
  const expected = signCreemPayload(rawBody, secret);
  const a = Buffer.from(signatureHeader.trim(), "utf8");
  const b = Buffer.from(expected, "utf8");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}
