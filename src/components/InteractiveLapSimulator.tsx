"use client";

import { useCallback, useState } from "react";
import { Activity, CheckCircle2, Flame, Plus, RotateCcw, Sparkles } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { AnimatedNumber } from "@/components/AnimatedNumber";
import { SpotlightSurface } from "@/components/SpotlightCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { formatPace } from "@/lib/swolf";

interface Props {
  lang: "zh" | "en";
}

const BASE_LAPS = [
  { id: 35, sec: 63 },
  { id: 36, sec: 64 },
  { id: 37, sec: 65 },
  { id: 38, sec: 66 },
  { id: 39, sec: 68 },
];

export function InteractiveLapSimulator({ lang }: Props) {
  const [addedLaps, setAddedLaps] = useState<number>(0);
  const [pulseCount, setPulseCount] = useState<number>(0);

  const poolMeters = 50;
  const totalLaps = 39 + addedLaps;
  const totalDistance = totalLaps * poolMeters; // starts at 1,950m -> 2,000m on +1 tap
  const activeSeconds = 2496; // 41m 36s active swim time
  const activePacePer100 = Math.round((activeSeconds / totalDistance) * 100);
  const swolf = Math.max(76, 86 - addedLaps * 2);
  const dps = (totalDistance / (39 * 36 + addedLaps * 34)).toFixed(2);

  const formatDist = useCallback((n: number) => Math.round(n).toLocaleString(), []);
  const formatPaceStr = useCallback((n: number) => `${formatPace(n)}/100m`, []);
  const formatInt = useCallback((n: number) => String(Math.round(n)), []);

  const bars = [
    ...BASE_LAPS.map((b) => ({ ...b, isNew: false })),
    ...Array.from({ length: addedLaps }, (_, i) => ({
      id: 40 + i,
      sec: 62,
      isNew: true,
    })),
  ];

  const handleAddLap = () => {
    setAddedLaps((n) => Math.min(3, n + 1));
    setPulseCount((c) => c + 1);
  };

  const isZh = lang === "zh";

  return (
    <SpotlightSurface
      spotlightColor={addedLaps > 0 ? "rgba(52, 211, 153, 0.16)" : "rgba(56, 189, 248, 0.16)"}
      className="shadow-[0_28px_75px_rgba(12,45,86,0.22)] dark:shadow-[0_28px_90px_rgba(0,0,0,0.72)]"
    >
      {/* Authentic LapPulse iOS OLED Instrument Card floating cleanly against bright or dark canvas */}
      <Card className="relative overflow-hidden border-slate-800/90 bg-[#0A1322] text-slate-50">
        {/* One-shot horizontal confirmation light beam on +1 Lap */}
        {pulseCount > 0 && (
          <div
            key={pulseCount}
            aria-hidden="true"
            className="lap-confirm-beam pointer-events-none absolute inset-x-0 top-0 z-20 h-[2px] bg-gradient-to-r from-transparent via-emerald-400 to-transparent"
          />
        )}

        <CardHeader className="flex flex-row items-center justify-between gap-2 pb-4">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-200">
            <span className="size-2 rounded-full bg-sky-400" />
            <span>{isZh ? "自由泳 · 50m 池 · Apple Watch" : "Freestyle · 50m · Apple Watch"}</span>
          </div>
          <AnimatePresence mode="wait" initial={false}>
            {addedLaps > 0 ? (
              <motion.div
                key={`fixed-${addedLaps}`}
                initial={{ opacity: 0, scale: 0.92, y: -2 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              >
                <Badge className="border border-emerald-400/40 bg-emerald-400/15 font-mono text-[11px] text-emerald-300">
                  <CheckCircle2 className="mr-1 size-3" />
                  {isZh ? `+${addedLaps} 趟已无损补齐` : `+${addedLaps} Lap Fixed`}
                </Badge>
              </motion.div>
            ) : (
              <motion.div
                key="missed"
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.2 }}
              >
                <Badge variant="outline" className="border-amber-400/40 bg-amber-400/15 font-mono text-[11px] text-amber-300">
                  {isZh ? "转身漏记 1 趟" : "1 Missed Turn"}
                </Badge>
              </motion.div>
            )}
          </AnimatePresence>
        </CardHeader>

        <CardContent className="flex flex-col gap-5">
          <div className="flex items-baseline justify-between gap-3">
            <div className="flex items-baseline gap-1.5 font-mono text-5xl font-bold tracking-[-0.03em] text-white tabular-nums">
              <AnimatedNumber value={totalDistance} format={formatDist} />
              <span className="text-xl font-semibold text-slate-400">m</span>
            </div>
            <div className="text-right font-mono text-xs text-slate-400 tabular-nums">
              <div>
                <AnimatedNumber value={totalLaps} format={formatInt} /> {isZh ? "趟" : "laps"}
              </div>
              <div className="text-[11px] opacity-80">19:20–20:14</div>
            </div>
          </div>

          <Separator className="bg-white/10" />

          <div className="grid grid-cols-3 gap-3">
            <div className="flex flex-col gap-1">
              <span className="text-[11px] text-slate-400">
                {isZh ? "纯游配速" : "Active Pace"}
              </span>
              <span className="font-mono text-base font-bold text-sky-400 tabular-nums">
                <AnimatedNumber value={activePacePer100} format={formatPaceStr} />
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[11px] text-slate-400">
                {isZh ? "纯游时长" : "Swim Time"}
              </span>
              <span className="font-mono text-base font-bold text-white tabular-nums">
                41m 36s
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[11px] text-slate-400">
                {isZh ? "池边休息" : "Wall Rest"}
              </span>
              <span className="font-mono text-base font-bold text-slate-300 tabular-nums">
                12m 24s
              </span>
            </div>
          </div>

          {/* Animated per-lap telemetry bar strip */}
          <div className="flex flex-col gap-2 rounded-xl border border-white/10 bg-white/[0.04] p-3.5">
            <div className="flex items-center justify-between text-[11px] text-slate-400">
              <span className="flex items-center gap-1.5 font-medium text-slate-200">
                <Activity className="size-3.5 text-sky-400" />
                {isZh ? "末段每趟遥测" : "Final Laps Telemetry"}
              </span>
              <span className="font-mono tabular-nums">
                SWOLF{" "}
                <strong className="text-emerald-300">
                  <AnimatedNumber value={swolf} format={formatInt} /> ↓
                </strong>{" "}
                · DPS {dps}m
              </span>
            </div>

            <div className="flex h-14 items-end gap-1.5 pt-1">
              <AnimatePresence initial={false}>
                {bars.map((bar) => {
                  const barPx = Math.max(12, Math.min(36, Math.round(((74 - bar.sec) / 14) * 34)));
                  return (
                    <motion.div
                      key={bar.id}
                      layout
                      initial={bar.isNew ? { opacity: 0, scaleY: 0 } : false}
                      animate={{ opacity: 1, scaleY: 1 }}
                      exit={{ opacity: 0, scaleY: 0 }}
                      transition={{ type: "spring", stiffness: 360, damping: 24 }}
                      className="flex h-full flex-1 origin-bottom flex-col items-center justify-end gap-1"
                    >
                      <div
                        className={`w-full rounded-sm transition-colors duration-300 ${
                          bar.isNew
                            ? "bg-emerald-400 shadow-[0_0_14px_rgba(52,211,153,0.55)]"
                            : "bg-sky-400/80"
                        }`}
                        style={{ height: `${barPx}px` }}
                      />
                      <span className="font-mono text-[9px] text-slate-400 tabular-nums">
                        #{bar.id}
                      </span>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Badge className="border-white/10 bg-white/10 font-mono text-[11px] text-emerald-300 tabular-nums">
              SWOLF <AnimatedNumber value={swolf} format={formatInt} className="ml-1" /> ↓
            </Badge>
            <Badge className="border-white/10 bg-white/10 font-mono text-[11px] text-amber-300 tabular-nums">
              <Flame className="mr-1 size-3" />
              612 kcal
            </Badge>
            <Badge className="border-white/10 bg-white/10 font-mono text-[11px] text-slate-200 tabular-nums">
              DPS {dps} m
            </Badge>
          </div>
        </CardContent>

        <CardFooter className="flex flex-col gap-3 border-t border-white/10 bg-[#0D182A] pt-4">
          <div className="flex w-full items-center gap-2">
            <Button
              type="button"
              size="lg"
              className="flex-1 rounded-full bg-white font-semibold text-slate-950 hover:bg-sky-100"
              disabled={addedLaps >= 3}
              onClick={handleAddLap}
            >
              <Plus data-icon="inline-start" />
              {isZh
                ? addedLaps === 0
                  ? "试着点一下：补齐 +1 趟 (+50m)"
                  : "再补 +1 趟 (+50m)"
                : addedLaps === 0
                ? "Try it: Add +1 Missed Lap (+50m)"
                : "Add another +1 Lap (+50m)"}
            </Button>
            {addedLaps > 0 && (
              <Button
                type="button"
                variant="outline"
                size="lg"
                className="rounded-full border-white/20 bg-white/10 text-white hover:bg-white/20"
                onClick={() => setAddedLaps(0)}
                aria-label={isZh ? "还原原始数据" : "Reset original"}
              >
                <RotateCcw data-icon="inline-start" />
                {isZh ? "还原" : "Reset"}
              </Button>
            )}
          </div>
          <div className="flex w-full items-center gap-1.5 text-[11px] text-slate-400">
            <Sparkles className="size-3 shrink-0 text-sky-400" />
            <span>
              {addedLaps > 0
                ? isZh
                  ? "里程、纯游配速、PR 与 .FIT 导出即时重算，Apple 健康原始记录 0 改动。"
                  : "Distance, active pace, PRs & .FIT update instantly; Apple Health stays untouched."
                : isZh
                ? "交互演示：点击上方按钮体验 LapPulse 的 1 键无损补趟。"
                : "Live sandbox: tap above to feel LapPulse's non-destructive lap repair."}
            </span>
          </div>
        </CardFooter>
      </Card>
    </SpotlightSurface>
  );
}
