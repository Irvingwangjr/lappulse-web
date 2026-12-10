"use client";

import { useEffect, useState } from "react";
import { useReducedMotion, useSpring } from "motion/react";

interface AnimatedNumberProps {
  value: number;
  format?: (n: number) => string;
  className?: string;
}

/**
 * Critically-damped mechanical odometer counter powered by motion/react spring.
 * Instantly snaps when user prefers reduced motion.
 */
export function AnimatedNumber({
  value,
  format = (n) => Math.round(n).toLocaleString(),
  className,
}: AnimatedNumberProps) {
  const prefersReduced = useReducedMotion();
  const spring = useSpring(value, { stiffness: 240, damping: 28, mass: 0.8 });
  const [display, setDisplay] = useState<string>(() => format(value));

  useEffect(() => {
    if (prefersReduced) {
      setDisplay(format(value));
      return;
    }
    spring.set(value);
  }, [value, prefersReduced, spring, format]);

  useEffect(() => {
    if (prefersReduced) return;
    const unsubscribe = spring.on("change", (latest) => {
      setDisplay(format(latest));
    });
    return () => unsubscribe();
  }, [spring, prefersReduced, format]);

  return <span className={className}>{display}</span>;
}
