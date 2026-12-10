"use client";

import { useMemo, useState } from "react";
import { Check, Copy, Gauge, Timer } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Slider } from "@/components/ui/slider";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
  calculateCssAnalysis,
  calculateSwolfAnalysis,
  formatMinutesSeconds,
  formatPace,
  type PoolLengthOption,
  type SwolfGradeKey,
} from "@/lib/swolf";

interface Props {
  lang: "zh" | "en";
}

const GRADES: Record<
  "zh" | "en",
  Record<SwolfGradeKey, { label: string; tip: string }>
> = {
  zh: {
    elite: {
      label: "竞技高效",
      tip: "推进与抱水效率极佳，建议关注 1500m 后程疲劳段的掉速拐点与划幅保持。",
    },
    efficient: {
      label: "水感顺畅",
      tip: "节奏非常稳！试着把前伸滑行再拉长 0.1m，每趟再省 1–2 次划水就能跨进竞技档。",
    },
    solid: {
      label: "稳定进阶",
      tip: "主力进阶区间。先稳住纯游配速，下一次热身加一组 4×50m 减划数练习效果最明显。",
    },
    building: {
      label: "打磨水感",
      tip: "别急着加快划频，先放慢节奏找清抱水推进感——单趟少划 2 下往往游得更快更省力。",
    },
  },
  en: {
    elite: {
      label: "Elite Efficiency",
      tip: "Outstanding propulsion per stroke. Watch late-set fatigue inflection laps to stay sharp over 1500m+.",
    },
    efficient: {
      label: "Smooth Glide",
      tip: "Clean rhythm. Extending front-quadrant glide by 0.1m can shave another 1–2 strokes per length.",
    },
    solid: {
      label: "Solid Builder",
      tip: "Right in the core club swimmer band. Hold steady active pace and add 4×50m stroke-count drills.",
    },
    building: {
      label: "Building Feel",
      tip: "Resist rushing turnover—slow down your catch and cut 2 strokes per length to swim faster with less effort.",
    },
  },
};

const CSS_ZONE_LABELS = {
  zh: {
    recovery: { name: "轻松恢复 / 技术", desc: "热身、冷身与减划水感练习" },
    endurance: { name: "有氧耐力巡航", desc: "长距离连续游与铁三基础配速" },
    threshold: { name: "CSS 阈值主项", desc: "100m / 200m 间歇（休 15–20s）提速核心" },
    vo2: { name: "VO2 Max 冲刺", desc: "50m / 100m 高强度速度刺激" },
  },
  en: {
    recovery: { name: "Easy / Drills", desc: "Warm-up, cool-down & stroke feel" },
    endurance: { name: "Aerobic Cruise", desc: "Sustained long swims & triathlon base" },
    threshold: { name: "CSS Threshold", desc: "100m / 200m repeats (15–20s rest)" },
    vo2: { name: "VO2 Max Speed", desc: "Short high-intensity 50m / 100m sets" },
  },
};

