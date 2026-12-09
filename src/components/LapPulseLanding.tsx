"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import {
  calculateSwolfAnalysis,
  formatPace,
  type PoolLengthOption,
  type SwolfGradeKey,
} from "@/lib/swolf";

type Lang = "zh" | "en";

const TESTFLIGHT_URL = "https://testflight.apple.com/join/mNpUfWnd";

const COPY = {
  zh: {
    navSwolf: "SWOLF 速测",
    navCheckout: "Web 付费链路",
    navJoinBeta: "加入 TestFlight",
    heroTitle: "手表漏记一趟？\n一秒补回来。",
    heroLead:
      "专为 Apple Watch 泳者打造的极简泳训仪表盘：剔除池边休息还原真实纯游配速，1 键修正漏趟错趟，离线分析每趟 SWOLF 效率——数据 100% 留在本地。",
    ctaPrimary: "免费加入 TestFlight 内测",
    ctaSecondary: "在线测我的 SWOLF",
    heroNote: "支持 iOS 17+ · 零账号注册 · 不修改 Apple 健康原始数据",
    mockDistanceLabel: "本次泳训 · 自由泳 · 50m",
    mockFixedBadge: "+1 趟已修正",
    mockActivePace: "纯游配速",
    mockActiveTime: "纯游时长",
    mockWallRest: "池边休息（已剔除）",
    mockInsightTitle: "纯净泳动配速已剔除休息",
    mockInsightBody: "纯游占比 56%，已自动剥离 20m 27s 池边间歇，还原你真实的 100m 推进效率。",
    sectionCapTitle: "把泳池里真正卡人的 3 件事做透",
    cap1Title: "1 键补漏趟，不破坏健康原记录",
    cap1Body: "转身没触发或误多计一趟？在原记录上无损叠加修正层，总里程、PR、CSV 与 Garmin .FIT 导出全链路同步刷新。",
    cap2Title: "问卷目标决定你的首页长什么样",
    cap2Body: "打卡党置顶热力墙、燃脂党突出热量心率、竞速党直出 SWOLF 曲线——告别一套复杂表格逼死所有人的老式运动 App。",
    cap3Title: "按月 / 季 / 年回看每一段泳程",
    cap3Body: "翻看 2024 年的泳训同样流畅；空当月一键直达最近一次下水，月度汇总与每周目标进度环实时联动。",
    calcTitle: "免费泳力速测：算一下你的 SWOLF 段位",
    calcSubtitle: "SWOLF = 单趟秒数 + 单趟划水数（越低越省力）。调一调滑块，立刻看你的 100m 纯游配速与划幅。",
    poolLabel: "泳池长度",
    lapTimeLabel: "单趟用时",
    strokesLabel: "单趟划水次数",
    resSwolf: "SWOLF 指数",
    resPace: "等效 100 配速",
    resDps: "平均单划滑行 (DPS)",
    resTarget: "高效参考区间",
    grades: {
      elite: { label: "竞技高效", tip: "推进与抱水效率极佳，可在后程疲劳段监控掉速拐点。" },
      efficient: { label: "水感顺畅", tip: "节奏稳定！尝试把前伸滑行再拉长 0.1m，单趟再省 1–2 次划水。" },
      solid: { label: "稳定进阶", tip: "处于大众进阶主力区间，先稳住纯游配速，再通过减划练习压低 SWOLF。" },
      building: { label: "打磨水感", tip: "别急着提频，先放慢划频拉长单次抱水，单趟减少 2 次划水往往游得更快。" },
    } as Record<SwolfGradeKey, { label: string; tip: string }>,
    payTitle: "Web 付费与 Serverless 链路实测区",
    paySubtitle: "本页托管于零审核 Serverless 架构，下面按钮直接调用真实后端 /api/checkout 与 HMAC 验签 Webhook（未填 Creem 密钥时自动走沙箱模拟结账）。",
    apiOnline: "后端 API 在线",
    apiSandbox: "Creem 沙箱模式",
    apiLive: "Creem 真实收款模式",
    planYearName: "Pro 年度通行证",
    planYearPrice: "$14.99",
    planYearUnit: "/ 年",
    planYearDesc: "演示订阅制结账会话生成 + Webhook 回调闭环。",
    planLifeName: "早鸟终身买断",
    planLifePrice: "$29.99",
    planLifeUnit: "一次性",
    planLifeDesc: "演示一次性买断制结账，无需海外公司即可通过 MoR 全球收款。",
    payCta: "测试发起结账 →",
    payLoading: "正在创建结账会话…",
    footerCopy: "LapPulse · 独立开发 · 零审核 Web + iOS 原生双端实验",
  },
  en: {
    navSwolf: "SWOLF Lab",
    navCheckout: "Web Checkout",
    navJoinBeta: "Join TestFlight",
    heroTitle: "Apple Watch missed a lap?\nFix it in one tap.",
    heroLead:
      "A crisp OLED telemetry companion for Apple Watch swimmers: strip wall-rest from your active pace, repair missed turns non-destructively, and diagnose SWOLF efficiency — 100% on-device.",
    ctaPrimary: "Join Free TestFlight Beta",
    ctaSecondary: "Check Your SWOLF",
    heroNote: "iOS 17+ · Zero Account · Never mutates Apple Health originals",
    mockDistanceLabel: "Freestyle · 50m Pool",
    mockFixedBadge: "+1 Lap Fixed",
    mockActivePace: "Active Pace",
    mockActiveTime: "Swim Time",
    mockWallRest: "Wall Rest (Excluded)",
    mockInsightTitle: "Pure active pace excludes wall rest",
    mockInsightBody: "56% active swim ratio — 20m 27s of wall rest automatically removed so your true 100m speed stays honest.",
    sectionCapTitle: "Built around the three frustrations every lap swimmer hits",
    cap1Title: "1-tap missed lap repair, non-destructive",
    cap1Body: "Watch missed a flip turn? Add or edit laps cleanly without corrupting Apple Health. PRs, CSV, and Garmin .FIT stay 100% in sync.",
    cap2Title: "Your goal reshapes your dashboard",
    cap2Body: "Habit swimmers get the streak heatmap pinned first; calorie swimmers see burn & HR; racers open straight to SWOLF telemetry.",
    cap3Title: "Month, Quarter & Year history in one tap",
    cap3Body: "Browse past seasons effortlessly, jump directly to your latest swim when a month is empty, and track monthly volume rings.",
    calcTitle: "Free SWOLF & Active Pace Diagnostic",
    calcSubtitle: "SWOLF = seconds per length + strokes per length (lower is more efficient). Slide your numbers to benchmark efficiency instantly.",
    poolLabel: "Pool Length",
    lapTimeLabel: "Time per Length",
    strokesLabel: "Strokes per Length",
    resSwolf: "SWOLF Score",
    resPace: "Equivalent /100 Pace",
    resDps: "Distance / Stroke (DPS)",
    resTarget: "Efficient Target",
    grades: {
      elite: { label: "Elite Efficiency", tip: "Outstanding propulsion per stroke. Track late-set fatigue inflection laps to stay razor sharp." },
      efficient: { label: "Smooth Glide", tip: "Clean rhythm. Extending front-quadrant glide by 0.1m can shave another 1–2 strokes per length." },
      solid: { label: "Solid Builder", tip: "Right in the core club swimmer band. Hold steady active pace while practicing stroke-count drills." },
      building: { label: "Building Feel", tip: "Resist rushing turnover—slow down your catch and cut 2 strokes per length to swim faster with less effort." },
    } as Record<SwolfGradeKey, { label: string; tip: string }>,
    payTitle: "Live Serverless & Web Checkout Pipeline",
    paySubtitle: "Deployed with zero App Store review lag. Buttons below call real /api/checkout + HMAC-verified /api/webhook/creem (auto-sandboxed until Creem keys are added).",
    apiOnline: "API Healthy",
    apiSandbox: "Creem Sandbox Mode",
    apiLive: "Creem Live Mode",
    planYearName: "Pro Yearly Pass",
    planYearPrice: "$14.99",
    planYearUnit: "/ year",
    planYearDesc: "Tests recurring subscription checkout creation and signed webhook verification.",
    planLifeName: "Early Supporter Lifetime",
    planLifePrice: "$29.99",
    planLifeUnit: "one-time",
    planLifeDesc: "Tests one-time Merchant-of-Record global checkout with zero VAT overhead.",
    payCta: "Launch Checkout →",
    payLoading: "Creating session…",
    footerCopy: "LapPulse · Indie Studio · Zero-Review Web + Native iOS",
  },
};

