"use client";

import { useState } from "react";
import { Activity, CheckCircle2, Flame, Plus, RotateCcw, Sparkles } from "lucide-react";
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

  const poolMeters = 50;
  const totalLaps = 39 + addedLaps;
  const totalDistance = totalLaps * poolMeters; // starts at 1,950m -> 2,000m on +1 tap!
  const activeSeconds = 2496; // 41m 36s active swim time
  const activePacePer100 = Math.round((activeSeconds / totalDistance) * 100);
  const swolf = Math.max(76, 86 - addedLaps * 2);
  const dps = (totalDistance / (39 * 36 + addedLaps * 34)).toFixed(2);

  const bars = [
    ...BASE_LAPS.map((b) => ({ ...b, isNew: false })),
    ...Array.from({ length: addedLaps }, (_, i) => ({
      id: 40 + i,
      sec: 62,
      isNew: true,
    })),
  ];

  const isZh = lang === "zh";

  return (
    <Card className="border-white/10 bg-card shadow-[0_28px_90px_rgba(0,0,0,0.72)]">
      <CardHeader className="flex flex-row items-center justify-between gap-2 pb-4">
        <div className="flex items-center gap-2 text-xs font-medium text-foreground/85">
          <span className="size-2 rounded-full bg-sky-400" />
          <span>{isZh ? "自由泳 · 50m 池 · Apple Watch" : "Freestyle · 50m · Apple Watch"}</span>
        </div>
        {addedLaps > 0 ? (
          <Badge className="border border-emerald-400/35 bg-emerald-400/15 font-mono text-[11px] text-emerald-300">
            <CheckCircle2 className="mr-1 size-3" />
            {isZh ? `+${addedLaps} 趟已无损补齐` : `+${addedLaps} Lap Fixed`}
          </Badge>
        ) : (
          <Badge variant="outline" className="border-amber-400/35 bg-amber-400/10 font-mono text-[11px] text-amber-300">
            {isZh ? "转身漏记 1 趟" : "1 Missed Turn"}
          </Badge>
        )}
      </CardHeader>

      <CardContent className="flex flex-col gap-5">
        <div className="flex items-baseline justify-between gap-3">
          <div className="flex items-baseline gap-1.5 font-mono text-5xl font-bold tracking-[-0.03em] text-foreground tabular-nums">
            <span>{totalDistance.toLocaleString()}</span>
            <span className="text-xl font-semibold text-muted-foreground">m</span>
          </div>
          <div className="text-right font-mono text-xs text-muted-foreground tabular-nums">
            <div>{totalLaps} {isZh ? "趟" : "laps"}</div>
            <div className="text-[11px] opacity-75">19:20–20:14</div>
          </div>
        </div>

        <Separator />

        <div className="grid grid-cols-3 gap-3">
          <div className="flex flex-col gap-1">
            <span className="text-[11px] text-muted-foreground">
              {isZh ? "纯游配速" : "Active Pace"}
            </span>
            <span className="font-mono text-base font-bold text-sky-400 tabular-nums">
              {formatPace(activePacePer100)}/100m
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-[11px] text-muted-foreground">
              {isZh ? "纯游时长" : "Swim Time"}
            </span>
            <span className="font-mono text-base font-bold text-foreground tabular-nums">
              41m 36s
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-[11px] text-muted-foreground">
              {isZh ? "池边休息" : "Wall Rest"}
            </span>
            <span className="font-mono text-base font-bold text-foreground/65 tabular-nums">
              12m 24s
            </span>
          </div>
        </div>

        {/* Mini per-lap telemetry bar strip that animates when user taps +1 Lap */}
        <div className="flex flex-col gap-2 rounded-xl border border-white/[0.07] bg-black/30 p-3.5">
          <div className="flex items-center justify-between text-[11px] text-muted-foreground">
            <span className="flex items-center gap-1.5 font-medium text-foreground/80">
              <Activity className="size-3.5 text-sky-400" />
              {isZh ? "末段每趟遥测" : "Final Laps Telemetry"}
            </span>
            <span className="font-mono tabular-nums">
              SWOLF <strong className="text-emerald-300">{swolf} ↓</strong> · DPS {dps}m
            </span>
          </div>

          <div className="flex h-14 items-end gap-1.5 pt-1">
            {bars.map((bar) => {
              const barPx = Math.max(12, Math.min(36, Math.round(((74 - bar.sec) / 14) * 34)));
              return (
                <div key={bar.id} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
                  <div
                    className={`w-full rounded-sm transition-all duration-300 ${
                      bar.isNew ? "bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.45)]" : "bg-sky-400/70"
                    }`}
                    style={{ height: `${barPx}px` }}
                  />
                  <span className="font-mono text-[9px] text-muted-foreground tabular-nums">
                    #{bar.id}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="secondary" className="font-mono text-[11px] text-emerald-300 tabular-nums">
            SWOLF {swolf} ↓
          </Badge>
          <Badge variant="secondary" className="font-mono text-[11px] text-amber-300 tabular-nums">
            <Flame className="mr-1 size-3" />
            612 kcal
          </Badge>
          <Badge variant="secondary" className="font-mono text-[11px] text-foreground/80 tabular-nums">
            DPS {dps} m
          </Badge>
        </div>
      </CardContent>

      <CardFooter className="flex flex-col gap-3 border-t border-white/[0.08] pt-4">
        <div className="flex w-full items-center gap-2">
          <Button
            type="button"
            size="lg"
            className="flex-1 rounded-full font-semibold"
            disabled={addedLaps >= 3}
            onClick={() => setAddedLaps((n) => Math.min(3, n + 1))}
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
              className="rounded-full"
              onClick={() => setAddedLaps(0)}
              aria-label={isZh ? "还原原始数据" : "Reset original"}
            >
              <RotateCcw data-icon="inline-start" />
              {isZh ? "还原" : "Reset"}
            </Button>
          )}
        </div>
        <div className="flex w-full items-center gap-1.5 text-[11px] text-muted-foreground">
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
  );
}
