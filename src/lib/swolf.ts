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
}

/**
 * Pure SWOLF, active 100m/100yd pace & DPS calculation matching LapPulse iOS.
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

  // Normalize 50m thresholds (roughly 2x - 4 of 25m benchmarks)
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

  return {
    poolLengthMeters,
    lapSeconds: safeSeconds,
    strokesPerLap: safeStrokes,
    swolf,
    pacePer100Seconds,
    dpsMeters,
    grade,
    targetRange,
  };
}

export function formatPace(totalSeconds: number): string {
  const safe = Math.max(0, Math.round(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${mins}'${secs.toString().padStart(2, "0")}"`;
}
