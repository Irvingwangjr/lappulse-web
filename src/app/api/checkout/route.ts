import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { getCreemConfig, signCreemPayload } from "@/lib/creem";

const PLAN_PRICES: Record<string, { label: string; amountUsd: string }> = {
  pro_yearly: { label: "LapPulse Pro Yearly", amountUsd: "$14.99" },
  pro_lifetime: { label: "LapPulse Pro Lifetime", amountUsd: "$29.99" },
};

export async function POST(request: Request) {
  let body: { plan?: string; email?: string };
  try {
    body = (await request.json()) as { plan?: string; email?: string };
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload" }, { status: 400 });
  }

  const plan = body.plan ?? "pro_lifetime";
  if (!PLAN_PRICES[plan]) {
    return NextResponse.json({ error: "Unsupported plan" }, { status: 400 });
  }

  const origin =
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
    new URL(request.url).origin;

  const creem = getCreemConfig();
  const requestId = `lp_${crypto.randomBytes(6).toString("hex")}`;

  // 1. Live / Test Creem.io MoR Checkout when API key & Product ID are configured
  if (creem.isLiveConfigured) {
    try {
      const upstream = await fetch(`${creem.apiBase}/v1/checkouts`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": creem.apiKey,
        },
        body: JSON.stringify({
          product_id: creem.productIdPro,
          request_id: requestId,
          success_url: `${origin}/checkout/sandbox?status=live_return&session=${requestId}&plan=${plan}`,
          metadata: { plan, source: "lappulse-web" },
        }),
      });

      const payload = (await upstream.json()) as { checkout_url?: string; message?: string };
      if (!upstream.ok || !payload.checkout_url) {
        return NextResponse.json(
          { error: payload.message || "Creem checkout creation failed" },
          { status: 502 }
        );
      }

      return NextResponse.json({
        mode: "live",
        requestId,
        checkoutUrl: payload.checkout_url,
      });
    } catch {
      return NextResponse.json(
        { error: "Failed to reach Creem checkout API" },
        { status: 502 }
      );
    }
  }

  // 2. Built-in Sandbox Checkout Simulator (zero external keys needed to verify end-to-end flow!)
  const sampleEvent = JSON.stringify({
    eventType: "checkout.completed",
    id: `evt_${crypto.randomBytes(6).toString("hex")}`,
    object: {
      request_id: requestId,
      plan,
      amount_display: PLAN_PRICES[plan].amountUsd,
      status: "paid",
      provider: "creem_sandbox",
    },
  });
  const demoSignature = signCreemPayload(sampleEvent, creem.webhookSecret);

  const params = new URLSearchParams({
    session: requestId,
    plan,
    payload: Buffer.from(sampleEvent, "utf8").toString("base64url"),
    sig: demoSignature,
  });

  return NextResponse.json({
    mode: "sandbox",
    requestId,
    checkoutUrl: `${origin}/checkout/sandbox?${params.toString()}`,
  });
}
