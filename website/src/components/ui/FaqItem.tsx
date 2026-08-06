/**
 * Native details/summary FAQ item — keyboard + screen-reader correct with
 * zero JS. Content must be visible on-page (FAQPage JSON-LD mirrors it).
 */
export function FaqItem({ q, a }: { q: string; a: string }) {
  return (
    <details className="group hairline-b bg-transparent open:bg-surface/50">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-left font-medium text-ink marker:hidden transition-colors duration-200 ease-[var(--ease-out-industrial)] hover:text-accent [&::-webkit-details-marker]:hidden focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2">
        {q}
        <span
          aria-hidden
          className="mono-label text-ink-subtle transition-all duration-200 ease-[var(--ease-out-industrial)] group-open:rotate-45 group-open:text-accent"
        >
          +
        </span>
      </summary>
      <p className="pb-5 pr-8 leading-relaxed text-ink-muted group-open:text-ink-muted/95">{a}</p>
    </details>
  );
}
