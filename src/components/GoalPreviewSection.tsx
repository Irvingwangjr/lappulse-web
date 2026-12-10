"use client";

import { useState } from "react";
import { CalendarCheck2, Flame, Gauge, Waves } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { SpotlightSurface } from "@/components/SpotlightCard";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

interface Props {
  lang: "zh" | "en";
}

type PersonaKey = "habit" | "fitness" | "pace" | "triathlon";
type ModuleID = "heatmap" | "debrief" | "volume";

interface PersonaSpec {
  id: PersonaKey;
  labelZh: string;
  labelEn: string;
  summaryZh: string;
  summaryEn: string;
  moduleOrder: ModuleID[];
  moduleMeta: Record<ModuleID, { zh: string; en: string }>;
  kpis: { labelZh: string; labelEn: string; value: string; tone: string }[];
  accentDot: string;
  barHeights: number[];
}

const PERSONAS: Record<PersonaKey, PersonaSpec> = {
  habit: {
    id: "habit",
    labelZh: "习惯打卡",
    labelEn: "Habit Streak",
    summaryZh: "隐藏冷门术语，打卡热力墙直接置顶，重点反馈连续周数与本月场次，轻松坚持下水节奏。",
    summaryEn: "Hides technical jargon, pins the consistency heatmap right below your hero, and celebrates weekly streaks.",
    moduleOrder: ["heatmap", "debrief", "volume"],
    moduleMeta: {
      heatmap: { zh: "泳训打卡热力墙（连续周数）", en: "Swim Heatmap Wall (Weekly Streak)" },
      debrief: { zh: "最近一场速报（距离 · 时长 · 热量）", en: "Latest Swim (Distance · Time · Burn)" },
      volume: { zh: "月 / 季 / 年泳量柱图", en: "Month / Quarter / Year Volume" },
    },
    kpis: [
      { labelZh: "连续打卡", labelEn: "Week Streak", value: "6 wks", tone: "text-amber-600 dark:text-amber-300" },
      { labelZh: "本月下水", labelEn: "Sessions", value: "11", tone: "text-violet-600 dark:text-violet-300" },
      { labelZh: "纯游时长", labelEn: "Active Time", value: "5h 18m", tone: "text-foreground" },
    ],
    accentDot: "bg-violet-400",
    barHeights: [45, 62, 58, 76, 80, 92, 70, 88],
  },
  fitness: {
    id: "fitness",
    labelZh: "燃脂塑形",
    labelEn: "Fitness & Burn",
    summaryZh: "把消耗热量、纯游时长与平均心率提到首屏与详情最前排，有氧燃脂效率一眼看清。",
    summaryEn: "Brings active calories, swim duration, and heart rate to the top of both Pool Hub and session debriefs.",
    moduleOrder: ["debrief", "heatmap", "volume"],
    moduleMeta: {
      debrief: { zh: "最近一场燃脂速报（kcal · 时长 · 心率）", en: "Latest Burn Debrief (kcal · Time · HR)" },
      heatmap: { zh: "泳训打卡热力墙", en: "Consistency Heatmap Wall" },
      volume: { zh: "周期消耗与泳量趋势", en: "Period Volume & Burn Chart" },
    },
    kpis: [
      { labelZh: "累计消耗", labelEn: "Active Burn", value: "4,820 kcal", tone: "text-amber-600 dark:text-amber-300" },
      { labelZh: "平均心率", labelEn: "Avg HR", value: "142 bpm", tone: "text-rose-600 dark:text-rose-300" },
      { labelZh: "纯游时长", labelEn: "Active Time", value: "4h 52m", tone: "text-foreground" },
    ],
    accentDot: "bg-orange-400",
    barHeights: [52, 74, 66, 82, 79, 95, 68, 90],
  },
  pace: {
    id: "pace",
    labelZh: "提速 SWOLF",
    labelEn: "Pace & SWOLF",
    summaryZh: "顶部保留 SWOLF 目标区间标尺，详情遥测曲线默认切到 SWOLF，直击单划效率与掉速拐点。",
    summaryEn: "Surfaces your SWOLF benchmark band up top and defaults detail telemetry directly to per-lap SWOLF efficiency.",
    moduleOrder: ["debrief", "volume", "heatmap"],
    moduleMeta: {
      debrief: { zh: "最近一场配速 & SWOLF 速报", en: "Pace & SWOLF Debrief" },
      volume: { zh: "月 / 季 / 年效率与泳量趋势", en: "Month / Quarter / Year Efficiency" },
      heatmap: { zh: "打卡热力墙", en: "Consistency Heatmap Wall" },
    },
    kpis: [
      { labelZh: "纯游配速", labelEn: "Active Pace", value: "1'52\"/100m", tone: "text-sky-600 dark:text-sky-400" },
      { labelZh: "最佳 SWOLF", labelEn: "Best SWOLF", value: "38 ↓", tone: "text-emerald-600 dark:text-emerald-300" },
      { labelZh: "平均划幅", labelEn: "Avg DPS", value: "1.64 m", tone: "text-foreground" },
    ],
    accentDot: "bg-sky-400",
    barHeights: [64, 58, 72, 68, 84, 78, 92, 98],
  },
  triathlon: {
    id: "triathlon",
    labelZh: "铁三耐力",
    labelEn: "Triathlon",
    summaryZh: "月 / 季 / 年蓄量柱图置顶，突出均场里程、纯游时间占比（剔除池边休息）与配速稳定性。",
    summaryEn: "Pins Month / Quarter / Year endurance volume first, emphasizing session average distance and active swim ratio.",
    moduleOrder: ["volume", "debrief", "heatmap"],
    moduleMeta: {
      volume: { zh: "月 / 季 / 年耐力蓄量柱图（置顶）", en: "Month / Quarter / Year Volume (Pinned)" },
      debrief: { zh: "最近一场速报（距离 · 配速 · 纯游占比）", en: "Latest Swim (Dist · Pace · Active %)" },
      heatmap: { zh: "打卡热力墙", en: "Consistency Heatmap Wall" },
    },
    kpis: [
      { labelZh: "季度蓄量", labelEn: "Quarter Vol", value: "48,500 m", tone: "text-emerald-600 dark:text-emerald-300" },
      { labelZh: "均场里程", labelEn: "Avg / Swim", value: "2,425 m", tone: "text-sky-600 dark:text-sky-400" },
      { labelZh: "纯游占比", labelEn: "Active Ratio", value: "84%", tone: "text-foreground" },
    ],
    accentDot: "bg-emerald-400",
    barHeights: [42, 68, 54, 86, 72, 100, 64, 94],
  },
};

