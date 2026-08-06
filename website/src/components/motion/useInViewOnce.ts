"use client";

import { useEffect, useRef, useState, type RefObject } from "react";

/**
 * IntersectionObserver that fires ONCE (demo/counter trigger).
 * Returns [ref, inView]. Threshold 0.35 per animation law.
 * No-IO environments (old browsers, tests) resolve to visible immediately.
 */
export function useInViewOnce<T extends Element = HTMLDivElement>(
  threshold = 0.35,
): [RefObject<T | null>, boolean] {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);
  const ioUnsupported =
    typeof window !== "undefined" && typeof IntersectionObserver === "undefined";

  useEffect(() => {
    if (inView) return;
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [inView, threshold]);

  return [ref, inView || ioUnsupported];
}

/**
 * Live visibility (play/pause loops): true only while ≥`threshold` visible
 * AND the tab is foreground. Use for perpetual loops (canvas, marching ants).
 */
export function useIsActive<T extends Element = HTMLDivElement>(
  threshold = 0.2,
): [RefObject<T | null>, boolean] {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);
  const [foreground, setForeground] = useState(true);
  const ioUnsupported =
    typeof window !== "undefined" && typeof IntersectionObserver === "undefined";

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => setVisible(entries.some((e) => e.isIntersecting)),
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  useEffect(() => {
    const onVis = () => setForeground(!document.hidden);
    document.addEventListener("visibilitychange", onVis);
    onVis();
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  return [ref, (ioUnsupported || visible) && foreground];
}
