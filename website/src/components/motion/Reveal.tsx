"use client";

import { m, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { DUR, EASE } from "./tokens";

interface RevealProps {
  children: ReactNode;
  /** seconds — use multiples of STAGGER for list items */
  delay?: number;
  className?: string;
  /** render as a different element (section reveals) */
  as?: "div" | "section" | "li" | "span";
}

/**
 * Standard section/element entrance: 16px rise + fade, fires once at 35%
 * visibility. Reduced motion: opacity-only (no travel), near-instant.
 */
export function Reveal({ children, delay = 0, className, as = "div" }: RevealProps) {
  const reduced = useReducedMotion();
  const Tag = m[as];
  return (
    <Tag
      className={className}
      initial={reduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: DUR.slow, ease: EASE.out, delay }}
    >
      {children}
    </Tag>
  );
}
