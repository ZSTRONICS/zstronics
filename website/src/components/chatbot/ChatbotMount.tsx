"use client";

import { useEffect, useState, type ComponentType } from "react";

/**
 * Zero-first-paint chatbot loader: imports the widget bundle on first idle
 * (or 3s fallback), so it costs ~0 KB at LCP time.
 */
export function ChatbotMount() {
  const [Widget, setWidget] = useState<ComponentType | null>(null);

  useEffect(() => {
    let cancelled = false;
    const load = () =>
      import("./Widget").then((mod) => {
        if (!cancelled) setWidget(() => mod.default);
      });
    const idle = (window as Window & { requestIdleCallback?: (cb: () => void) => number })
      .requestIdleCallback;
    const handle = idle ? idle(load) : window.setTimeout(load, 3000);
    return () => {
      cancelled = true;
      if (!idle) window.clearTimeout(handle as number);
    };
  }, []);

  return Widget ? <Widget /> : null;
}
