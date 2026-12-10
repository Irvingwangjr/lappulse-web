"use client";

import { useEffect, useRef } from "react";

interface PoolCausticsBackdropProps {
  isDark?: boolean;
}

/**
 * Radiant sunlit pool water caustics behind the Hero (strictly z-0, transparent alpha fade so
 * it NEVER obscures foreground text or buttons!).
 * - Pauses automatically when scrolled offscreen or tab is hidden
 * - Renders a serene single static frame under prefers-reduced-motion
 */
export function PoolCausticsBackdrop({ isDark = false }: PoolCausticsBackdropProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId = 0;
    let isVisible = true;
    let isPageVisible = !document.hidden;
    let startTime = performance.now();

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const scale = 0.5;
      canvas.width = Math.max(320, Math.floor(rect.width * scale));
      canvas.height = Math.max(180, Math.floor(rect.height * scale));
    };

    const drawFrame = (elapsedSec: number) => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      // Luminous top pool refraction halo
      const baseGlow = ctx.createRadialGradient(w * 0.52, 0, 0, w * 0.52, h * 0.15, w * 0.68);
      if (isDark) {
        baseGlow.addColorStop(0, "rgba(56, 189, 248, 0.24)");
        baseGlow.addColorStop(0.5, "rgba(14, 165, 233, 0.09)");
        baseGlow.addColorStop(1, "rgba(8, 16, 28, 0)");
      } else {
        baseGlow.addColorStop(0, "rgba(56, 189, 248, 0.34)");
        baseGlow.addColorStop(0.5, "rgba(14, 165, 233, 0.13)");
        baseGlow.addColorStop(1, "rgba(246, 250, 255, 0)");
      }
      ctx.fillStyle = baseGlow;
      ctx.fillRect(0, 0, w, h);

      // Layered drifting water-surface caustic light ribbons
      ctx.save();
      ctx.globalCompositeOperation = isDark ? "lighter" : "source-over";

      const waves = isDark
        ? [
            { amp: h * 0.11, freq: 0.0085, speed: 0.45, yBase: h * 0.22, color: "rgba(56, 189, 248, 0.14)", width: 22 },
            { amp: h * 0.09, freq: 0.0115, speed: -0.36, yBase: h * 0.36, color: "rgba(34, 211, 238, 0.11)", width: 16 },
            { amp: h * 0.12, freq: 0.0068, speed: 0.3, yBase: h * 0.48, color: "rgba(52, 211, 153, 0.08)", width: 24 },
          ]
        : [
            { amp: h * 0.11, freq: 0.0082, speed: 0.45, yBase: h * 0.22, color: "rgba(14, 165, 233, 0.20)", width: 24 },
            { amp: h * 0.09, freq: 0.0112, speed: -0.36, yBase: h * 0.36, color: "rgba(6, 182, 212, 0.16)", width: 18 },
            { amp: h * 0.12, freq: 0.0068, speed: 0.3, yBase: h * 0.50, color: "rgba(16, 185, 129, 0.12)", width: 24 },
            { amp: h * 0.07, freq: 0.014, speed: -0.52, yBase: h * 0.15, color: "rgba(255, 255, 255, 0.65)", width: 10 },
          ];

      for (let i = 0; i < waves.length; i++) {
        const wv = waves[i];
        ctx.beginPath();
        const step = 12;
        for (let x = 0; x <= w + step; x += step) {
          const y =
            wv.yBase +
            Math.sin(x * wv.freq + elapsedSec * wv.speed + i * 1.4) * wv.amp +
            Math.cos(x * wv.freq * 1.65 - elapsedSec * wv.speed * 0.7) * (wv.amp * 0.45);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = wv.color;
        ctx.lineWidth = wv.width;
        ctx.lineCap = "round";
        ctx.filter = "blur(14px)";
        ctx.stroke();
      }
      ctx.restore();

      // Alpha-mask bottom edge smoothly to transparent (NEVER paint opaque dark over content!)
      ctx.save();
      ctx.globalCompositeOperation = "destination-out";
      const mask = ctx.createLinearGradient(0, h * 0.55, 0, h);
      mask.addColorStop(0, "rgba(0,0,0,0)");
      mask.addColorStop(1, "rgba(0,0,0,1)");
      ctx.fillStyle = mask;
      ctx.fillRect(0, h * 0.55, w, h * 0.45);
      ctx.restore();
    };

    const tick = (now: number) => {
      if (!isVisible || !isPageVisible) return;
      drawFrame((now - startTime) / 1000);
      rafId = requestAnimationFrame(tick);
    };

    resize();
    drawFrame(1.6);

    if (prefersReduced) {
      const onResize = () => {
        resize();
        drawFrame(1.6);
      };
      window.addEventListener("resize", onResize);
      return () => window.removeEventListener("resize", onResize);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible && isPageVisible) {
          cancelAnimationFrame(rafId);
          rafId = requestAnimationFrame(tick);
        } else {
          cancelAnimationFrame(rafId);
        }
      },
      { threshold: 0.01 }
    );
    observer.observe(canvas);

    const onVisChange = () => {
      isPageVisible = !document.hidden;
      if (isVisible && isPageVisible) {
        startTime = performance.now() - 1600;
        cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(tick);
      } else {
        cancelAnimationFrame(rafId);
      }
    };

    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisChange);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisChange);
    };
  }, [isDark]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[560px] w-full"
    />
  );
}
