/**
 * Native details/summary FAQ item — keyboard + screen-reader correct with
 * zero JS. Content must be visible on-page (FAQPage JSON-LD mirrors it).
 * Open state is marked by an accent margin rule, not a fill.
 */
export function FaqItem({ q, a }: { q: string; a: string }) {
  return (
    <details className="group hairline-b border-l-2 border-l-transparent pl-0 transition-[border-color,padding] duration-200 ease-[var(--ease-out-industrial)] open:border-l-accent open:pl-4">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-left font-medium text-ink marker:hidden transition-colors duration-200 ease-[var(--ease-out-industrial)] hover:text-accent active:text-accent-hover [&::-webkit-details-marker]:hidden focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2">
        {q}
        <span
          aria-hidden
          className="mono-label shrink-0 text-ink-subtle transition-transform duration-200 ease-[var(--ease-out-industrial)] group-open:rotate-45 group-open:text-accent"
        >
          +
        </span>
      </summary>
      <p className="pb-5 pr-8 leading-relaxed text-ink-muted">{a}</p>
    </details>
  );
}
