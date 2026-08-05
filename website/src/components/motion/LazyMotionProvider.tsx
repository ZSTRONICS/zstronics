"use client";

import { LazyMotion, domAnimation } from "motion/react";
import type { ReactNode } from "react";

/**
 * Site-wide Motion feature bundle (~4.6 kB path). Components use `m.*`
 * (never `motion.*`) so the full runtime is never pulled in.
 */
export function LazyMotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      {children}
    </LazyMotion>
  );
}
