import { NextResponse } from "next/server";
import { getCreemConfig, verifyCreemSignature } from "@/lib/creem";

export async function POST(request: Request) {
  const rawBody = await request.text();
  const signature = request.headers.get("creem-signature");
  const creem = getCreemConfig();

  if (!verifyCreemSignature(rawBody, signature, creem.webhookSecret)) {
    return NextResponse.json(
      { ok: false, error: "Invalid creem-signature HMAC" },
      { status: 401 }
    );
  }

  let event: { eventType?: string; id?: string; object?: Record<string, unknown> };
  try {
    event = JSON.parse(rawBody) as {
      eventType?: string;
      id?: string;
      object?: Record<string, unknown>;
    };
  } catch {
    return NextResponse.json({ ok: false, error: "Malformed JSON" }, { status: 400 });
  }

  return NextResponse.json({
    ok: true,
    verified: true,
    mode: creem.isLiveConfigured ? "live" : "sandbox",
    eventId: event.id ?? "unknown",
    eventType: event.eventType ?? "unknown",
    fulfillment: {
      entitlementGranted: event.eventType === "checkout.completed",
      plan: event.object?.plan ?? "pro",
      requestId: event.object?.request_id ?? null,
    },
    receivedAt: new Date().toISOString(),
  });
}
