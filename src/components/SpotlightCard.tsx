"use client";

import type { MouseEvent, ReactNode } from "react";
import { useRef } from "react";
import { cn } from "cn";

interface SpotlightSurfaceProps {
  children: ReactNode;
  className?: string;
  spotlightColor?: string;
  borderBeam?: boolean;
}

/**
 * Pointer-tracked cyan refraction spotlight wrapper (zero React re-renders)
 * and optional rotating BorderBeam accent (disabled under prefers-reduced-motion).
 */
export function SpotlightSurface({
  children,
  className,
  spotlightColor = "rgba(14, 165, 233, 0.13)",
  borderBeam = false,
}: SpotlightSurfaceProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      className={cn(
        "group/spotlight relative overflow-hidden rounded-2xl",
        borderBeam && "p-[1.5px]",
        className
      )}
    >
      {borderBeam && (
        <div
          aria-hidden="true"
          className="border-beam-ring pointer-events-none absolute inset-[-120%] opacity-85"
        />
      )}

      <div className={cn("relative h-full w-full overflow-hidden rounded-[15px]", borderBeam && "bg-card")}>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover/spotlight:opacity-100"
          style={{
            background: `radial-gradient(340px circle at var(--mx, 50%) var(--my, 0%), ${spotlightColor}, transparent 70%)`,
          }}
        />
        {children}
      </div>
    </div>
  );
}
