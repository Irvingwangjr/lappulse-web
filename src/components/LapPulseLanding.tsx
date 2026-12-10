"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  Download,
  ExternalLink,
  HeartHandshake,
  Lock,
  Moon,
  ShieldCheck,
  SlidersHorizontal,
  Sun,
  Watch,
} from "lucide-react";
import { MotionConfig } from "motion/react";
import { GoalPreviewSection } from "@/components/GoalPreviewSection";
import { InteractiveLapSimulator } from "@/components/InteractiveLapSimulator";
import { PoolCausticsBackdrop } from "@/components/PoolCausticsBackdrop";
import { SpotlightSurface } from "@/components/SpotlightCard";
import { SwolfCssLab } from "@/components/SwolfCssLab";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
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

type Lang = "zh" | "en";

const TESTFLIGHT_URL = "https://testflight.apple.com/join/mNpUfWnd";

const COPY = {
  zh: {
    navAdaptive: "个性定制",
    navLab: "SWOLF & CSS",
    navPro: "Pro 方案",
    navFaq: "常见问题",
    navJoinBeta: "加入 TestFlight",
    heroTitle: "手表漏记一趟？\n一秒无损补回。",
    heroLead:
      "专为 Apple Watch 泳者打造的纯本地泳训仪表盘：剔除池边休息还原真实纯游配速，1 键修正转身漏趟，按你的游泳目标自动排布首页与 SWOLF 分析。",
    ctaPrimary: "免费加入 TestFlight 内测",
    ctaSecondary: "在线测 SWOLF & CSS",
    trust1: "iOS 17+ 原生",
    trust2: "100% 本地零账号",
    trust3: "不修改 Apple 健康原数据",
    pillarsTitle: "为真实泳池场景打磨，不做花哨壳子",
    pillars: [
      {
        icon: Watch,
        title: "无损补漏趟，全链路实时同步",
        body: "Apple Watch 转身没记上或误多算一趟？在原记录上叠加修正层，总里程、纯游配速、PR、CSV 与 Garmin .FIT 导出全部自动重算。",
      },
      {
        icon: SlidersHorizontal,
        title: "月 / 季 / 年全历史随时回看",
        body: "翻看去年或往季泳训同样流畅，柱状图与达标环实时联动；当月还没下水时一键直达最近一次训练记录。",
      },
      {
        icon: Lock,
        title: "零账号、零云端上传",
        body: "你的心率、配速与泳训数据只留在你自己的 iPhone 本地，不注册账号、不传第三方服务器，随时导出标准 CSV / .FIT。",
      },
    ],
    payTitle: "支持独立开发 & Web 结账链路",
    paySubtitle:
      "核心记录、Apple 健康同步与单次泳训基础遥测免费使用；Pro 解锁全历史趋势曲线、无限错趟修正与 Garmin .FIT 导出。下方按钮同时演示本项目的 Serverless + Creem MoR 付费回调闭环。",
    apiOnline: "Serverless API 在线",
    apiSandbox: "Creem 沙箱模式",
    apiLive: "Creem 真实收款",
    planYearName: "Pro 年度通行证",
    planYearPrice: "$14.99",
    planYearUnit: "/ 年",
    planYearDesc: "适合每周稳定游泳的进阶泳友，解锁全部趋势、错趟修正与 .FIT 导出。",
    planYearBullets: ["全历史 SWOLF & 配速趋势曲线", "无限次无损错趟修正", "Garmin .FIT 2.0 & CSV 导出"],
    planLifeName: "早鸟终身买断",
    planLifeBadge: "一次付费",
    planLifePrice: "$29.99",
    planLifeUnit: "一次性",
    planLifeDesc: "告别反复订阅焦虑，一次性永久解锁全部 Pro 能力及后续 iOS 功能更新。",
    planLifeBullets: ["包含全部年度版 Pro 能力", "永久有效，无自动续费", "直通内测共创群许愿通道"],
    payCta: "体验 Web 结账链路",
    payLoading: "正在创建结账会话…",
    faqTitle: "泳友最常问的 4 个问题",
    faqs: [
      {
        q: "支持哪些手表和设备？不戴表能用吗？",
        a: "支持 Apple Watch 直接同步，也兼容 Garmin、COROS、Suunto 等写入 Apple 健康的游泳记录。如果你不戴手表，引导问卷选择「泳池大钟 / 手动记录」后，首页会自动优先提供多泳姿手动记录入口（含 4×100 IM 快捷模板）。",
      },
      {
        q: "使用「错趟修正」会弄坏我原来的 Apple 健康数据吗？",
        a: "完全不会。LapPulse 采用非破坏性修正层（Local Override），绝不改动或删除你的 Apple 健康原始记录，随时可以 1 键「还原 Apple 健康原始数据」。",
      },
      {
        q: "我的健康与心率数据会上传到服务器吗？",
        a: "不会。LapPulse 无需注册登录，所有游泳记录、心率与配速 100% 存储在你的 iPhone 本机，严格遵守 Apple HealthKit 隐私规范。",
      },
      {
        q: "TestFlight 内测版和正式版有什么区别？",
        a: "目前 App Store 正式版正在苹果审核队列中；通过公开 TestFlight 链接可抢先体验最新 Build #21（含月/季/年历史翻页与问卷定制首页），并可通过 App 内「提需求」入口直接反馈想要的泳训功能。",
      },
    ],
    footerCopy: "LapPulse · 独立开发 · 为泳池里的每一趟精准计时",
  },
  en: {
    navAdaptive: "Adaptive UI",
    navLab: "SWOLF & CSS",
    navPro: "Pro Pass",
    navFaq: "FAQ",
    navJoinBeta: "Join TestFlight",
    heroTitle: "Watch missed a lap?\nFix it in one tap.",
    heroLead:
      "A crisp, 100% on-device swim telemetry companion for Apple Watch: strip wall-rest from your active pace, repair missed turns non-destructively, and let your swim goal shape your dashboard.",
    ctaPrimary: "Join Free TestFlight Beta",
    ctaSecondary: "Try SWOLF & CSS Lab",
    trust1: "Native iOS 17+",
    trust2: "100% On-Device",
    trust3: "Apple Health Untouched",
    pillarsTitle: "Engineered for real pool decks, not generic step counters",
    pillars: [
      {
        icon: Watch,
        title: "Non-destructive lap repair across every chart",
        body: "Missed a flip turn or got an extra phantom lap? Overlay a clean correction without touching Apple Health—totals, PRs, CSV, and Garmin .FIT update instantly.",
      },
      {
        icon: SlidersHorizontal,
        title: "Month, Quarter & Year history at a glance",
        body: "Step back through prior seasons smoothly with synced volume rings and bar charts, plus a 1-tap jump to your latest swim when the current month is empty.",
      },
      {
        icon: Lock,
        title: "Zero account, zero health cloud uploads",
        body: "Your heart rate, pace, and lap splits never leave your iPhone. No sign-up walls, and standard CSV / Garmin .FIT export whenever you want your raw data.",
      },
    ],
    payTitle: "LapPulse Pro & Live Web Checkout Pipeline",
    paySubtitle:
      "Core logging, Apple Health sync, and recent session telemetry stay open. Pro unlocks full historical trends, unlimited lap repair, and Garmin .FIT export. Buttons below also run our live Serverless + Creem MoR checkout & HMAC webhook flow.",
    apiOnline: "Serverless API Healthy",
    apiSandbox: "Creem Sandbox Mode",
    apiLive: "Creem Live Mode",
    planYearName: "Pro Yearly Pass",
    planYearPrice: "$14.99",
    planYearUnit: "/ year",
    planYearDesc: "For regular lap swimmers tracking pace progression, SWOLF trends, and seasonal volume.",
    planYearBullets: ["Full historical SWOLF & pace charts", "Unlimited non-destructive Lap Fixer", "Garmin .FIT 2.0 & CSV export"],
    planLifeName: "Early Supporter Lifetime",
    planLifeBadge: "One-time",
    planLifePrice: "$29.99",
    planLifeUnit: "once",
    planLifeDesc: "Pay once, skip recurring subscription fatigue, and keep every Pro feature for good.",
    planLifeBullets: ["Everything in Pro Yearly", "No recurring billing ever", "Direct TestFlight feature-wish channel"],
    payCta: "Launch Web Checkout",
    payLoading: "Creating session…",
    faqTitle: "Frequently asked questions",
    faqs: [
      {
        q: "Which watches are supported? What if I swim without one?",
        a: "LapPulse syncs directly with Apple Watch and works with Garmin, COROS, and Suunto workouts written to Apple Health. Swimmers without a watch can pick Pool Clock / Manual during onboarding for a manual-first hub with quick 4×100 IM presets.",
      },
      {
        q: "Does Lap Fixer alter my original Apple Health workout?",
        a: "Never. LapPulse stores edits as a non-destructive local overlay and never mutates or deletes Apple Health data. You can restore the raw watch record in one tap anytime.",
      },
      {
        q: "Is any of my health or workout data uploaded to a server?",
        a: "No. There is zero account registration—all workouts, heart rate zones, and lap splits stay 100% on-device in compliance with Apple HealthKit privacy guidelines.",
      },
      {
        q: "What is the difference between TestFlight Beta and the App Store build?",
        a: "While our initial App Store release clears review, the public TestFlight link gives immediate access to Build #21 (including Month/Quarter/Year history and goal-adaptive dashboards) plus an in-app wish button.",
      },
    ],
    footerCopy: "LapPulse · Indie Studio · Built for every honest length in the pool",
  },
};

