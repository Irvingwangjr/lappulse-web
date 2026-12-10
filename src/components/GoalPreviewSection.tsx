"use client";

import { CalendarCheck2, Flame, Gauge, Waves } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface Props {
  lang: "zh" | "en";
}

type PersonaKey = "habit" | "fitness" | "pace" | "triathlon";

interface PersonaSpec {
  id: PersonaKey;
  labelZh: string;
  labelEn: string;
  summaryZh: string;
  summaryEn: string;
  orderZh: string[];
  orderEn: string[];
  kpis: { labelZh: string; labelEn: string; value: string; tone: string }[];
  accentDot: string;
}

const PERSONAS: PersonaSpec[] = [
  {
    id: "habit",
    labelZh: "习惯打卡",
    labelEn: "Habit Streak",
    summaryZh: "隐藏冷门术语，打卡热力墙直接置顶，重点反馈连续周数与本月场次，轻松坚持下水节奏。",
    summaryEn: "Hides technical jargon, pins the consistency heatmap right below your hero, and celebrates weekly streaks.",
    orderZh: ["1. 泳训打卡热力墙（置顶）", "2. 最近一场速报（距离 · 时长 · 热量）", "3. 月 / 季 / 年泳量柱图"],
    orderEn: ["1. Swim Heatmap Wall (Pinned First)", "2. Latest Swim (Distance · Time · Burn)", "3. Month / Quarter / Year Volume"],
    kpis: [
      { labelZh: "连续打卡", labelEn: "Week Streak", value: "6 wks", tone: "text-amber-300" },
      { labelZh: "本月下水", labelEn: "Sessions", value: "11", tone: "text-violet-300" },
      { labelZh: "纯游时长", labelEn: "Active Time", value: "5h 18m", tone: "text-foreground" },
    ],
    accentDot: "bg-violet-400",
  },
  {
    id: "fitness",
    labelZh: "燃脂塑形",
    labelEn: "Fitness & Burn",
    summaryZh: "把消耗热量、纯游时长与平均心率提到首屏与详情最前排，有氧燃脂效率一眼看清。",
    summaryEn: "Brings active calories, swim duration, and heart rate to the top of both Pool Hub and session debriefs.",
    orderZh: ["1. 最近一场燃脂速报（kcal · 时长 · 心率）", "2. 泳训打卡热力墙", "3. 周期消耗与泳量趋势"],
    orderEn: ["1. Latest Burn Debrief (kcal · Time · HR)", "2. Consistency Heatmap Wall", "3. Period Volume & Burn Chart"],
    kpis: [
      { labelZh: "累计消耗", labelEn: "Active Burn", value: "4,820 kcal", tone: "text-amber-300" },
      { labelZh: "平均心率", labelEn: "Avg HR", value: "142 bpm", tone: "text-rose-300" },
      { labelZh: "纯游时长", labelEn: "Active Time", value: "4h 52m", tone: "text-foreground" },
    ],
    accentDot: "bg-orange-400",
  },
  {
    id: "pace",
    labelZh: "提速 SWOLF",
    labelEn: "Pace & SWOLF",
    summaryZh: "顶部保留 SWOLF 目标区间标尺，详情遥测曲线默认切到 SWOLF，直击单划效率与掉速拐点。",
    summaryEn: "Surfaces your SWOLF benchmark band up top and defaults detail telemetry directly to per-lap SWOLF efficiency.",
    orderZh: ["1. 最近一场配速 & SWOLF 速报", "2. 月 / 季 / 年泳量柱图", "3. 打卡热力墙"],
    orderEn: ["1. Pace & SWOLF Debrief", "2. Month / Quarter / Year Chart", "3. Consistency Heatmap Wall"],
    kpis: [
      { labelZh: "纯游配速", labelEn: "Active Pace", value: "1'52\"/100m", tone: "text-sky-400" },
      { labelZh: "最佳 SWOLF", labelEn: "Best SWOLF", value: "38 ↓", tone: "text-emerald-300" },
      { labelZh: "平均划幅", labelEn: "Avg DPS", value: "1.64 m", tone: "text-foreground" },
    ],
    accentDot: "bg-sky-400",
  },
  {
    id: "triathlon",
    labelZh: "铁三耐力",
    labelEn: "Triathlon",
    summaryZh: "月 / 季 / 年蓄量柱图置顶，突出均场里程、纯游时间占比（剔除池边休息）与配速稳定性。",
    summaryEn: "Pins Month / Quarter / Year endurance volume first, emphasizing session average distance and active swim ratio.",
    orderZh: ["1. 月 / 季 / 年耐力蓄量柱图（置顶）", "2. 最近一场速报（距离 · 配速 · 纯游占比）", "3. 打卡热力墙"],
    orderEn: ["1. Month / Quarter / Year Volume (Pinned)", "2. Latest Swim (Dist · Pace · Active %)", "3. Consistency Heatmap Wall"],
    kpis: [
      { labelZh: "季度蓄量", labelEn: "Quarter Vol", value: "48,500 m", tone: "text-emerald-300" },
      { labelZh: "均场里程", labelEn: "Avg / Swim", value: "2,425 m", tone: "text-sky-400" },
      { labelZh: "纯游占比", labelEn: "Active Ratio", value: "84%", tone: "text-foreground" },
    ],
    accentDot: "bg-emerald-400",
  },
];

