import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Download, ShieldCheck, Watch } from "lucide-react";

const TESTFLIGHT_URL = "https://testflight.apple.com/join/mNpUfWnd";
const PAGE_URL = "https://lappulse-web.vercel.app/guides/fix-missed-apple-watch-swim-laps";

export const metadata: Metadata = {
  title: "How to Fix Missed Apple Watch Swimming Laps (Without Corrupting Apple Health)",
  description:
    "Why Apple Watch under-counts or over-counts pool lengths (soft turns, kickboard drills, lane traffic) and how to repair your swim distance, active pace, SWOLF, and .FIT exports non-destructively.",
  alternates: { canonical: "/guides/fix-missed-apple-watch-swim-laps" },
  openGraph: {
    title: "Fix Missed Apple Watch Swimming Laps Without Breaking Apple Health",
    description:
      "Learn why Apple Watch misses pool flip turns and how LapPulse repairs missed lengths in 1 tap with zero mutation to Apple Health.",
    url: PAGE_URL,
    type: "article",
  },
};

const ARTICLE_LD = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "How to Fix Missed Apple Watch Swimming Laps Without Corrupting Apple Health",
  description:
    "Root causes of missed pool lengths on Apple Watch and how non-destructive Local Override fixes distance, active pace, SWOLF, and Garmin .FIT exports.",
  url: PAGE_URL,
  author: { "@type": "Organization", name: "LapPulse" },
  publisher: { "@type": "Organization", name: "LapPulse" },
};

export default function FixMissedSwimLapsGuide() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ARTICLE_LD) }}
      />

      <header className="sticky top-0 z-20 border-b border-border bg-background/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-5 py-3.5">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-primary"
          >
            <ArrowLeft className="size-4" />
            LapPulse Home
          </Link>
          <a
            href={TESTFLIGHT_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-1.5 text-xs font-semibold text-primary-foreground hover:opacity-90"
          >
            <Download className="size-3.5" />
            Join TestFlight Beta
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-5 py-14 sm:py-20">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-sky-600 dark:text-sky-400">
          Apple Watch Swimming Telemetry Guide · 2026
        </p>
        <h1 className="mt-3 text-3xl font-extrabold leading-tight tracking-[-0.03em] sm:text-5xl">
          How to Fix Missed Apple Watch Swimming Laps Without Corrupting Apple Health
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
          You swam a clean 2,000 meters, hit end on your Apple Watch, and it reads{" "}
          <strong>1,950 m</strong>. Apple&apos;s Fitness app offers no way to edit individual pool
          lengths after a workout finishes. Here is why it happens and how to fix your totals
          cleanly.
        </p>

        {/* Direct Answer Summary Box */}
        <section className="mt-8 rounded-2xl border border-sky-500/25 bg-sky-50/70 p-6 dark:bg-sky-950/30">
          <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-sky-700 dark:text-sky-300">
            <Watch className="size-4" />
            Short Answer
          </h2>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-foreground/90">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-600" />
              <span>
                <strong>Apple Fitness cannot edit lap counts directly</strong>—Apple Health
                treats synced workout samples as immutable records.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-600" />
              <span>
                <strong>Avoid deleting and re-entering the whole workout manually</strong>, which
                destroys heart-rate series, stroke types, and per-length splits.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-600" />
              <span>
                <strong>Use a non-destructive override layer (LapPulse Lap Fixer)</strong>: add
                or subtract missed lengths in 1 tap so total distance, active pace, SWOLF, PRs,
                CSV, and Garmin <code>.FIT 2.0</code> exports update automatically while leaving
                Apple Health untouched.
              </span>
            </li>
          </ul>
        </section>

        <article className="mt-10 space-y-8 text-sm leading-7 text-foreground/90 sm:text-base">
          <section>
            <h2 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
              1. The 4 Most Common Reasons Apple Watch Misses a Pool Length
            </h2>
            <div className="mt-4 overflow-x-auto rounded-2xl border border-border bg-card">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-border bg-muted/50 text-xs uppercase text-muted-foreground">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Pool Scenario</th>
                    <th className="px-4 py-3 font-semibold">Watch Sensor Effect</th>
                    <th className="px-4 py-3 font-semibold">Typical Error</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  <tr>
                    <td className="px-4 py-3 font-medium">Soft wall push-off / crowded lane</td>
                    <td className="px-4 py-3 text-muted-foreground">
                      Accelerometer misses the sharp deceleration-to-glide spike.
                    </td>
                    <td className="px-4 py-3 font-mono text-amber-600 dark:text-amber-300">
                      -1 length (-25m / -50m)
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium">Mid-lane stop to pass a swimmer</td>
                    <td className="px-4 py-3 text-muted-foreground">
                      Sudden pause + restart mimics a wall turnaround.
                    </td>
                    <td className="px-4 py-3 font-mono text-amber-600 dark:text-amber-300">
                      +1 phantom length
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium">Kickboard or single-arm drills</td>
                    <td className="px-4 py-3 text-muted-foreground">
                      Wrist stays stationary without stroke-cycle gyroscope signature.
                    </td>
                    <td className="px-4 py-3 font-mono text-amber-600 dark:text-amber-300">
                      Drill distance dropped
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium">Wrong pool length preset (25m vs 50m)</td>
                    <td className="px-4 py-3 text-muted-foreground">
                      Every valid turn multiplies by the wrong pool length.
                    </td>
                    <td className="px-4 py-3 font-mono text-amber-600 dark:text-amber-300">
                      2× or 0.5× distance
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
              2. How Non-Destructive Lap Repair Works in LapPulse
            </h2>
            <p className="mt-3 text-muted-foreground">
              Instead of mutating or deleting your Apple Health workout, <strong>LapPulse</strong>{" "}
              stores a lightweight <strong>Local Override</strong> on your iPhone. When you tap{" "}
              <code>+1 Lap</code> (or remove a phantom lap), LapPulse keeps every raw heart-rate
              sample and rest interval intact, recalculates your pure active pace per 100m (with
              wall rest stripped), updates your monthly/quarterly/yearly distance rings and PRs,
              and writes the corrected splits into CSV and Garmin <code>.FIT 2.0</code> exports.
              You can revert to the untouched Apple Health original in one tap anytime.
            </p>
          </section>
        </article>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-card p-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              <ShieldCheck className="size-4" />
              100% On-Device · Apple Health Never Mutated
            </div>
            <p className="mt-1 text-base font-bold text-foreground">
              Try the live Lap Fixer simulator on our homepage or join TestFlight Build #21.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/guides/swolf-and-css-swim-guide"
              className="rounded-full border border-border px-4 py-2 text-xs font-semibold text-foreground hover:bg-muted"
            >
              SWOLF & CSS Guide
            </Link>
            <a
              href={TESTFLIGHT_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-primary px-5 py-2 text-xs font-bold text-primary-foreground hover:opacity-90"
            >
              <Download className="size-3.5" />
              Join TestFlight Beta
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}
