"use client";

import { useEffect, useRef, useState } from "react";
import { site, waLink } from "@/config/site";
import { Button } from "@/components/ui/Button";

/**
 * Cal.com inline embed — the always-works /book fallback for popup quirks.
 * Renders a graceful fallback panel until site.calUsername is configured.
 */
export function CalEmbed() {
  const ref = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!site.calUsername || !ref.current) return;
    const el = ref.current;
    let cancelled = false;

    // Official inline-embed snippet, loaded on demand (CSP allowlists app.cal.com).
    const script = document.createElement("script");
    script.src = "https://app.cal.com/embed/embed.js";
    script.async = true;
    script.onload = () => {
      if (cancelled) return;
      const w = window as unknown as {
        Cal?: (method: string, ...args: unknown[]) => void;
      };
      try {
        w.Cal?.("init", { origin: "https://cal.com" });
        w.Cal?.("inline", {
          elementOrSelector: el,
          calLink: `${site.calUsername}/15min`,
          config: { theme: "dark" },
        });
      } catch {
        setFailed(true);
      }
    };
    script.onerror = () => !cancelled && setFailed(true);
    document.head.appendChild(script);
    return () => {
      cancelled = true;
      script.remove();
    };
  }, []);

  if (!site.calUsername || failed) {
    return (
      <div className="flex min-h-[420px] flex-col items-start justify-center border border-line p-8 rounded-[var(--radius-panel)]">
        <p className="mono-label text-warn">
          {failed ? "calendar failed to load" : "calendar not yet connected"}
        </p>
        <p className="mt-4 max-w-md leading-relaxed text-ink-muted">
          {failed
            ? "The booking calendar didn’t load — likely a network block. The two routes below always work."
            : "Online booking goes live with our calendar account. Until then, two routes that always work:"}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button
            href={waLink("Hi ZSTronics — I’d like to book a 15-minute fit call.")}
            target="_blank"
            rel="noopener noreferrer"
          >
            Book via WhatsApp
          </Button>
          <Button variant="ghost" href={`mailto:${site.email}?subject=Fit call request`}>
            Email us a time
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={ref}
      className="min-h-[560px] overflow-hidden rounded-[var(--radius-panel)] border border-line"
      aria-label="Booking calendar"
    />
  );
}
