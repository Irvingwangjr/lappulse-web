"use client";

import { useEffect, useRef } from "react";

/**
 * Subtle underwater pool caustics light field confined to the Hero band.
 * - Pauses automatically when scrolled offscreen or tab is hidden
 * - Renders a single static light frame under prefers-reduced-motion
 */
export function PoolCausticsBackdrop() {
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
      // Deliberately render at 0.5x internal resolution for ultra-soft optical caustics & 120fps low GPU cost
      const scale = 0.5;
      canvas.width = Math.max(320, Math.floor(rect.width * scale));
      canvas.height = Math.max(180, Math.floor(rect.height * scale));
    };

    const drawFrame = (elapsedSec: number) => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      // Soft ambient water depth glow
      const baseGlow = ctx.createRadialGradient(w * 0.5, 0, 0, w * 0.5, h * 0.1, w * 0.65);
      baseGlow.addColorStop(0, "rgba(56, 189, 248, 0.13)");
      baseGlow.addColorStop(0.55, "rgba(14, 165, 233, 0.045)");
      baseGlow.addColorStop(1, "rgba(5, 7, 11, 0)");
      ctx.fillStyle = baseGlow;
      ctx.fillRect(0, 0, w, h);

      // Layered drifting optical caustic light ribbons (subtle underwater refraction)
      ctx.save();
      ctx.globalCompositeOperation = "lighter";

      const waves = [
        { amp: h * 0.11, freq: 0.0085, speed: 0.42, yBase: h * 0.22, color: "rgba(56, 189, 248, 0.085)", width: 22 },
        { amp: h * 0.09, freq: 0.0115, speed: -0.34, yBase: h * 0.34, color: "rgba(34, 211, 238, 0.065)", width: 16 },
        { amp: h * 0.13, freq: 0.0068, speed: 0.28, yBase: h * 0.46, color: "rgba(52, 211, 153, 0.045)", width: 26 },
        { amp: h * 0.07, freq: 0.014, speed: -0.52, yBase: h * 0.16, color: "rgba(125, 211, 252, 0.055)", width: 12 },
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

      // Fade cleanly into pure OLED #05070B at bottom edge
      const fade = ctx.createLinearGradient(0, h * 0.55, 0, h);
      fade.addColorStop(0, "rgba(5, 7, 11, 0)");
      fade.addColorStop(1, "rgba(5, 7, 11, 1)");
      ctx.fillStyle = fade;
      ctx.fillRect(0, h * 0.55, w, h * 0.45);
    };

    const tick = (now: number) => {
      if (!isVisible || !isPageVisible) return;
      drawFrame((now - startTime) / 1000);
      rafId = requestAnimationFrame(tick);
    };

    resize();
    drawFrame(1.6);

    if (prefersReduced) {
      window.addEventListener("resize", () => {
        resize();
        drawFrame(1.6);
      });
      return;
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
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 h-[560px] w-full"
    />
  );
}
