import type { Metadata } from "next";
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
    <html lang="zh-CN" className="dark">
      <body className="min-h-screen bg-background font-sans text-foreground antialiased selection:bg-sky-400/25 selection:text-sky-200">
        {children}
      </body>
    </html>
  );
}
