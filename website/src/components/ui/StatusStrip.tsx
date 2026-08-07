import type { ReactNode } from "react";

interface StatusStripProps {
  items: ReactNode[];
  className?: string;
}

/** Mono telemetry row: "14 SERVICES · SELF-HOSTED N8N · US LLC". */
export function StatusStrip({ items, className = "" }: StatusStripProps) {
  return (
    <div
      className={`hairline-t hairline-b flex flex-wrap items-center gap-x-6 gap-y-2 py-3 ${className}`}
    >
      {items.map((item, i) => (
        <span key={i} className="label tnum flex items-center gap-2 text-ink-soft">
          {i > 0 && (
            <span aria-hidden className="text-muted">
              ·
            </span>
          )}
          {item}
        </span>
      ))}
    </div>
  );
}