export function LapPulseLanding() {
  const [lang, setLang] = useState<Lang>("zh");
  const [poolLength, setPoolLength] = useState<PoolLengthOption>(25);
  const [lapSeconds, setLapSeconds] = useState<number>(26);
  const [strokes, setStrokes] = useState<number>(17);

  const [healthMode, setHealthMode] = useState<"loading" | "sandbox" | "live" | "error">("loading");
  const [checkoutBusy, setCheckoutBusy] = useState<string | null>(null);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);

  const t = COPY[lang];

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

  const handlePoolChange = (nextPool: PoolLengthOption) => {
    const wasLong = poolLength >= 45;
    const isLong = nextPool >= 45;
    setPoolLength(nextPool);
    if (wasLong !== isLong) {
      setLapSeconds(isLong ? 54 : 26);
      setStrokes(isLong ? 36 : 17);
    }
  };

  const analysis = useMemo(
    () => calculateSwolfAnalysis(poolLength, lapSeconds, strokes),
    [poolLength, lapSeconds, strokes]
  );

  const gradeInfo = t.grades[analysis.grade];
  const paceUnit = poolLength === 22.86 ? "/100yd" : "/100m";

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
    <div className="relative overflow-x-clip">
      {/* Subtle underwater radial depth at top edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 h-[520px]"
        style={{
          background:
            "radial-gradient(60% 60% at 50% 0%, rgba(56, 189, 248, 0.12) 0%, rgba(5, 7, 11, 0) 100%)",
        }}
      />

      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-white/[0.08] bg-[#05070B]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-8">
          <a href="#" className="flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-sky-400">
            <Image
              src="/app-icon.png"
              alt="LapPulse App Icon"
              width={32}
              height={32}
              className="rounded-lg border border-white/15"
            />
            <span className="text-base font-bold tracking-[-0.02em] text-white">LapPulse</span>
          </a>

          <nav className="hidden items-center gap-7 text-sm text-white/65 md:flex">
            <a href="#swolf-lab" className="transition-colors hover:text-white">
              {t.navSwolf}
            </a>
            <a href="#web-checkout" className="transition-colors hover:text-white">
              {t.navCheckout}
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setLang(lang === "zh" ? "en" : "zh")}
              className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1.5 text-xs font-semibold text-white/80 transition hover:border-white/30 hover:text-white"
              aria-label="Switch language"
            >
              {lang === "zh" ? "EN" : "中文"}
            </button>
            <a
              href={TESTFLIGHT_URL}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-white px-4 py-1.5 text-xs font-bold text-[#05070B] transition hover:bg-sky-200"
            >
              {t.navJoinBeta}
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 pb-24 pt-14 sm:px-8 sm:pt-20">
        {/* Hero: Asymmetric Editorial Left + Real Instrument Telemetry Right */}
        <section className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <h1 className="whitespace-pre-line text-4xl font-extrabold leading-[1.08] tracking-[-0.03em] text-white sm:text-6xl">
              {t.heroTitle}
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/68 sm:text-lg">
              {t.heroLead}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={TESTFLIGHT_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-[#05070B] transition hover:bg-sky-200"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v12m0 0 4-4m-4 4-4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
                </svg>
                {t.ctaPrimary}
              </a>
              <a
                href="#swolf-lab"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-white/90 transition hover:border-sky-400/50 hover:bg-sky-400/10"
              >
                {t.ctaSecondary}
              </a>
            </div>

            <p className="mt-5 text-xs font-medium text-white/45">{t.heroNote}</p>
          </div>

          {/* Authentic LapPulse iOS Instrument Surface Preview */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-white/10 bg-[#0B1018] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.65)]">
              <div className="flex items-center justify-between gap-2 text-xs text-white/55">
                <span className="flex items-center gap-2 font-medium text-white/80">
                  <span className="h-2 w-2 rounded-full bg-sky-400" />
                  {t.mockDistanceLabel}
                </span>
                <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-300">
                  {t.mockFixedBadge}
                </span>
              </div>

              <div className="mt-5 flex items-baseline justify-between">
                <div className="font-mono text-5xl font-bold tracking-[-0.03em] text-white tabular-nums">
                  1,250 <span className="text-2xl font-semibold text-white/55">m</span>
                </div>
                <div className="font-mono text-xs text-white/45">19:20–20:06</div>
              </div>

              <div className="my-5 h-px bg-white/10" />

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <div className="text-[11px] text-white/45">{t.mockActivePace}</div>
                  <div className="mt-1 font-mono text-base font-bold text-sky-400 tabular-nums">
                    2&apos;06&quot;/100m
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-white/45">{t.mockActiveTime}</div>
                  <div className="mt-1 font-mono text-base font-bold text-white tabular-nums">
                    26m 01s
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-white/45">{t.mockWallRest}</div>
                  <div className="mt-1 font-mono text-base font-bold text-white/65 tabular-nums">
                    20m 27s
                  </div>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs font-semibold text-emerald-300 tabular-nums">
                  SWOLF 84 ↓
                </span>
                <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs font-semibold text-amber-300 tabular-nums">
                  438 kcal
                </span>
                <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs font-semibold text-white/75 tabular-nums">
                  DPS 2.18 m
                </span>
              </div>

              <div className="mt-5 rounded-xl border border-white/[0.08] bg-white/[0.03] p-4">
                <div className="text-xs font-semibold text-white">{t.mockInsightTitle}</div>
                <p className="mt-1 text-xs leading-relaxed text-white/60">{t.mockInsightBody}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Editorial Capabilities Band (Hairline rows instead of boxed card grid) */}
        <section className="mt-24 border-t border-white/10 pt-14">
          <h2 className="max-w-2xl text-2xl font-bold tracking-[-0.02em] text-white sm:text-3xl">
            {t.sectionCapTitle}
          </h2>
          <div className="mt-10 divide-y divide-white/10">
            {[
              { title: t.cap1Title, body: t.cap1Body, tag: "01" },
              { title: t.cap2Title, body: t.cap2Body, tag: "02" },
              { title: t.cap3Title, body: t.cap3Body, tag: "03" },
            ].map((item) => (
              <div
                key={item.tag}
                className="grid gap-3 py-7 md:grid-cols-12 md:items-baseline md:gap-8"
              >
                <div className="font-mono text-xs font-semibold text-sky-400 md:col-span-1">
                  {item.tag}
                </div>
                <h3 className="text-lg font-semibold text-white md:col-span-4">{item.title}</h3>
                <p className="text-sm leading-relaxed text-white/65 md:col-span-7">{item.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Interactive Free Lead-Magnet Tool: Live SWOLF & Pace Diagnostic */}
        <section id="swolf-lab" className="mt-24 scroll-mt-24 border-t border-white/10 pt-14">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-[-0.02em] text-white sm:text-3xl">
              {t.calcTitle}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/65 sm:text-base">
              {t.calcSubtitle}
            </p>
          </div>

          <div className="mt-9 grid gap-6 lg:grid-cols-12">
            {/* Controls */}
            <div className="space-y-6 rounded-2xl border border-white/10 bg-[#0B1018] p-6 lg:col-span-6">
              <div>
                <div className="mb-2.5 text-xs font-semibold text-white/60">{t.poolLabel}</div>
                <div className="inline-flex rounded-full border border-white/10 bg-white/[0.03] p-1">
                  {(
                    [
                      { value: 25 as PoolLengthOption, label: "25m" },
                      { value: 50 as PoolLengthOption, label: "50m" },
                      { value: 22.86 as PoolLengthOption, label: "25yd" },
                    ] as const
                  ).map((opt) => {
                    const active = poolLength === opt.value;
                    return (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() => handlePoolChange(opt.value)}
                        className={`rounded-full px-4 py-1.5 font-mono text-xs font-semibold transition ${
                          active
                            ? "bg-white text-[#05070B]"
                            : "text-white/65 hover:text-white"
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between text-xs">
                  <span className="font-semibold text-white/60">{t.lapTimeLabel}</span>
                  <span className="font-mono text-sm font-bold text-white tabular-nums">
                    {lapSeconds}s
                  </span>
                </div>
                <input
                  type="range"
                  min={poolLength >= 45 ? 25 : 12}
                  max={poolLength >= 45 ? 120 : 65}
                  value={lapSeconds}
                  onChange={(e) => setLapSeconds(Number(e.target.value))}
                  className="pool-slider w-full"
                  aria-label={t.lapTimeLabel}
                />
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between text-xs">
                  <span className="font-semibold text-white/60">{t.strokesLabel}</span>
                  <span className="font-mono text-sm font-bold text-white tabular-nums">
                    {strokes}
                  </span>
                </div>
                <input
                  type="range"
                  min={poolLength >= 45 ? 16 : 8}
                  max={poolLength >= 45 ? 65 : 36}
                  value={strokes}
                  onChange={(e) => setStrokes(Number(e.target.value))}
                  className="pool-slider w-full"
                  aria-label={t.strokesLabel}
                />
              </div>
            </div>

            {/* Live Diagnostic Output */}
            <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0B1018] p-6 lg:col-span-6">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-white/55">{t.resSwolf}</span>
                  <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-300">
                    {gradeInfo.label}
                  </span>
                </div>

                <div className="mt-3 flex items-baseline gap-3">
                  <span className="font-mono text-6xl font-extrabold tracking-[-0.03em] text-white tabular-nums">
                    {analysis.swolf}
                  </span>
                  <span className="font-mono text-sm text-white/50">
                    {t.resTarget}: {analysis.targetRange[0]}–{analysis.targetRange[1]} ↓
                  </span>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-4 border-t border-white/10 pt-5">
                  <div>
                    <div className="text-xs text-white/50">{t.resPace}</div>
                    <div className="mt-1 font-mono text-xl font-bold text-sky-400 tabular-nums">
                      {formatPace(analysis.pacePer100Seconds)}
                      <span className="text-xs font-medium text-white/55">{paceUnit}</span>
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-white/50">{t.resDps}</div>
                    <div className="mt-1 font-mono text-xl font-bold text-white tabular-nums">
                      {analysis.dpsMeters.toFixed(2)}{" "}
                      <span className="text-xs font-medium text-white/55">m</span>
                    </div>
                  </div>
                </div>
              </div>

              <p className="mt-6 rounded-xl border border-white/[0.08] bg-white/[0.03] p-4 text-xs leading-relaxed text-white/72">
                {gradeInfo.tip}
              </p>
            </div>
          </div>
        </section>

        {/* Web Checkout & Serverless Pipeline Verification Section */}
        <section id="web-checkout" className="mt-24 scroll-mt-24 border-t border-white/10 pt-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-bold tracking-[-0.02em] text-white sm:text-3xl">
                {t.payTitle}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/65 sm:text-base">
                {t.paySubtitle}
              </p>
            </div>

            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#0B1018] px-3.5 py-1.5 text-xs font-medium text-white/80">
              <span
                className={`h-2 w-2 rounded-full ${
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
            </div>
          </div>

          {checkoutError && (
            <div className="mt-5 rounded-xl border border-rose-400/30 bg-rose-500/10 px-4 py-3 text-xs text-rose-200">
              {checkoutError}
            </div>
          )}

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {(
              [
                {
                  id: "pro_yearly" as const,
                  name: t.planYearName,
                  price: t.planYearPrice,
                  unit: t.planYearUnit,
                  desc: t.planYearDesc,
                  highlight: false,
                },
                {
                  id: "pro_lifetime" as const,
                  name: t.planLifeName,
                  price: t.planLifePrice,
                  unit: t.planLifeUnit,
                  desc: t.planLifeDesc,
                  highlight: true,
                },
              ] as const
            ).map((plan) => (
              <div
                key={plan.id}
                className={`flex flex-col justify-between rounded-2xl border p-6 ${
                  plan.highlight
                    ? "border-sky-400/45 bg-[#0D1623]"
                    : "border-white/10 bg-[#0B1018]"
                }`}
              >
                <div>
                  <div className="text-sm font-semibold text-white">{plan.name}</div>
                  <div className="mt-3 flex items-baseline gap-2">
                    <span className="font-mono text-4xl font-extrabold text-white tabular-nums">
                      {plan.price}
                    </span>
                    <span className="text-xs text-white/55">{plan.unit}</span>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-white/65">{plan.desc}</p>
                </div>

                <button
                  type="button"
                  disabled={checkoutBusy !== null}
                  onClick={() => startCheckout(plan.id)}
                  className={`mt-6 w-full rounded-full px-5 py-3 text-sm font-bold transition disabled:opacity-55 ${
                    plan.highlight
                      ? "bg-white text-[#05070B] hover:bg-sky-200"
                      : "border border-white/15 bg-white/[0.06] text-white hover:border-white/35 hover:bg-white/10"
                  }`}
                >
                  {checkoutBusy === plan.id ? t.payLoading : t.payCta}
                </button>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-white/[0.08] py-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 text-xs text-white/45 sm:px-8">
          <span>{t.footerCopy}</span>
          <div className="flex items-center gap-5">
            <a href="/api/health" target="_blank" rel="noreferrer" className="font-mono hover:text-white">
              /api/health
            </a>
            <a href={TESTFLIGHT_URL} target="_blank" rel="noreferrer" className="hover:text-white">
              TestFlight
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
