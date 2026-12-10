export type PoolLengthOption = 25 | 50 | 22.86; // 25m, 50m, 25yd (22.86m)

export type SwolfGradeKey = "elite" | "efficient" | "solid" | "building";

export interface SwolfAnalysis {
  poolLengthMeters: PoolLengthOption;
  lapSeconds: number;
  strokesPerLap: number;
  swolf: number;
  pacePer100Seconds: number;
  dpsMeters: number;
  grade: SwolfGradeKey;
  targetRange: [number, number];
  /** Normalized 0..100 efficiency score (higher = closer to elite efficiency for visual gauge) */
  efficiencyPercent: number;
}

export interface CssZone {
  id: "recovery" | "endurance" | "threshold" | "vo2";
  pacePer100Seconds: number;
}

export interface CssAnalysis {
  valid: boolean;
  cssPacePer100Seconds: number;
  cssSpeedMetersPerSec: number;
  zones: CssZone[];
}

/**
 * Pure SWOLF, active 100m/100yd pace, DPS & efficiency gauge calculation matching LapPulse iOS.
 * SWOLF = seconds per length + strokes per length (lower is more efficient).
 */
export function calculateSwolfAnalysis(
  poolLengthMeters: PoolLengthOption,
  lapSeconds: number,
  strokesPerLap: number
): SwolfAnalysis {
  const safeSeconds = Math.max(8, Math.min(180, lapSeconds));
  const safeStrokes = Math.max(4, Math.min(90, Math.round(strokesPerLap)));
  const swolf = Math.round(safeSeconds + safeStrokes);

  const unitDistance = poolLengthMeters === 22.86 ? 22.86 : poolLengthMeters;
  const lapsPer100 = poolLengthMeters === 22.86 ? 4 : 100 / unitDistance;
  const pacePer100Seconds = Math.round(safeSeconds * lapsPer100);
  const dpsMeters = Number((unitDistance / safeStrokes).toFixed(2));

  const isLongCourse = poolLengthMeters >= 45;
  const eliteMax = isLongCourse ? 68 : 35;
  const efficientMax = isLongCourse ? 82 : 42;
  const solidMax = isLongCourse ? 96 : 50;

  let grade: SwolfGradeKey = "building";
  if (swolf <= eliteMax) {
    grade = "elite";
  } else if (swolf <= efficientMax) {
    grade = "efficient";
  } else if (swolf <= solidMax) {
    grade = "solid";
  }

  const targetRange: [number, number] = isLongCourse ? [68, 82] : [35, 42];
  const minScale = isLongCourse ? 56 : 28;
  const maxScale = isLongCourse ? 118 : 62;
  const efficiencyPercent = Math.round(
    Math.max(4, Math.min(98, ((maxScale - swolf) / (maxScale - minScale)) * 100))
  );

  return {
    poolLengthMeters,
    lapSeconds: safeSeconds,
    strokesPerLap: safeStrokes,
    swolf,
    pacePer100Seconds,
    dpsMeters,
    grade,
    targetRange,
    efficiencyPercent,
  };
}

/**
 * Critical Swim Speed (CSS) from 400m and 200m time trials:
 * CSS (m/s) = (400 - 200) / (T400 - T200)
 * Pace / 100m = 100 / CSS = (T400 - T200) / 2
 */
export function calculateCssAnalysis(t400Seconds: number, t200Seconds: number): CssAnalysis {
  const diff = t400Seconds - t200Seconds;
  if (!Number.isFinite(diff) || diff <= 60 || t200Seconds < 80 || t400Seconds < 180) {
    return {
      valid: false,
      cssPacePer100Seconds: 0,
      cssSpeedMetersPerSec: 0,
      zones: [],
    };
  }

  const cssPacePer100Seconds = Math.round(diff / 2);
  const cssSpeedMetersPerSec = Number((200 / diff).toFixed(2));

  return {
    valid: true,
    cssPacePer100Seconds,
    cssSpeedMetersPerSec,
    zones: [
      { id: "recovery", pacePer100Seconds: cssPacePer100Seconds + 12 },
      { id: "endurance", pacePer100Seconds: cssPacePer100Seconds + 5 },
      { id: "threshold", pacePer100Seconds: cssPacePer100Seconds },
      { id: "vo2", pacePer100Seconds: Math.max(45, cssPacePer100Seconds - 5) },
    ],
  };
}

export function formatPace(totalSeconds: number): string {
  const safe = Math.max(0, Math.round(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${mins}'${secs.toString().padStart(2, "0")}"`;
}

export function formatMinutesSeconds(totalSeconds: number): string {
  const safe = Math.max(0, Math.round(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}