const PERSONA_ORDER: PersonaKey[] = ["habit", "fitness", "pace", "triathlon"];

const HEATMAP_CELLS = [
  0, 1, 0, 2, 0, 1, 0,
  1, 0, 2, 0, 3, 0, 1,
  0, 2, 0, 1, 0, 2, 0,
  1, 0, 3, 0, 2, 0, 1,
];

export function GoalPreviewSection({ lang }: Props) {
  const [selected, setSelected] = useState<PersonaKey>("habit");
  const isZh = lang === "zh";
  const p = PERSONAS[selected];

  const iconFor = (id: PersonaKey) => {
    switch (id) {
      case "habit":
        return <CalendarCheck2 className="size-3.5" />;
      case "fitness":
        return <Flame className="size-3.5" />;
      case "pace":
        return <Gauge className="size-3.5" />;
      case "triathlon":
        return <Waves className="size-3.5" />;
    }
  };

  return (
    <section id="adaptive-ui" className="mt-24 scroll-mt-24 border-t border-border pt-14">
      <div className="max-w-2xl">
        <h2 className="text-balance text-2xl font-bold tracking-[-0.02em] text-foreground sm:text-3xl">
          {isZh ? "问卷不是摆设：你的目标决定首页长什么样" : "Your swim goal reshapes the entire dashboard"}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
          {isZh
            ? "点一下下面 4 种泳者目标，观察下方首页模块如何真实重排位置并切换指标重点（iOS 设置页随时 1 秒切换）。"
            : "Switch between the four swimmer goals below and watch the dashboard modules physically reorder around what matters most."}
        </p>
      </div>

      {/* Sliding Spring layoutId Pill Bar */}
      <div
        role="tablist"
        aria-label={isZh ? "选择泳者目标" : "Select swimmer goal"}
        className="mt-8 grid w-full max-w-2xl grid-cols-2 gap-1 rounded-xl border border-border bg-card p-1.5 sm:grid-cols-4"
      >
        {PERSONA_ORDER.map((id) => {
          const item = PERSONAS[id];
          const active = selected === id;
          return (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelected(id)}
              className={`relative flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold transition-colors ${
                active ? "text-foreground" : "text-muted-foreground hover:text-foreground/85"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="activeGoalTabPill"
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-lg border border-sky-500/25 bg-sky-500/12 dark:border-white/15 dark:bg-white/[0.08]"
                />
              )}
              <span className="relative z-10 flex items-center gap-1.5">
                {iconFor(id)}
                <span>{isZh ? item.labelZh : item.labelEn}</span>
              </span>
            </button>
          );
        })}
      </div>

      <SpotlightSurface className="mt-5">
        <Card className="border-border bg-card">
          <CardHeader className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-col gap-1">
              <CardTitle className="flex items-center gap-2 text-base">
                <span className={`size-2 rounded-full ${p.accentDot}`} />
                <span>{isZh ? p.labelZh : p.labelEn}</span>
              </CardTitle>
              <CardDescription className="max-w-2xl text-xs leading-relaxed sm:text-sm">
                {isZh ? p.summaryZh : p.summaryEn}
              </CardDescription>
            </div>
            <Badge variant="outline" className="w-fit font-mono text-[11px]">
              {isZh ? "Build #21 已上线" : "Live in Build #21"}
            </Badge>
          </CardHeader>

          <CardContent className="grid gap-6 lg:grid-cols-12">
            {/* Left: Smooth KPI Switch + Real FLIP-Reordering Hub Modules */}
            <div className="flex flex-col gap-5 lg:col-span-7">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="grid grid-cols-3 gap-3 rounded-xl border border-border bg-muted/60 p-4"
                >
                  {p.kpis.map((k) => (
                    <div key={k.labelEn} className="flex flex-col gap-1">
                      <span className="text-[11px] text-muted-foreground">
                        {isZh ? k.labelZh : k.labelEn}
                      </span>
                      <span className={`font-mono text-base font-bold tabular-nums sm:text-lg ${k.tone}`}>
                        {k.value}
                      </span>
                    </div>
                  ))}
                </motion.div>
              </AnimatePresence>

              <div className="flex flex-col gap-2">
                <div className="text-xs font-semibold text-muted-foreground">
                  {isZh ? "首页自动排布顺序（切换目标观察重排动画）" : "Auto-arranged Hub Hierarchy (watch modules reorder)"}
                </div>
                <div className="flex flex-col gap-2">
                  {p.moduleOrder.map((modId, idx) => (
                    <motion.div
                      key={modId}
                      layout
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className={`flex items-center justify-between rounded-lg border px-3.5 py-2.5 text-xs font-medium ${
                        idx === 0
                          ? "border-sky-500/40 bg-sky-500/10 text-foreground"
                          : "border-border bg-muted/40 text-muted-foreground"
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span className="font-mono text-[11px] text-sky-600 tabular-nums dark:text-sky-400">
                          {idx + 1}.
                        </span>
                        <span>{isZh ? p.moduleMeta[modId].zh : p.moduleMeta[modId].en}</span>
                      </span>
                      {idx === 0 && (
                        <Badge variant="secondary" className="font-mono text-[10px] text-sky-700 dark:text-sky-300">
                          {isZh ? "首屏优先" : "Top Slot"}
                        </Badge>
                      )}
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Animated Visual Widget (Diagonal Ripple Heatmap or Morphing Bars) */}
            <div className="flex flex-col justify-between rounded-xl border border-border bg-muted/60 p-4 lg:col-span-5">
              {p.id === "habit" ? (
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-foreground">
                      {isZh ? "泳训打卡热力墙" : "Swim Consistency Wall"}
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-violet-600 dark:text-violet-300">
                      3 / 3 {isZh ? "本周达标" : "wk"}
                    </span>
                  </div>
                  <div className="grid grid-cols-7 gap-1.5">
                    {HEATMAP_CELLS.map((lvl, idx) => {
                      const row = Math.floor(idx / 7);
                      const col = idx % 7;
                      return (
                        <motion.div
                          key={`${selected}-${idx}`}
                          initial={{ opacity: 0.2, scale: 0.72 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{
                            delay: (row + col) * 0.024,
                            duration: 0.28,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className={`aspect-square rounded-[4px] ${
                            lvl === 0
                              ? "bg-slate-200/80 dark:bg-white/[0.06]"
                              : lvl === 1
                              ? "bg-sky-300/70 dark:bg-sky-400/30"
                              : lvl === 2
                              ? "bg-sky-400 dark:bg-sky-400/65"
                              : "bg-sky-600 shadow-[0_0_10px_rgba(2,132,199,0.35)] dark:bg-sky-400"
                          }`}
                        />
                      );
                    })}
                  </div>
                  <Separator />
                  <p className="text-[11px] text-muted-foreground">
                    {isZh
                      ? "支持展开 52 周全年打卡与 4:5 一键分享海报。"
                      : "Expands to 52 weeks with 1-tap 4:5 share posters."}
                  </p>
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-foreground">
                      {p.id === "triathlon"
                        ? isZh
                          ? "季 / 年耐力蓄量趋势"
                          : "Quarter / Year Endurance Volume"
                        : p.id === "fitness"
                        ? isZh
                          ? "单次燃脂效率趋势"
                          : "Session Calorie Burn Trend"
                        : isZh
                        ? "每趟 SWOLF 效率曲线"
                        : "Per-Lap SWOLF Efficiency"}
                    </span>
                    <span className="font-mono text-[11px] text-sky-400">
                      {p.id === "triathlon"
                        ? "Q3 · 48.5k"
                        : p.id === "fitness"
                        ? "Avg 440 kcal"
                        : "Target 35–42"}
                    </span>
                  </div>
                  <div className="flex h-28 items-end gap-2 pt-2">
                    {p.barHeights.map((h, i) => (
                      <motion.div
                        key={i}
                        animate={{ height: `${h}%` }}
                        transition={{
                          type: "spring",
                          stiffness: 280,
                          damping: 26,
                          delay: i * 0.018,
                        }}
                        className={`flex-1 rounded-t-sm ${
                          i === p.barHeights.length - 1
                            ? p.id === "fitness"
                              ? "bg-amber-500 dark:bg-amber-400"
                              : p.id === "triathlon"
                              ? "bg-emerald-500 dark:bg-emerald-400"
                              : "bg-sky-500 dark:bg-sky-400"
                            : "bg-slate-300 dark:bg-white/20"
                        }`}
                      />
                    ))}
                  </div>
                  <Separator />
                  <p className="text-[11px] text-muted-foreground">
                    {isZh
                      ? "支持按月 / 季 / 年翻看往期记录，空当月一键直达最近一次泳训。"
                      : "Navigate Month, Quarter & Year history with 1-tap jump to your latest swim."}
                  </p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </SpotlightSurface>
    </section>
  );
}