export function SwolfCssLab({ lang }: Props) {
  const isZh = lang === "zh";

  // SWOLF calculator state
  const [poolLength, setPoolLength] = useState<PoolLengthOption>(25);
  const [lapSeconds, setLapSeconds] = useState<number>(26);
  const [strokes, setStrokes] = useState<number>(17);
  const [copied, setCopied] = useState(false);

  // CSS 400m / 200m state (default: 400m in 7:20 = 440s, 200m in 3:30 = 210s -> CSS 1'55"/100m)
  const [t400, setT400] = useState<number>(440);
  const [t200, setT200] = useState<number>(210);

  const handlePoolChange = (nextPool: PoolLengthOption) => {
    const wasLong = poolLength >= 45;
    const isLong = nextPool >= 45;
    setPoolLength(nextPool);
    if (wasLong !== isLong) {
      setLapSeconds(isLong ? 54 : 26);
      setStrokes(isLong ? 36 : 17);
    }
  };

  const swolfAnalysis = useMemo(
    () => calculateSwolfAnalysis(poolLength, lapSeconds, strokes),
    [poolLength, lapSeconds, strokes]
  );

  const cssAnalysis = useMemo(() => calculateCssAnalysis(t400, t200), [t400, t200]);
  const gradeInfo = GRADES[lang][swolfAnalysis.grade];
  const paceUnit = poolLength === 22.86 ? "/100yd" : "/100m";

  const copySummary = async () => {
    const poolStr = poolLength === 22.86 ? "25yd" : `${poolLength}m`;
    const text = isZh
      ? `我的 LapPulse 泳力速测（${poolStr}）：SWOLF ${swolfAnalysis.swolf}（${gradeInfo.label}）｜等效配速 ${formatPace(swolfAnalysis.pacePer100Seconds)}${paceUnit}｜单划滑行 DPS ${swolfAnalysis.dpsMeters.toFixed(2)}m`
      : `My LapPulse Swim Benchmark (${poolStr}): SWOLF ${swolfAnalysis.swolf} (${gradeInfo.label}) | Pace ${formatPace(swolfAnalysis.pacePer100Seconds)}${paceUnit} | DPS ${swolfAnalysis.dpsMeters.toFixed(2)}m`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  return (
    <section id="swolf-lab" className="mt-24 scroll-mt-24 border-t border-border pt-14">
      <div className="max-w-2xl">
        <h2 className="text-balance text-2xl font-bold tracking-[-0.02em] text-foreground sm:text-3xl">
          {isZh ? "免费泳力实验室：SWOLF & CSS 配速诊断" : "Free Swim Telemetry Lab: SWOLF & CSS Zones"}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
          {isZh
            ? "采用与 LapPulse iOS 完全一致的算法。无需下载即可先测单趟划水效率，或用 400m + 200m 成绩算出你的科学间歇训练配速。"
            : "Powered by the exact same engine as LapPulse iOS. Benchmark stroke efficiency or derive your 4 Critical Swim Speed (CSS) training zones right here."}
        </p>
      </div>

      <Tabs defaultValue="swolf" className="mt-8 w-full">
        <TabsList className="h-auto bg-card p-1.5">
          <TabsTrigger value="swolf" className="gap-1.5 px-4 py-2 text-xs font-semibold">
            <Gauge className="size-3.5" />
            <span>{isZh ? "SWOLF 效率诊断" : "SWOLF Diagnostic"}</span>
          </TabsTrigger>
          <TabsTrigger value="css" className="gap-1.5 px-4 py-2 text-xs font-semibold">
            <Timer className="size-3.5" />
            <span>{isZh ? "CSS 阈值配速计算器" : "CSS 400/200 Zones"}</span>
          </TabsTrigger>
        </TabsList>

        {/* Tab 1: SWOLF Diagnostic */}
        <TabsContent value="swolf" className="mt-5">
          <div className="grid gap-6 lg:grid-cols-12">
            <Card className="border-border bg-card lg:col-span-6">
              <CardHeader>
                <CardTitle className="text-base">
                  {isZh ? "输入你的单趟数据" : "Enter a typical length"}
                </CardTitle>
                <CardDescription className="text-xs">
                  {isZh
                    ? "SWOLF = 单趟用时(秒) + 单趟划水次数，数值越低代表每次划水越省力高效。"
                    : "SWOLF = seconds per length + strokes per length. Lower scores mean greater propulsion per stroke."}
                </CardDescription>
              </CardHeader>

              <CardContent className="flex flex-col gap-7">
                <div className="flex flex-col gap-2.5">
                  <span className="text-xs font-semibold text-muted-foreground">
                    {isZh ? "泳池长度" : "Pool Length"}
                  </span>
                  <ToggleGroup
                    value={[String(poolLength)]}
                    onValueChange={(vals) => {
                      const picked = vals[0];
                      if (picked) handlePoolChange(Number(picked) as PoolLengthOption);
                    }}
                    variant="outline"
                    className="w-fit"
                  >
                    <ToggleGroupItem value="25" className="px-4 font-mono text-xs">
                      25m
                    </ToggleGroupItem>
                    <ToggleGroupItem value="50" className="px-4 font-mono text-xs">
                      50m
                    </ToggleGroupItem>
                    <ToggleGroupItem value="22.86" className="px-4 font-mono text-xs">
                      25yd
                    </ToggleGroupItem>
                  </ToggleGroup>
                </div>

                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-muted-foreground">
                      {isZh ? "单趟用时" : "Time per Length"}
                    </span>
                    <span className="font-mono text-sm font-bold text-foreground tabular-nums">
                      {lapSeconds}s
                    </span>
                  </div>
                  <Slider
                    min={poolLength >= 45 ? 25 : 12}
                    max={poolLength >= 45 ? 120 : 65}
                    value={[lapSeconds]}
                    onValueChange={(val) => {
                      const next = Array.isArray(val) ? val[0] : val;
                      if (typeof next === "number") setLapSeconds(next);
                    }}
                    aria-label={isZh ? "单趟用时" : "Time per Length"}
                  />
                </div>

                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-muted-foreground">
                      {isZh ? "单趟划水次数" : "Strokes per Length"}
                    </span>
                    <span className="font-mono text-sm font-bold text-foreground tabular-nums">
                      {strokes}
                    </span>
                  </div>
                  <Slider
                    min={poolLength >= 45 ? 16 : 8}
                    max={poolLength >= 45 ? 65 : 36}
                    value={[strokes]}
                    onValueChange={(val) => {
                      const next = Array.isArray(val) ? val[0] : val;
                      if (typeof next === "number") setStrokes(next);
                    }}
                    aria-label={isZh ? "单趟划水次数" : "Strokes per Length"}
                  />
                </div>
              </CardContent>
            </Card>

            <Card className="flex flex-col justify-between border-border bg-card lg:col-span-6">
              <CardHeader className="flex flex-row items-start justify-between gap-3">
                <div className="flex flex-col gap-1">
                  <CardDescription className="text-xs font-semibold">
                    {isZh ? "SWOLF 综合效率" : "SWOLF Efficiency"}
                  </CardDescription>
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-6xl font-extrabold tracking-[-0.03em] text-foreground tabular-nums">
                      {swolfAnalysis.swolf}
                    </span>
                    <span className="font-mono text-xs text-muted-foreground">
                      {isZh ? "参考区间" : "Target"}: {swolfAnalysis.targetRange[0]}–{swolfAnalysis.targetRange[1]} ↓
                    </span>
                  </div>
                </div>
                <Badge className="border border-emerald-500/35 bg-emerald-500/12 text-emerald-700 dark:border-emerald-400/35 dark:bg-emerald-400/15 dark:text-emerald-300">
                  {gradeInfo.label}
                </Badge>
              </CardHeader>

              <CardContent className="flex flex-col gap-5">
                {/* Visual Efficiency Spectrum Bar */}
                <div className="flex flex-col gap-2">
                  <div className="relative h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-amber-500 via-sky-500 to-emerald-500 transition-all duration-300"
                      style={{ width: `${swolfAnalysis.efficiencyPercent}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-[10px] font-medium text-muted-foreground">
                    <span>{isZh ? "打磨水感" : "Building"}</span>
                    <span>{isZh ? "稳定进阶" : "Solid"}</span>
                    <span>{isZh ? "水感顺畅" : "Smooth"}</span>
                    <span>{isZh ? "竞技高效" : "Elite"}</span>
                  </div>
                </div>

                <Separator />

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1">
                    <span className="text-xs text-muted-foreground">
                      {isZh ? "等效 100 纯游配速" : "Equivalent /100 Pace"}
                    </span>
                    <span className="font-mono text-xl font-bold text-sky-600 tabular-nums dark:text-sky-400">
                      {formatPace(swolfAnalysis.pacePer100Seconds)}
                      <span className="text-xs font-medium text-muted-foreground">{paceUnit}</span>
                    </span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-xs text-muted-foreground">
                      {isZh ? "平均单划滑行 (DPS)" : "Distance / Stroke (DPS)"}
                    </span>
                    <span className="font-mono text-xl font-bold text-foreground tabular-nums">
                      {swolfAnalysis.dpsMeters.toFixed(2)}{" "}
                      <span className="text-xs font-medium text-muted-foreground">m</span>
                    </span>
                  </div>
                </div>

                <Alert className="border-border bg-muted/50">
                  <AlertDescription className="text-xs leading-relaxed text-foreground/85">
                    {gradeInfo.tip}
                  </AlertDescription>
                </Alert>

                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="w-fit rounded-full"
                  onClick={copySummary}
                >
                  {copied ? <Check data-icon="inline-start" /> : <Copy data-icon="inline-start" />}
                  {copied
                    ? isZh
                      ? "已复制诊断文案"
                      : "Benchmark copied"
                    : isZh
                    ? "复制结果发泳友群"
                    : "Copy benchmark"}
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Tab 2: CSS 400m / 200m Threshold Calculator */}
        <TabsContent value="css" className="mt-5">
          <div className="grid gap-6 lg:grid-cols-12">
            <Card className="border-border bg-card lg:col-span-5">
              <CardHeader>
                <CardTitle className="text-base">
                  {isZh ? "400m & 200m 计时成绩" : "400m & 200m Time Trials"}
                </CardTitle>
                <CardDescription className="text-xs">
                  {isZh
                    ? "临界泳速 CSS = (400 - 200) ÷ (T400 - T200)，是长距离耐力与铁三训练最常用的配速锚点。"
                    : "Critical Swim Speed (CSS) estimates your sustainable aerobic threshold pace from two short pool tests."}
                </CardDescription>
              </CardHeader>

              <CardContent className="flex flex-col gap-7">
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-muted-foreground">400m {isZh ? "全力计时" : "Time"}</span>
                    <span className="font-mono text-sm font-bold text-foreground tabular-nums">
                      {formatMinutesSeconds(t400)}
                    </span>
                  </div>
                  <Slider
                    min={260}
                    max={720}
                    step={5}
                    value={[t400]}
                    onValueChange={(val) => {
                      const next = Array.isArray(val) ? val[0] : val;
                      if (typeof next === "number") setT400(next);
                    }}
                    aria-label="400m time"
                  />
                </div>

                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-muted-foreground">200m {isZh ? "全力计时" : "Time"}</span>
                    <span className="font-mono text-sm font-bold text-foreground tabular-nums">
                      {formatMinutesSeconds(t200)}
                    </span>
                  </div>
                  <Slider
                    min={115}
                    max={380}
                    step={5}
                    value={[t200]}
                    onValueChange={(val) => {
                      const next = Array.isArray(val) ? val[0] : val;
                      if (typeof next === "number") setT200(next);
                    }}
                    aria-label="200m time"
                  />
                </div>
              </CardContent>
            </Card>

            <Card className="border-border bg-card lg:col-span-7">
              <CardHeader className="flex flex-row items-center justify-between gap-2">
                <div className="flex flex-col gap-1">
                  <CardDescription className="text-xs font-semibold">
                    {isZh ? "你的 CSS 阈值配速" : "Your CSS Threshold Pace"}
                  </CardDescription>
                  <div className="font-mono text-4xl font-extrabold text-sky-600 tabular-nums dark:text-sky-400">
                    {cssAnalysis.valid ? `${formatPace(cssAnalysis.cssPacePer100Seconds)}/100m` : "—"}
                  </div>
                </div>
                {cssAnalysis.valid && (
                  <Badge variant="secondary" className="font-mono text-xs tabular-nums">
                    {cssAnalysis.cssSpeedMetersPerSec} m/s
                  </Badge>
                )}
              </CardHeader>

              <CardContent>
                {cssAnalysis.valid ? (
                  <div className="grid gap-3 sm:grid-cols-2">
                    {cssAnalysis.zones.map((z) => {
                      const meta = CSS_ZONE_LABELS[lang][z.id];
                      const isThreshold = z.id === "threshold";
                      return (
                        <div
                          key={z.id}
                          className={`flex flex-col gap-1 rounded-xl border p-3.5 ${
                            isThreshold
                              ? "border-sky-500/40 bg-sky-500/10"
                              : "border-border bg-muted/40"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-semibold text-foreground">{meta.name}</span>
                            <span className="font-mono text-sm font-bold text-sky-600 tabular-nums dark:text-sky-300">
                              {formatPace(z.pacePer100Seconds)}
                            </span>
                          </div>
                          <span className="text-[11px] text-muted-foreground">{meta.desc}</span>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <Alert variant="destructive">
                    <AlertDescription className="text-xs">
                      {isZh
                        ? "请确保 400m 用时显著大于 200m 用时（差值至少大于 1 分钟）。"
                        : "Ensure your 400m time is more than 1 minute slower than your 200m time."}
                    </AlertDescription>
                  </Alert>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </section>
  );
}
