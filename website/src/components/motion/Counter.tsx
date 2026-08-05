"use client";

import { animate, m, useMotionValue, useTransform } from "motion/react";
import { useEffect } from "react";
import { useInViewOnce } from "./useInViewOnce";
import { useReducedMotionSafe } from "./useReducedMotionSafe";

interface CounterProps {
  to: number;
  /** e.g. { maximumFractionDigits: 0 } — always rendered tabular-nums */
  format?: Intl.NumberFormatOptions;
  prefix?: string;
  suffix?: string;
  className?: string;
  durationS?: number;
}

const nf = (opts?: Intl.NumberFormatOptions) => new Intl.NumberFormat("en-US", opts);

/**
 * Spring-settled stat counter. Fires ONCE in view; never loops from zero
 * (documented anti-pattern). Reduced motion: final value instantly.
 */
export function Counter({
  to,
  format,
  prefix = "",
  suffix = "",
  className,
  durationS = 1.2,
}: CounterProps) {
  const [ref, inView] = useInViewOnce<HTMLSpanElement>();
  const reduced = useReducedMotionSafe();
  const value = useMotionValue(0);
  const text = useTransform(value, (v) => `${prefix}${nf(format).format(v)}${suffix}`);

  useEffect(() => {
    if (!inView) return;
    if (reduced) {
      value.set(to);
      return;
    }
    const controls = animate(value, to, { duration: durationS, ease: [0.22, 1, 0.36, 1] });
    return () => controls.stop();
  }, [inView, reduced, to, durationS, value]);

  return (
    <span ref={ref} className={`tnum ${className ?? ""}`}>
      <m.span>{text}</m.span>
    </span>
  );
}
