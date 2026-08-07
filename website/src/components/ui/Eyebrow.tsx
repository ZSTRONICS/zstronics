import type { ReactNode } from "react";

/**
 * Section reference label: a short Signal Blue dash then a tracked uppercase
 * line. A spec-sheet marker, not decoration — and the one place besides the
 * primary button where Signal Blue is allowed to appear per screen.
 *
 * `tone="on-brand"` is for use inside `.brand-band`, where a blue dash would
 * disappear into the field.
 */
export function Eyebrow({
  children,
  className = "",
  tone = "default",
}: {
  children: ReactNode;
  className?: string;
  tone?: "default" | "on-brand";
}) {
  const onBrand = tone === "on-brand";
  return (
    <p
      className={`label flex items-center gap-2.5 ${
        onBrand ? "text-ground/85" : "text-muted"
      } ${className}`}
    >
      <span
        aria-hidden
        className={`inline-block h-px w-4 ${onBrand ? "bg-ground" : "bg-brand"}`}
      />
      {children}
    </p>
  );
}
