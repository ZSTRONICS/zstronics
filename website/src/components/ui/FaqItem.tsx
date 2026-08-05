/**
 * Native details/summary FAQ item — keyboard + screen-reader correct with
 * zero JS. Content must be visible on-page (FAQPage JSON-LD mirrors it).
 */
export function FaqItem({ q, a }: { q: string; a: string }) {
  return (
    <details className="group hairline-b">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-left font-medium text-ink marker:hidden [&::-webkit-details-marker]:hidden focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2">
        {q}
        <span
          aria-hidden
          className="mono-label text-ink-subtle transition-transform duration-200 ease-[var(--ease-out-industrial)] group-open:rotate-45"
        >
          +
        </span>
      </summary>
      <p className="pb-5 pr-8 leading-relaxed text-ink-muted">{a}</p>
    </details>
  );
}
