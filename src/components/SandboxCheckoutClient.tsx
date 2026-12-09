"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";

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
      <div className="rounded-2xl border border-white/10 bg-[#0B1018] p-7">
        <div className="flex items-center justify-between gap-2">
          <h1 className="text-xl font-bold text-white">Creem Sandbox Checkout</h1>
          <span className="rounded-full border border-sky-400/35 bg-sky-400/10 px-3 py-1 font-mono text-xs font-semibold text-sky-300">
            {plan}
          </span>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-white/65">
          由于当前环境变量未配置真实 <code className="font-mono text-white/90">CREEM_API_KEY</code>，
          <code className="font-mono text-white/90">POST /api/checkout</code> 自动生成了带 HMAC-SHA256
          签名的沙箱结账会话。点击下方按钮可直接触发真实{" "}
          <code className="font-mono text-white/90">POST /api/webhook/creem</code> 验签回调。
        </p>

        <div className="mt-5 rounded-xl border border-white/10 bg-black/40 p-4 font-mono text-xs text-white/75">
          <div>session_id: {session}</div>
          <div className="mt-1 truncate">creem-signature: {sig || "—"}</div>
        </div>

        {error && (
          <div className="mt-4 rounded-xl border border-rose-400/30 bg-rose-500/10 px-4 py-3 text-xs text-rose-200">
            {error}
          </div>
        )}

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            type="button"
            disabled={busy || Boolean(receipt)}
            onClick={triggerWebhook}
            className="rounded-full bg-white px-5 py-2.5 text-sm font-bold text-[#05070B] transition hover:bg-sky-200 disabled:opacity-50"
          >
            {busy ? "正在验证 Webhook 签名…" : receipt ? "Webhook 验签通过 ✓" : "模拟支付成功并回调 Webhook"}
          </button>
          <Link
            href="/"
            className="rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold text-white/80 transition hover:border-white/35 hover:text-white"
          >
            返回首页
          </Link>
        </div>

        {receipt && (
          <div className="mt-6">
            <div className="mb-2 text-xs font-semibold text-emerald-300">
              /api/webhook/creem 实时返回（HMAC-SHA256 Verified）：
            </div>
            <pre className="overflow-x-auto rounded-xl border border-emerald-400/25 bg-emerald-950/25 p-4 font-mono text-xs text-emerald-200">
              {receipt}
            </pre>
          </div>
        )}
      </div>
    </main>
  );
}
