import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LapPulse — Swim & SWOLF Telemetry for Apple Watch",
  description:
    "Fix missed pool laps in 1 tap, strip wall-rest from your active pace, and analyze SWOLF efficiency — 100% on-device with Apple Health.",
  openGraph: {
    title: "LapPulse — Swim & SWOLF Telemetry",
    description:
      "True active swim pace, 1-tap missed lap correction, and SWOLF diagnostics for Apple Watch swimmers.",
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
      <body className="min-h-screen bg-[#05070B] font-sans text-white antialiased selection:bg-sky-400/25 selection:text-sky-200">
        {children}
      </body>
    </html>
  );
}
