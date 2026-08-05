import type { ReactNode } from "react";

/** Mono section eyebrow: "▸ SERVICES / 04" — telemetry, not decoration. */
export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`mono-label text-ink-muted flex items-center gap-2 ${className}`}>
      <span aria-hidden className="text-accent">
        ▸
      </span>
      {children}
    </p>
  );
}