export function LapPulseLanding() {
  const [lang, setLang] = useState<Lang>("zh");
  const [isDark, setIsDark] = useState<boolean>(false);
  const [healthMode, setHealthMode] = useState<"loading" | "sandbox" | "live" | "error">("loading");
  const [checkoutBusy, setCheckoutBusy] = useState<string | null>(null);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);

  const t = COPY[lang];

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  useEffect(() => {
    let active = true;
    fetch("/api/health")
      .then((res) => res.json())
      .then((data: { creemMode?: string }) => {
        if (!active) return;
        setHealthMode(data.creemMode === "live" ? "live" : "sandbox");
      })
      .catch(() => {
        if (active) setHealthMode("error");
      });
    return () => {
      active = false;
    };
  }, []);

  const startCheckout = async (plan: "pro_yearly" | "pro_lifetime") => {
    setCheckoutBusy(plan);
    setCheckoutError(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan }),
      });
      const data = (await res.json()) as { checkoutUrl?: string; error?: string };
      if (!res.ok || !data.checkoutUrl) {
        throw new Error(data.error || "Unable to initialize checkout");
      }
      window.location.href = data.checkoutUrl;
    } catch (err) {
      setCheckoutError(err instanceof Error ? err.message : "Checkout failed");
      setCheckoutBusy(null);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
    <div className="relative overflow-x-clip">
      {/* Living underwater pool caustics light field (strictly z-0 behind content!) */}
      <PoolCausticsBackdrop isDark={isDark} />

      {/* Sticky Navigation Header */}
      <header className="sticky top-0 z-30 border-b border-border bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-8">
          <a href="#" className="flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-ring">
            <Image
              src="/app-icon.png"
              alt="LapPulse App Icon"
              width={32}
              height={32}
              className="rounded-lg border border-border shadow-xs"
            />
            <span className="text-base font-bold tracking-[-0.02em] text-foreground">LapPulse</span>
          </a>

          <nav className="hidden items-center gap-7 text-xs font-medium text-muted-foreground md:flex">
            <a href="#adaptive-ui" className="transition-colors hover:text-foreground">
              {t.navAdaptive}
            </a>
            <a href="#swolf-lab" className="transition-colors hover:text-foreground">
              {t.navLab}
            </a>
            <a href="#web-checkout" className="transition-colors hover:text-foreground">
              {t.navPro}
            </a>
            <a href="#faq" className="transition-colors hover:text-foreground">
              {t.navFaq}
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="icon-sm"
              className="rounded-full"
              onClick={() => setIsDark((d) => !d)}
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            >
              {isDark ? <Sun /> : <Moon />}
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="rounded-full font-mono text-xs"
              onClick={() => setLang(lang === "zh" ? "en" : "zh")}
              aria-label="Switch language"
            >
              {lang === "zh" ? "EN" : "中文"}
            </Button>
            <Button
              size="sm"
              className="rounded-full font-semibold"
              render={<a href={TESTFLIGHT_URL} target="_blank" rel="noreferrer" />}
            >
              {t.navJoinBeta}
            </Button>
          </div>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-6xl px-5 pb-24 pt-12 sm:px-8 sm:pt-18">
        {/* Hero: Asymmetric Editorial Copy Left + Live Interactive Lap Fixer Simulator Right */}
        <section className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col gap-6 lg:col-span-6">
            <h1 className="whitespace-pre-line text-4xl font-extrabold leading-[1.08] tracking-[-0.03em] text-foreground sm:text-5xl lg:text-[3.5rem]">
              {t.heroTitle}
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {t.heroLead}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button
                size="lg"
                className="h-11 rounded-full px-6 text-sm font-bold"
                render={<a href={TESTFLIGHT_URL} target="_blank" rel="noreferrer" />}
              >
                <Download data-icon="inline-start" />
                {t.ctaPrimary}
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="h-11 rounded-full px-6 text-sm font-semibold"
                render={<a href="#swolf-lab" />}
              >
                {t.ctaSecondary}
                <ArrowRight data-icon="inline-end" />
              </Button>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs font-medium text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <Watch className="size-3.5 text-sky-400" />
                {t.trust1}
              </span>
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="size-3.5 text-emerald-400" />
                {t.trust2}
              </span>
              <span className="flex items-center gap-1.5">
                <HeartHandshake className="size-3.5 text-rose-300" />
                {t.trust3}
              </span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <InteractiveLapSimulator lang={lang} />
          </div>
        </section>

        {/* Quiet Editorial Pillars (Hairline rows — clean, unboxed, scannable) */}
        <section className="mt-24 border-t border-border pt-14">
          <h2 className="max-w-2xl text-2xl font-bold tracking-[-0.02em] text-foreground sm:text-3xl">
            {t.pillarsTitle}
          </h2>
          <div className="mt-8 divide-y divide-border">
            {t.pillars.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="grid gap-3 py-7 md:grid-cols-12 md:items-baseline md:gap-8"
                >
                  <div className="flex items-center gap-3 md:col-span-5">
                    <div className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-border bg-card text-sky-400">
                      <Icon className="size-4" />
                    </div>
                    <h3 className="text-base font-semibold text-foreground">{item.title}</h3>
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground md:col-span-7">
                    {item.body}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Interactive 4-Goal Adaptive Dashboard Preview */}
        <GoalPreviewSection lang={lang} />

        {/* Dual-Tab Free Swimmer Telemetry Lab (SWOLF + CSS 400/200) */}
        <SwolfCssLab lang={lang} />

        {/* Pro Pass & Serverless Web Checkout Pipeline */}
        <section id="web-checkout" className="mt-24 scroll-mt-24 border-t border-border pt-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-bold tracking-[-0.02em] text-foreground sm:text-3xl">
                {t.payTitle}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {t.paySubtitle}
              </p>
            </div>

            <Badge variant="outline" className="gap-2 rounded-full border-border bg-card px-3.5 py-1.5 text-xs">
              <span
                className={`size-2 rounded-full ${
                  healthMode === "error"
                    ? "bg-rose-400"
                    : healthMode === "loading"
                    ? "bg-amber-300"
                    : "bg-emerald-400"
                }`}
              />
              <span>
                {healthMode === "live"
                  ? `${t.apiOnline} · ${t.apiLive}`
                  : healthMode === "sandbox"
                  ? `${t.apiOnline} · ${t.apiSandbox}`
                  : t.apiOnline}
              </span>
            </Badge>
          </div>

          {checkoutError && (
            <Alert variant="destructive" className="mt-5">
              <AlertDescription className="text-xs">{checkoutError}</AlertDescription>
            </Alert>
          )}

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <SpotlightSurface>
              <Card className="flex h-full flex-col justify-between border-border bg-card">
                <CardHeader>
                  <CardTitle className="text-base">{t.planYearName}</CardTitle>
                  <div className="flex items-baseline gap-2 pt-2">
                    <span className="font-mono text-4xl font-extrabold text-foreground tabular-nums">
                      {t.planYearPrice}
                    </span>
                    <span className="text-xs text-muted-foreground">{t.planYearUnit}</span>
                  </div>
                  <CardDescription className="pt-2 text-xs leading-relaxed">
                    {t.planYearDesc}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-2.5 text-xs text-foreground/80">
                  <Separator className="mb-1" />
                  {t.planYearBullets.map((b) => (
                    <div key={b} className="flex items-center gap-2">
                      <span className="size-1.5 rounded-full bg-sky-400" />
                      <span>{b}</span>
                    </div>
                  ))}
                </CardContent>
                <CardFooter className="pt-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="lg"
                    className="h-10 w-full rounded-full font-semibold"
                    disabled={checkoutBusy !== null}
                    onClick={() => startCheckout("pro_yearly")}
                  >
                    {checkoutBusy === "pro_yearly" ? t.payLoading : t.payCta}
                    <ArrowRight data-icon="inline-end" />
                  </Button>
                </CardFooter>
              </Card>
            </SpotlightSurface>

            <SpotlightSurface borderBeam spotlightColor="rgba(14, 165, 233, 0.16)">
              <Card className="flex h-full flex-col justify-between border-transparent bg-gradient-to-b from-sky-50/90 to-white dark:from-[#0f1d32] dark:to-[#0c1626]">
                <CardHeader>
                  <div className="flex items-center justify-between gap-2">
                    <CardTitle className="text-base">{t.planLifeName}</CardTitle>
                    <Badge className="border border-sky-500/35 bg-sky-500/12 text-sky-700 dark:border-sky-400/35 dark:bg-sky-400/15 dark:text-sky-300">
                      {t.planLifeBadge}
                    </Badge>
                  </div>
                  <div className="flex items-baseline gap-2 pt-2">
                    <span className="font-mono text-4xl font-extrabold text-foreground tabular-nums">
                      {t.planLifePrice}
                    </span>
                    <span className="text-xs text-muted-foreground">{t.planLifeUnit}</span>
                  </div>
                  <CardDescription className="pt-2 text-xs leading-relaxed">
                    {t.planLifeDesc}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-2.5 text-xs text-foreground/85">
                  <Separator className="mb-1" />
                  {t.planLifeBullets.map((b) => (
                    <div key={b} className="flex items-center gap-2">
                      <span className="size-1.5 rounded-full bg-emerald-400" />
                      <span>{b}</span>
                    </div>
                  ))}
                </CardContent>
                <CardFooter className="pt-2">
                  <Button
                    type="button"
                    size="lg"
                    className="h-10 w-full rounded-full font-bold"
                    disabled={checkoutBusy !== null}
                    onClick={() => startCheckout("pro_lifetime")}
                  >
                    {checkoutBusy === "pro_lifetime" ? t.payLoading : t.payCta}
                    <ArrowRight data-icon="inline-end" />
                  </Button>
                </CardFooter>
              </Card>
            </SpotlightSurface>
          </div>
        </section>

        {/* Crisp Accordion FAQ */}
        <section id="faq" className="mt-24 scroll-mt-24 border-t border-border pt-14">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="text-2xl font-bold tracking-[-0.02em] text-foreground sm:text-3xl">
                {t.faqTitle}
              </h2>
            </div>
            <div className="lg:col-span-8">
              <Accordion className="w-full rounded-2xl border border-border bg-card px-5">
                {t.faqs.map((item, idx) => (
                  <AccordionItem key={idx} value={`faq-${idx}`} className="border-border">
                    <AccordionTrigger className="py-4 text-sm font-semibold text-foreground hover:no-underline">
                      {item.q}
                    </AccordionTrigger>
                    <AccordionContent className="pb-4 text-sm leading-relaxed text-muted-foreground">
                      {item.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 text-xs text-muted-foreground sm:px-8">
          <span>{t.footerCopy}</span>
          <div className="flex items-center gap-5">
            <a href="/api/health" target="_blank" rel="noreferrer" className="font-mono hover:text-foreground">
              /api/health
            </a>
            <a
              href="https://github.com/Irvingwangjr/lappulse-web"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:text-foreground"
            >
              GitHub
              <ExternalLink className="size-3" />
            </a>
            <a href={TESTFLIGHT_URL} target="_blank" rel="noreferrer" className="hover:text-foreground">
              TestFlight
            </a>
          </div>
        </div>
      </footer>
    </div>
    </MotionConfig>
  );
}
