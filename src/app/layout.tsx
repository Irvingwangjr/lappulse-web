import type { Metadata } from "next";
import { AnalyticsProvider } from "@/components/AnalyticsProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "LapPulse — Swim & SWOLF Telemetry for Apple Watch",
  description:
    "Fix missed pool laps in 1 tap, strip wall-rest from your active pace, adapt your dashboard by swim goal, and analyze SWOLF & CSS — 100% on-device with Apple Health.",
  openGraph: {
    title: "LapPulse — Swim & SWOLF Telemetry",
    description:
      "True active swim pace, 1-tap missed lap correction, goal-driven dashboards, and SWOLF diagnostics for Apple Watch swimmers.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className="min-h-screen bg-background font-sans text-foreground antialiased selection:bg-sky-500/20 selection:text-sky-900 dark:selection:text-sky-100">
        {children}
        <AnalyticsProvider />
      </body>
    </html>
  );
}
