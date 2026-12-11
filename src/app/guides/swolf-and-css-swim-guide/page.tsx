import type { Metadata } from "next";
import Link from "next/link";
import { Activity, ArrowLeft, ArrowRight, Download } from "lucide-react";

const TESTFLIGHT_URL = "https://testflight.apple.com/join/mNpUfWnd";
const PAGE_URL = "https://lappulse-web.vercel.app/guides/swolf-and-css-swim-guide";

export const metadata: Metadata = {
  title: "SWOLF & Critical Swim Speed (CSS 400m/200m) Formula & Benchmark Guide",
  description:
    "Exact SWOLF and Critical Swim Speed (CSS) formulas, 25m and 50m pool efficiency benchmarks, and threshold training pace zones for freestyle swimmers and triathletes.",
  alternates: { canonical: "/guides/swolf-and-css-swim-guide" },
  openGraph: {
    title: "SWOLF & CSS 400m/200m Swimming Formula & Benchmark Tables",
    description:
      "Calculate your swimming efficiency (SWOLF) and aerobic threshold pace (CSS) with real pool benchmarks.",
    url: PAGE_URL,
    type: "article",
  },
};

const ARTICLE_LD = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "SWOLF & Critical Swim Speed (CSS 400m/200m) Formula & Benchmark Guide",
  description:
    "Exact mathematical formulas, 25m vs 50m pool SWOLF tables, and CSS 400/200 threshold training zones for lap swimmers.",
  url: PAGE_URL,
  author: { "@type": "Organization", name: "LapPulse" },
  publisher: { "@type": "Organization", name: "LapPulse" },
};

export default function SwolfAndCssGuide() {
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
          <Link
            href="/#swolf-lab"
            className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-1.5 text-xs font-semibold text-primary-foreground hover:opacity-90"
          >
            Open Free SWOLF & CSS Calculator
            <ArrowRight className="size-3.5" />
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-5 py-14 sm:py-20">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-sky-600 dark:text-sky-400">
          Swim Efficiency & Threshold Pacing Reference
        </p>
        <h1 className="mt-3 text-3xl font-extrabold leading-tight tracking-[-0.03em] sm:text-5xl">
          SWOLF &amp; Critical Swim Speed (CSS 400/200) Complete Guide
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
          Two numbers govern almost every measurable jump in freestyle swimming:{" "}
          <strong>SWOLF</strong> (how efficiently each stroke moves you down the lane) and{" "}
          <strong>CSS</strong> (your sustainable aerobic threshold pace per 100m).
        </p>

        {/* Exact Formulas Card */}
        <section className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-sky-500/25 bg-sky-50/70 p-5 dark:bg-sky-950/30">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-sky-700 dark:text-sky-300">
              <Activity className="size-4" />
              SWOLF Formula
            </div>
            <p className="mt-2 font-mono text-sm font-bold text-foreground">
              SWOLF = Seconds per Length + Strokes per Length
            </p>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              Lower is better. Note that a 25m SWOLF score cannot be compared directly to a 50m
              pool score—always compare within the same pool length.
            </p>
          </div>

          <div className="rounded-2xl border border-emerald-500/25 bg-emerald-50/70 p-5 dark:bg-emerald-950/30">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-emerald-700 dark:text-emerald-300">
              <Activity className="size-4" />
              CSS (400m / 200m Test) Formula
            </div>
            <p className="mt-2 font-mono text-sm font-bold text-foreground">
              CSS Pace / 100m = (T400 − T200) / 2
            </p>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              Swim a max-effort 400m (T400 in seconds), recover 5–8 minutes, then swim a max-effort
              200m (T200). Halving the difference yields your threshold pace per 100m.
            </p>
          </div>
        </section>

        {/* Benchmark Table */}
        <section className="mt-10">
          <h2 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
            Freestyle SWOLF Benchmarks (25m vs 50m Pool)
          </h2>
          <div className="mt-4 overflow-x-auto rounded-2xl border border-border bg-card">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-border bg-muted/50 text-xs uppercase text-muted-foreground">
                <tr>
                  <th className="px-4 py-3 font-semibold">Swimmer Level</th>
                  <th className="px-4 py-3 font-semibold">25m Pool SWOLF</th>
                  <th className="px-4 py-3 font-semibold">50m Pool SWOLF</th>
                  <th className="px-4 py-3 font-semibold">Primary Focus</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                <tr>
                  <td className="px-4 py-3 font-medium">Developing / Fitness</td>
                  <td className="px-4 py-3 font-mono">48 – 60+</td>
                  <td className="px-4 py-3 font-mono">95 – 120+</td>
                  <td className="px-4 py-3 text-muted-foreground">
                    Body balance, breath timing, reducing drag
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium">Intermediate Lap Swimmer</td>
                  <td className="px-4 py-3 font-mono text-sky-700 dark:text-sky-300">39 – 47</td>
                  <td className="px-4 py-3 font-mono text-sky-700 dark:text-sky-300">80 – 94</td>
                  <td className="px-4 py-3 text-muted-foreground">
                    Lengthen glide (DPS) &amp; stabilize late-session SWOLF drift
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium">Competitive / Age-Group Tri</td>
                  <td className="px-4 py-3 font-mono text-emerald-700 dark:text-emerald-300">
                    32 – 38
                  </td>
                  <td className="px-4 py-3 font-mono text-emerald-700 dark:text-emerald-300">
                    68 – 79
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    Holding CSS threshold pace on 10–20s rest intervals
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
            How to Use CSS Training Zones
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
            <li>
              <strong>Aerobic Endurance (CSS + 4s to +8s / 100m):</strong> Long continuous sets and
              warm-ups to build volume without form breakdown.
            </li>
            <li>
              <strong>Threshold Cruise (CSS ± 1s / 100m):</strong> Classic sets like{" "}
              <code>10 × 100m</code> on 15s rest or <code>5 × 200m</code> on 20s rest—the fastest
              way to drop your 1,500m race pace.
            </li>
            <li>
              <strong>VO2 / Speed (CSS − 4s to −6s / 100m):</strong> Short 50m repeats with generous
              rest to recruit power while watching SWOLF stay low.
            </li>
          </ul>
        </section>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-card p-6">
          <div>
            <p className="text-base font-bold text-foreground">
              Want to compute your exact SWOLF, DPS, and CSS zones right now?
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Use the free interactive SWOLF &amp; CSS lab on LapPulse—no login required.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/#swolf-lab"
              className="rounded-full bg-primary px-5 py-2 text-xs font-bold text-primary-foreground hover:opacity-90"
            >
              Launch SWOLF &amp; CSS Lab
            </Link>
            <a
              href={TESTFLIGHT_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-xs font-semibold text-foreground hover:bg-muted"
            >
              <Download className="size-3.5" />
              TestFlight Beta
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}