const HEATMAP_CELLS = [
  0, 1, 0, 2, 0, 1, 0,
  1, 0, 2, 0, 3, 0, 1,
  0, 2, 0, 1, 0, 2, 0,
  1, 0, 3, 0, 2, 0, 1,
];

const VOLUME_BARS = [42, 68, 54, 86, 72, 100, 64, 91];

export function GoalPreviewSection({ lang }: Props) {
  const isZh = lang === "zh";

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
        <h2 className="text-2xl font-bold tracking-[-0.02em] text-foreground sm:text-3xl">
          {isZh ? "问卷不是摆设：你的目标决定首页长什么样" : "Your swim goal reshapes the entire dashboard"}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
          {isZh
            ? "拒绝用同一套复杂表格劝退新手。点一下下面 4 种泳者目标，预览 LapPulse iOS 如何自动重排首页模块与核心指标（设置页随时 1 秒切换）。"
            : "No one-size-fits-all spreadsheet. Switch between the four swimmer profiles below to preview how LapPulse reorders your hub and metrics live."}
        </p>
      </div>

      <Tabs defaultValue="habit" className="mt-8 w-full">
        <TabsList className="grid h-auto w-full max-w-2xl grid-cols-2 gap-1 bg-card p-1.5 sm:grid-cols-4">
          {PERSONAS.map((p) => (
            <TabsTrigger
              key={p.id}
              value={p.id}
              className="flex items-center justify-center gap-1.5 py-2 text-xs font-semibold"
            >
              {iconFor(p.id)}
              <span>{isZh ? p.labelZh : p.labelEn}</span>
            </TabsTrigger>
          ))}
        </TabsList>

        {PERSONAS.map((p) => (
          <TabsContent key={p.id} value={p.id} className="mt-5">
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
                {/* Left: Active KPI Strip + Reordered Modules List */}
                <div className="flex flex-col gap-5 lg:col-span-7">
                  <div className="grid grid-cols-3 gap-3 rounded-xl border border-white/[0.08] bg-black/30 p-4">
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
                  </div>

                  <div className="flex flex-col gap-2">
                    <div className="text-xs font-semibold text-muted-foreground">
                      {isZh ? "首页自动排布顺序" : "Auto-arranged Hub Hierarchy"}
                    </div>
                    <div className="flex flex-col gap-2">
                      {(isZh ? p.orderZh : p.orderEn).map((row, idx) => (
                        <div
                          key={row}
                          className={`flex items-center justify-between rounded-lg border px-3.5 py-2.5 text-xs font-medium ${
                            idx === 0
                              ? "border-sky-400/35 bg-sky-400/10 text-foreground"
                              : "border-white/[0.07] bg-white/[0.02] text-muted-foreground"
                          }`}
                        >
                          <span>{row}</span>
                          {idx === 0 && (
                            <Badge variant="secondary" className="font-mono text-[10px] text-sky-300">
                              {isZh ? "首屏优先" : "Top Slot"}
                            </Badge>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right: Visual Widget Matching This Persona */}
                <div className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-black/30 p-4 lg:col-span-5">
                  {p.id === "habit" ? (
                    <div className="flex flex-col gap-3">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-foreground">
                          {isZh ? "泳训打卡热力墙" : "Swim Consistency Wall"}
                        </span>
                        <span className="font-mono text-[11px] text-violet-300">3 / 3 {isZh ? "本周达标" : "wk"}</span>
                      </div>
                      <div className="grid grid-cols-7 gap-1.5">
                        {HEATMAP_CELLS.map((lvl, idx) => (
                          <div
                            key={idx}
                            className={`aspect-square rounded-[4px] ${
                              lvl === 0
                                ? "bg-white/[0.05]"
                                : lvl === 1
                                ? "bg-sky-400/30"
                                : lvl === 2
                                ? "bg-sky-400/65"
                                : "bg-sky-400"
                            }`}
                          />
                        ))}
                      </div>
                      <Separator />
                      <p className="text-[11px] text-muted-foreground">
                        {isZh ? "支持展开 52 周全年打卡与 4:5 一键分享海报。" : "Expands to 52 weeks with 1-tap 4:5 share posters."}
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
                          {p.id === "triathlon" ? "Q3 · 48.5k" : p.id === "fitness" ? "Avg 440 kcal" : "Target 35–42"}
                        </span>
                      </div>
                      <div className="flex h-28 items-end gap-2 pt-2">
                        {VOLUME_BARS.map((h, i) => (
                          <div
                            key={i}
                            className={`flex-1 rounded-t-sm transition-all ${
                              i === VOLUME_BARS.length - 1
                                ? p.id === "fitness"
                                  ? "bg-amber-400"
                                  : p.id === "triathlon"
                                  ? "bg-emerald-400"
                                  : "bg-sky-400"
                                : "bg-white/20"
                            }`}
                            style={{ height: `${h}%` }}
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
          </TabsContent>
        ))}
      </Tabs>
    </section>
  );
}
