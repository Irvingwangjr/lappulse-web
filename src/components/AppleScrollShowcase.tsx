"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  Activity,
  CalendarRange,
  CheckCircle2,
  FileDown,
  Lock,
  ShieldCheck,
  Sparkles,
  Watch,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Lang = "zh" | "en";

const COPY = {
  zh: {
    stageEyebrow: "向下滚动 · 沉浸演示",
    stageTitle: "从手表漏记一趟，到全链路精准还原。",
    stageSubtitle: "随滚动展开泳池遥测画布——不改动 Apple 健康原始数据，每一项配速与 PR 自动重算。",
    step1Label: "01 手表原始记录",
    step2Label: "02 一键无损补趟",
    step3Label: "03 全链路自动重算",
    beforeTag: "Apple Watch 原始记录 · 漏记 1 趟",
    beforeDist: "1,950",
    beforeLaps: "39 趟 · 50m 池",
    beforePace: "2'14\"/100m",
    beforeSwolf: "SWOLF 91",
    afterTag: "LapPulse 无损修正层 · 已补齐",
    afterDist: "2,000",
    afterLaps: "40 趟 · 50m 池 · +1 趟补回",
    afterPace: "2'05\"/100m",
    afterSwolf: "SWOLF 84 ↓",
    afterPill1: "Apple 健康原数据零改动",
    afterPill2: "纯游配速已剔除 12m 休息",
    afterPill3: "Garmin .FIT / CSV 同步更新",
    stackEyebrow: "核心设计 · 层层展开",
    stackTitle: "三张卡片，看清为真实泳池打磨的细节。",
    cards: [
      {
        index: "01",
        tag: "无损修正层",
        title: "错趟 1 秒无损补回，全图表实时联动",
        body: "翻滚转身没记上、或者停表误多算一趟？直接在原记录上叠加 Local Override 修正层，绝不破坏 Apple 健康原数据，总距离、纯游配速、历史 PR 与导出文件同步刷新。",
        statLabel: "单次补趟耗时",
        statValue: "< 1.5s",
        chips: ["不修改 Apple 健康", "支持一键还原", "自动重算 SWOLF & PR"],
      },
      {
        index: "02",
        tag: "全周期泳训档案",
        title: "月 / 季 / 年全历史，翻看去年同样顺滑",
        body: "不再被困在「本周概览」。按月、按季度、按年度自由回溯全部泳训量与达标环；当月还没下水时，顶部提供一键直达最近一次训练的快捷入口。",
        statLabel: "历史跨度",
        statValue: "月 · 季 · 年",
        chips: ["季度柱状图联动", "月度分组清单", "空月直达最近泳训"],
      },
      {
        index: "03",
        tag: "苹果健康级隐私",
        title: "零账号、零云端上传，你的心率只属于你",
        body: "无需注册登录，不建云端用户库，所有游泳轨迹、心率区间与分趟配速 100% 存储在 iPhone 本地；随时导出标准 CSV 或 Garmin .FIT 2.0，数据主权完全归你。",
        statLabel: "云端上传字节",
        statValue: "0 Bytes",
        chips: ["Data Not Collected", "原生 SwiftData 本地库", "标准 CSV & .FIT 2.0"],
      },
    ],
  },
  en: {
    stageEyebrow: "Scroll to Expand",
    stageTitle: "From a missed flip turn to exact telemetry.",
    stageSubtitle: "Scrub through the pool deck canvas—Apple Health stays untouched while every pace, SWOLF score, and PR updates live.",
    step1Label: "01 Raw Watch",
    step2Label: "02 Non-Destructive Fix",
    step3Label: "03 Full Sync",
    beforeTag: "Raw Apple Watch Log · 1 Missed Lap",
    beforeDist: "1,950",
    beforeLaps: "39 lengths · 50m pool",
    beforePace: "2'14\"/100m",
    beforeSwolf: "SWOLF 91",
    afterTag: "LapPulse Local Override · Repaired",
    afterDist: "2,000",
    afterLaps: "40 lengths · 50m pool · +1 lap restored",
    afterPace: "2'05\"/100m",
    afterSwolf: "SWOLF 84 ↓",
    afterPill1: "Apple Health Untouched",
    afterPill2: "12m Wall Rest Stripped",
    afterPill3: "Garmin .FIT & CSV Synced",
    stackEyebrow: "Layered Craft",
    stackTitle: "Three stacked pillars built for real pool decks.",
    cards: [
      {
        index: "01",
        tag: "Local Override",
        title: "Repair missed laps in a tap, synced everywhere",
        body: "Missed a flip turn or got a phantom lap? LapPulse layers a non-destructive edit over your watch workout without touching Apple Health—distance, active pace, PRs, and exports recalculate instantly.",
        statLabel: "Repair time",
        statValue: "< 1.5s",
        chips: ["Apple Health Untouched", "1-Tap Revert", "Live SWOLF & PR Sync"],
      },
      {
        index: "02",
        tag: "Full Season Archive",
        title: "Month, Quarter & Year history without friction",
        body: "Step effortlessly back across seasons with live goal rings and volume bars. If the current month is empty, jump straight to your latest recorded swim in one tap.",
        statLabel: "History scopes",
        statValue: "M · Q · Y",
        chips: ["Seasonal Volume Bars", "Monthly Grouped Log", "Latest Swim Jump"],
      },
      {
        index: "03",
        tag: "Zero-Cloud Privacy",
        title: "No sign-up, no servers—your health stays local",
        body: "Your heart rate, pace curves, and splits live 100% on your iPhone in native SwiftData. Export clean CSV or Garmin .FIT 2.0 files anytime with zero lock-in.",
        statLabel: "Cloud upload",
        statValue: "0 Bytes",
        chips: ["Data Not Collected", "On-Device SwiftData", "CSV & Garmin .FIT 2.0"],
      },
    ],
  },
};

