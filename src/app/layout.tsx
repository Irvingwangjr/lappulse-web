import type { Metadata } from "next";
import { AnalyticsProvider } from "@/components/AnalyticsProvider";
import "./globals.css";

const SITE_URL = "https://lappulse-web.vercel.app";
const TESTFLIGHT_URL = "https://testflight.apple.com/join/mNpUfWnd";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "LapPulse — Swim & SWOLF Telemetry for Apple Watch",
    template: "%s | LapPulse",
  },
  description:
    "Fix missed pool laps in 1 tap, strip wall-rest from your active pace, adapt your dashboard by swim goal, and analyze SWOLF & CSS — 100% on-device with Apple Health.",
  alternates: {
    canonical: "/",
  },
  keywords: [
    "Apple Watch missed swim lap",
    "fix Apple Watch swimming distance",
    "SWOLF calculator",
    "Critical Swim Speed CSS calculator",
    "Apple Watch swim telemetry app",
    "LapPulse",
  ],
  openGraph: {
    title: "LapPulse — Swim & SWOLF Telemetry",
    description:
      "True active swim pace, 1-tap missed lap correction, goal-driven dashboards, and SWOLF diagnostics for Apple Watch swimmers.",
    url: SITE_URL,
    siteName: "LapPulse",
    type: "website",
  },
};

const JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "LapPulse: Swim & SWOLF Log",
    applicationCategory: "HealthApplication",
    operatingSystem: "iOS 17.0 or later",
    url: SITE_URL,
    downloadUrl: TESTFLIGHT_URL,
    description:
      "100% on-device swimming telemetry companion for Apple Watch. Strip wall-rest from active pace, repair missed pool turns non-destructively without touching Apple Health, track Month/Quarter/Year history, and analyze SWOLF, DPS, and CSS.",
    featureList: [
      "1-tap non-destructive Lap Fixer (Apple Health untouched)",
      "True active swim pace with wall-rest stripped",
      "Month, Quarter, and Year swim history navigation",
      "4-goal adaptive dashboard (Habit, Fat Burn, Speed & SWOLF, Triathlon)",
      "SWOLF, DPS, and CSS 400m/200m diagnostics",
      "100% on-device privacy with CSV and Garmin .FIT 2.0 export",
    ],
    offers: [
      {
        "@type": "Offer",
        name: "Pro Yearly Pass",
        price: "14.99",
        priceCurrency: "USD",
      },
      {
        "@type": "Offer",
        name: "Early Supporter Lifetime",
        price: "29.99",
        priceCurrency: "USD",
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Can you fix missed swimming laps recorded by Apple Watch without modifying Apple Health?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. LapPulse applies a non-destructive Local Override layer on top of your imported Apple Health workout, recalculating total distance, active pace, SWOLF, PRs, CSV, and Garmin .FIT exports without altering or deleting the original Apple Health record.",
        },
      },
      {
        "@type": "Question",
        name: "Does LapPulse work with Garmin, COROS, Suunto, or manual pool logging?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "LapPulse syncs directly with Apple Watch and any watch (Garmin, COROS, Suunto) that writes swimming workouts to Apple Health. Swimmers without a watch can choose Pool Clock / Manual mode during onboarding for a manual-first hub with multi-stroke presets.",
        },
      },
      {
        "@type": "Question",
        name: "Is my heart rate or swimming data uploaded to a cloud server?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. LapPulse requires zero account registration and stores all workouts, heart rate, and lap telemetry 100% on-device in compliance with Apple HealthKit privacy guidelines.",
        },
      },
    ],
  },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />
      </head>
      <body className="min-h-screen bg-background font-sans text-foreground antialiased selection:bg-sky-500/20 selection:text-sky-900 dark:selection:text-sky-100">
        {children}
        <AnalyticsProvider />
      </body>
    </html>
  );
}
