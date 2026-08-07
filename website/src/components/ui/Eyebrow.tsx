import type { ReactNode } from "react";

/** Mono section reference: "—— SERVICES / 04". A spec-sheet label, not decoration. */
export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`label flex items-center gap-2.5 text-muted ${className}`}>
      <span aria-hidden className="inline-block h-px w-4 bg-brand" />
      {children}
    </p>
  );
}