const BEFORE_BARS = [62, 70, 68, 76, 72, 65, 58, 44];
const AFTER_BARS = [68, 74, 72, 80, 78, 74, 76, 86];

export function AppleScrollShowcase({ lang }: { lang: Lang }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const t = COPY[lang];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          isDesktop: "(min-width: 768px)",
          reduceMotion: "(prefers-reduced-motion: reduce)",
        },
        (context) => {
          const { isDesktop, reduceMotion } = context.conditions ?? {};
          if (reduceMotion) return;

          // Act I: Apple Sticky Scroll-to-Zoom Showcase Stage
          if (isDesktop) {
            const zoomTl = gsap.timeline({
              scrollTrigger: {
                trigger: ".apple-zoom-stage",
                start: "top 12%",
                end: "+=115%",
                pin: true,
                scrub: 0.7,
                anticipatePin: 1,
                invalidateOnRefresh: true,
              },
            });

            zoomTl
              .fromTo(
                ".apple-zoom-frame",
                { scale: 0.87, y: 24 },
                { scale: 1.02, y: 0, ease: "power2.out", duration: 0.55 },
                0
              )
              .to(
                ".apple-zoom-heading",
                { opacity: 0.35, y: -18, ease: "none", duration: 0.45 },
                0
              )
              .to(
                ".apple-before-layer",
                { opacity: 0, y: -14, ease: "power2.inOut", duration: 0.32 },
                0.38
              )
              .fromTo(
                ".apple-after-layer",
                { opacity: 0, y: 18 },
                { opacity: 1, y: 0, ease: "power2.out", duration: 0.38 },
                0.46
              )
              .fromTo(
                ".apple-after-pill",
                { opacity: 0, y: 14 },
                { opacity: 1, y: 0, stagger: 0.08, ease: "power2.out", duration: 0.3 },
                0.62
              )
              .fromTo(
                ".apple-progress-fill",
                { scaleX: 0.12 },
                { scaleX: 1, ease: "none", duration: 1 },
                0
              );
          }

          // Act II: Apple Sticky Card Stacking (each card scales back & dims as next card glides over it)
          const stackCards = gsap.utils.toArray<HTMLElement>(".apple-stack-card");
          stackCards.forEach((card, index) => {
            if (index === stackCards.length - 1) return;
            const nextCard = stackCards[index + 1];
            const inner = card.querySelector<HTMLElement>(".apple-stack-inner");
            const scrim = card.querySelector<HTMLElement>(".apple-stack-scrim");
            if (!inner || !nextCard) return;

            gsap.to(inner, {
              scale: 0.935 - index * 0.015,
              y: -14,
              ease: "none",
              scrollTrigger: {
                trigger: nextCard,
                start: "top 86%",
                end: "top 18%",
                scrub: true,
                invalidateOnRefresh: true,
              },
            });

            if (scrim) {
              gsap.to(scrim, {
                opacity: 0.16,
                ease: "none",
                scrollTrigger: {
                  trigger: nextCard,
                  start: "top 86%",
                  end: "top 18%",
                  scrub: true,
                  invalidateOnRefresh: true,
                },
              });
            }
          });
        }
      );

      return () => mm.revert();
    },
    { scope: rootRef, dependencies: [lang] }
  );

  return (
    <div ref={rootRef} className="mt-24">
      {/* ACT I: Apple Sticky Scroll-to-Zoom Stage */}
      <section className="apple-zoom-stage border-t border-border pt-14 pb-8">
        <div className="apple-zoom-heading mx-auto max-w-3xl text-center">
          <Badge
            variant="outline"
            className="mb-4 rounded-full border-sky-500/30 bg-sky-500/8 px-3.5 py-1 text-xs font-semibold text-sky-700 dark:border-sky-400/30 dark:bg-sky-400/12 dark:text-sky-300"
          >
            <Sparkles className="mr-1.5 size-3" />
            {t.stageEyebrow}
          </Badge>
          <h2 className="text-3xl font-extrabold tracking-[-0.03em] text-foreground sm:text-4xl">
            {t.stageTitle}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            {t.stageSubtitle}
          </p>
        </div>

        {/* Zooming Canvas Frame */}
        <div className="apple-zoom-frame relative mx-auto mt-8 max-w-5xl origin-center overflow-hidden rounded-[28px] border border-slate-200/80 bg-[#081220] p-6 text-white shadow-[0_28px_80px_-24px_rgba(2,132,199,0.28)] dark:border-white/12 sm:p-9">
          {/* Subtle caustic radial highlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-sky-500/18 blur-3xl"
          />

          {/* Layered cross-morph stage (fixed min height so no layout shift) */}
          <div className="relative min-h-[290px] sm:min-h-[270px]">
            {/* Layer A: Raw Watch (visible initially on desktop, stacked on mobile/reduced motion) */}
            <div className="apple-before-layer relative md:absolute md:inset-0">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/35 bg-amber-400/12 px-3 py-1 text-xs font-medium text-amber-200">
                  <Watch className="size-3.5" />
                  {t.beforeTag}
                </span>
                <span className="font-mono text-xs text-slate-400">{t.beforeLaps}</span>
              </div>

              <div className="mt-6 grid gap-6 md:grid-cols-12 md:items-end">
                <div className="md:col-span-5">
                  <div className="flex items-baseline gap-2">
                    <span className="font-mono text-5xl font-extrabold tracking-tight text-white tabular-nums sm:text-6xl">
                      {t.beforeDist}
                    </span>
                    <span className="text-lg font-medium text-slate-400">m</span>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <div className="rounded-xl border border-white/10 bg-white/5 px-3.5 py-2">
                      <div className="text-[11px] text-slate-400">Pace</div>
                      <div className="font-mono text-sm font-bold text-amber-300">{t.beforePace}</div>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-white/5 px-3.5 py-2">
                      <div className="text-[11px] text-slate-400">Efficiency</div>
                      <div className="font-mono text-sm font-bold text-slate-200">{t.beforeSwolf}</div>
                    </div>
                  </div>
                </div>

                <div className="md:col-span-7">
                  <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                    <div className="mb-3 flex items-center justify-between text-[11px] text-slate-400">
                      <span className="flex items-center gap-1.5">
                        <Activity className="size-3.5 text-amber-300" />
                        Laps #32 – #39 (Raw)
                      </span>
                      <span className="font-mono text-amber-300">Lap #40 missing</span>
                    </div>
                    <div className="flex h-20 items-end gap-2">
                      {BEFORE_BARS.map((h, i) => (
                        <div key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
                          <div
                            className="w-full rounded-md bg-gradient-to-t from-amber-500/70 to-amber-300/80"
                            style={{ height: `${h}%` }}
                          />
                        </div>
                      ))}
                      <div className="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
                        <div className="h-[78%] w-full rounded-md border border-dashed border-amber-400/50 bg-amber-400/5" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Layer B: Restored LapPulse Telemetry (scrolls into focus on desktop; shown below on mobile) */}
            <div className="apple-after-layer mt-8 border-t border-white/10 pt-8 md:absolute md:inset-0 md:mt-0 md:border-0 md:pt-0 md:opacity-0">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-400/15 px-3 py-1 text-xs font-semibold text-emerald-200">
                  <CheckCircle2 className="size-3.5" />
                  {t.afterTag}
                </span>
                <span className="font-mono text-xs text-sky-300">{t.afterLaps}</span>
              </div>

              <div className="mt-6 grid gap-6 md:grid-cols-12 md:items-end">
                <div className="md:col-span-5">
                  <div className="flex items-baseline gap-2">
                    <span className="bg-gradient-to-r from-white via-sky-100 to-emerald-200 bg-clip-text font-mono text-5xl font-extrabold tracking-tight text-transparent tabular-nums sm:text-6xl">
                      {t.afterDist}
                    </span>
                    <span className="text-lg font-medium text-sky-300">m</span>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <div className="rounded-xl border border-sky-400/25 bg-sky-400/10 px-3.5 py-2">
                      <div className="text-[11px] text-sky-200/80">Pure Pace</div>
                      <div className="font-mono text-sm font-bold text-sky-300">{t.afterPace}</div>
                    </div>
                    <div className="rounded-xl border border-emerald-400/25 bg-emerald-400/10 px-3.5 py-2">
                      <div className="text-[11px] text-emerald-200/80">Efficiency</div>
                      <div className="font-mono text-sm font-bold text-emerald-300">{t.afterSwolf}</div>
                    </div>
                  </div>
                </div>

                <div className="md:col-span-7">
                  <div className="rounded-2xl border border-sky-400/20 bg-sky-950/35 p-4">
                    <div className="mb-3 flex items-center justify-between text-[11px] text-sky-200/80">
                      <span className="flex items-center gap-1.5">
                        <Activity className="size-3.5 text-emerald-300" />
                        Laps #32 – #40 (Restored)
                      </span>
                      <span className="font-mono text-emerald-300">+50m synced</span>
                    </div>
                    <div className="flex h-20 items-end gap-2">
                      {AFTER_BARS.map((h, i) => (
                        <div key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
                          <div
                            className={`w-full rounded-md ${
                              i === AFTER_BARS.length - 1
                                ? "bg-gradient-to-t from-emerald-500 to-emerald-300 shadow-[0_0_20px_rgba(52,211,153,0.55)]"
                                : "bg-gradient-to-t from-sky-600 to-sky-400"
                            }`}
                            style={{ height: `${h}%` }}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {[t.afterPill1, t.afterPill2, t.afterPill3].map((pill) => (
                  <span
                    key={pill}
                    className="apple-after-pill inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/6 px-3 py-1 text-xs font-medium text-slate-200"
                  >
                    <ShieldCheck className="size-3.5 text-emerald-400" />
                    {pill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Apple-style scrubbed progress rail */}
          <div className="mt-7 hidden border-t border-white/10 pt-4 md:block">
            <div className="mb-2 flex items-center justify-between text-[11px] font-medium text-slate-400">
              <span>{t.step1Label}</span>
              <span>{t.step2Label}</span>
              <span className="text-sky-300">{t.step3Label}</span>
            </div>
            <div className="h-1 w-full overflow-hidden rounded-full bg-white/10">
              <div className="apple-progress-fill h-full w-full origin-left rounded-full bg-gradient-to-r from-amber-300 via-sky-400 to-emerald-400" />
            </div>
          </div>
        </div>
      </section>

      {/* ACT II: Apple Sticky Stacked Feature Cards (3 overlapping layers) */}
      <section className="mt-20 border-t border-border pt-14">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-sky-600 dark:text-sky-400">
            {t.stackEyebrow}
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-[-0.03em] text-foreground sm:text-4xl">
            {t.stackTitle}
          </h2>
        </div>

        <div className="relative mt-10 flex flex-col gap-8 pb-6">
          {t.cards.map((card, idx) => {
            const topOffset =
              idx === 0
                ? "md:top-[84px]"
                : idx === 1
                ? "md:top-[106px]"
                : "md:top-[128px]";

            const surfaceStyle =
              idx === 0
                ? "border-slate-800/80 bg-gradient-to-br from-[#0b1628] via-[#0e1f38] to-[#081220] text-white shadow-[0_24px_64px_-24px_rgba(2,6,23,0.45)]"
                : idx === 1
                ? "border-sky-200/90 bg-gradient-to-br from-[#ffffff] via-[#f3f9ff] to-[#e6f3ff] text-slate-900 shadow-[0_24px_64px_-24px_rgba(2,132,199,0.22)] dark:border-sky-500/25 dark:from-[#0f1d33] dark:via-[#11233d] dark:to-[#0c182b] dark:text-white"
                : "border-emerald-200/90 bg-gradient-to-br from-[#ffffff] via-[#f0fdf7] to-[#e6f7ff] text-slate-900 shadow-[0_24px_64px_-24px_rgba(16,185,129,0.22)] dark:border-emerald-500/25 dark:from-[#0b1f22] dark:via-[#0d242a] dark:to-[#0a1824] dark:text-white";

            const mutedColor =
              idx === 0
                ? "text-slate-300"
                : "text-slate-600 dark:text-slate-300";

            const chipStyle =
              idx === 0
                ? "border-white/15 bg-white/8 text-sky-200"
                : idx === 1
                ? "border-sky-500/25 bg-sky-500/10 text-sky-800 dark:text-sky-200"
                : "border-emerald-500/25 bg-emerald-500/10 text-emerald-800 dark:text-emerald-200";

            const Icon = idx === 0 ? Watch : idx === 1 ? CalendarRange : Lock;

            return (
              <div
                key={card.index}
                className={`apple-stack-card md:sticky ${topOffset}`}
                style={{ zIndex: 10 + idx }}
              >
                <div
                  className={`apple-stack-inner relative origin-top overflow-hidden rounded-[28px] border p-7 transition-shadow sm:p-10 ${surfaceStyle}`}
                >
                  {/* Dimming depth scrim applied as next card glides on top */}
                  <div
                    aria-hidden="true"
                    className="apple-stack-scrim pointer-events-none absolute inset-0 bg-slate-950 opacity-0"
                  />

                  <div className="relative z-10 grid gap-8 md:grid-cols-12 md:items-center">
                    <div className="md:col-span-7">
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs font-bold tracking-widest opacity-60">
                          {card.index}
                        </span>
                        <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-0.5 text-xs font-semibold ${chipStyle}`}>
                          <Icon className="size-3.5" />
                          {card.tag}
                        </span>
                      </div>

                      <h3 className="mt-4 text-2xl font-extrabold tracking-[-0.025em] sm:text-3xl">
                        {card.title}
                      </h3>
                      <p className={`mt-3 text-sm leading-relaxed sm:text-base ${mutedColor}`}>
                        {card.body}
                      </p>

                      <div className="mt-6 flex flex-wrap gap-2">
                        {card.chips.map((chip) => (
                          <span
                            key={chip}
                            className={`rounded-full border px-3 py-1 text-xs font-medium ${chipStyle}`}
                          >
                            {chip}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Right visual stat card inside each stacked layer */}
                    <div className="md:col-span-5">
                      <div
                        className={`rounded-2xl border p-6 ${
                          idx === 0
                            ? "border-white/12 bg-white/[0.05]"
                            : "border-slate-900/10 bg-white/80 dark:border-white/10 dark:bg-white/[0.04]"
                        }`}
                      >
                        <div className={`text-xs font-medium ${mutedColor}`}>
                          {card.statLabel}
                        </div>
                        <div className="mt-1 font-mono text-4xl font-extrabold tracking-tight tabular-nums">
                          {card.statValue}
                        </div>

                        {/* Contextual mini graphic per card */}
                        {idx === 0 && (
                          <div className="mt-5 space-y-2 text-xs">
                            <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 px-3 py-2">
                              <span className="text-slate-300">Apple Health Raw</span>
                              <span className="font-mono text-amber-300">1,950 m</span>
                            </div>
                            <div className="flex items-center justify-between rounded-lg border border-emerald-400/30 bg-emerald-400/12 px-3 py-2">
                              <span className="text-emerald-200">LapPulse Override</span>
                              <span className="font-mono font-bold text-emerald-300">2,000 m (+1)</span>
                            </div>
                          </div>
                        )}

                        {idx === 1 && (
                          <div className="mt-5">
                            <div className="flex h-16 items-end gap-2">
                              {[42, 66, 54, 88, 76, 94].map((v, bi) => (
                                <div key={bi} className="flex h-full flex-1 items-end">
                                  <div
                                    className={`w-full rounded-t-md ${
                                      bi === 5
                                        ? "bg-sky-500"
                                        : "bg-sky-500/35 dark:bg-sky-400/35"
                                    }`}
                                    style={{ height: `${v}%` }}
                                  />
                                </div>
                              ))}
                            </div>
                            <div className="mt-2 flex justify-between font-mono text-[10px] opacity-60">
                              <span>Q1</span>
                              <span>Q2</span>
                              <span>Q3</span>
                              <span>Q4</span>
                            </div>
                          </div>
                        )}

                        {idx === 2 && (
                          <div className="mt-5 flex items-center justify-between rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-3 text-xs">
                            <span className="inline-flex items-center gap-2 font-semibold text-emerald-800 dark:text-emerald-200">
                              <FileDown className="size-4" />
                              swim_2026_12.fit
                            </span>
                            <span className="font-mono text-[11px] opacity-75">LOCAL</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
