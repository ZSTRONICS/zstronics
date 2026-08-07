/**
 * Native details/summary FAQ item — keyboard + screen-reader correct with
 * zero JS. Content must be visible on-page (FAQPage JSON-LD mirrors it).
 * Open state is marked by an brand margin rule, not a fill.
 */
export function FaqItem({ q, a }: { q: string; a: string }) {
  return (
    <details className="group hairline-b border-l-2 border-l-transparent pl-0 transition-[border-color,padding] duration-200 ease-[var(--ease-brand)] open:border-l-brand open:pl-4">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-left font-medium text-ink marker:hidden transition-colors duration-200 ease-[var(--ease-brand)] hover:text-brand active:text-brand-deep [&::-webkit-details-marker]:hidden focus-visible:outline-2 focus-visible:outline-brand focus-visible:outline-offset-2">
        {q}
        <span
          aria-hidden
          className="label shrink-0 text-muted transition-transform duration-200 ease-[var(--ease-brand)] group-open:rotate-45 group-open:text-brand"
        >
          +
        </span>
      </summary>
      <p className="pb-5 pr-8 leading-relaxed text-ink-soft">{a}</p>
    </details>
  );
}
