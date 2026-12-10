"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { ArrowLeft, CheckCircle2, ShieldCheck } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export function SandboxCheckoutClient() {
  const searchParams = useSearchParams();
  const session = searchParams.get("session") ?? "lp_demo";
  const plan = searchParams.get("plan") ?? "pro_lifetime";
  const encodedPayload = searchParams.get("payload") ?? "";
  const sig = searchParams.get("sig") ?? "";

  const decodedPayload = useMemo(() => {
    if (!encodedPayload) return "";
    try {
      const normalized = encodedPayload.replace(/-/g, "+").replace(/_/g, "/");
      return atob(normalized);
    } catch {
      return "";
    }
  }, [encodedPayload]);

  const [busy, setBusy] = useState(false);
  const [receipt, setReceipt] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const triggerWebhook = async () => {
    if (!decodedPayload || !sig) {
      setError("Missing signed sandbox payload.");
      return;
    }
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/webhook/creem", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "creem-signature": sig,
        },
        body: decodedPayload,
      });
      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.error || "Webhook verification failed");
      }
      setReceipt(JSON.stringify(json, null, 2));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to verify webhook");
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col justify-center px-5 py-16">
      <Card className="border-border bg-card shadow-[0_24px_80px_rgba(0,0,0,0.65)]">
        <CardHeader className="flex flex-row items-center justify-between gap-2">
          <div className="flex flex-col gap-1">
            <CardTitle className="flex items-center gap-2 text-lg">
              <ShieldCheck className="size-5 text-sky-400" />
              <span>Creem Sandbox Checkout</span>
            </CardTitle>
            <CardDescription className="text-xs">
              HMAC-SHA256 Webhook Fulfillment Verification
            </CardDescription>
          </div>
          <Badge className="border border-sky-400/35 bg-sky-400/15 font-mono text-xs text-sky-300">
            {plan}
          </Badge>
        </CardHeader>

        <CardContent className="flex flex-col gap-5">
          <p className="text-sm leading-relaxed text-muted-foreground">
            由于当前未配置真实 <code className="font-mono text-foreground">CREEM_API_KEY</code>，
            <code className="font-mono text-foreground">POST /api/checkout</code> 自动生成了带 HMAC-SHA256
            签名的沙箱结账会话。点击下方按钮可直接触发真实{" "}
            <code className="font-mono text-foreground">POST /api/webhook/creem</code> 验签并下发权益回执。
          </p>

          <div className="rounded-xl border border-border bg-black/40 p-4 font-mono text-xs text-foreground/80">
            <div>session_id: {session}</div>
            <div className="mt-1 truncate">creem-signature: {sig || "—"}</div>
          </div>

          {error && (
            <Alert variant="destructive">
              <AlertDescription className="text-xs">{error}</AlertDescription>
            </Alert>
          )}

          {receipt && (
            <div className="flex flex-col gap-2">
              <Separator />
              <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-300">
                <CheckCircle2 className="size-4" />
                <span>/api/webhook/creem 实时返回（HMAC-SHA256 Verified）</span>
              </div>
              <pre className="overflow-x-auto rounded-xl border border-emerald-400/25 bg-emerald-950/25 p-4 font-mono text-xs text-emerald-200">
                {receipt}
              </pre>
            </div>
          )}
        </CardContent>

        <CardFooter className="flex flex-wrap items-center gap-3 border-t border-border pt-5">
          <Button
            type="button"
            size="lg"
            className="rounded-full font-bold"
            disabled={busy || Boolean(receipt)}
            onClick={triggerWebhook}
          >
            {receipt && <CheckCircle2 data-icon="inline-start" />}
            {busy ? "正在验证 Webhook 签名…" : receipt ? "Webhook 验签通过" : "模拟支付成功并回调 Webhook"}
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="rounded-full"
            render={<Link href="/" />}
          >
            <ArrowLeft data-icon="inline-start" />
            返回首页
          </Button>
        </CardFooter>
      </Card>
    </main>
  );
}
