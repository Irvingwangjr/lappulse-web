import { NextResponse } from "next/server";
import { getCreemConfig } from "@/lib/creem";

export async function GET() {
  const creem = getCreemConfig();
  return NextResponse.json({
    ok: true,
    service: "lappulse-web",
    runtime: "nextjs-serverless",
    creemMode: creem.isLiveConfigured ? "live" : "sandbox",
    timestamp: new Date().toISOString(),
  });
}
