import { Suspense } from "react";
import { SandboxCheckoutClient } from "@/components/SandboxCheckoutClient";

export default function SandboxCheckoutPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center text-sm text-white/50">
          Loading sandbox checkout…
        </div>
      }
    >
      <SandboxCheckoutClient />
    </Suspense>
  );
}
