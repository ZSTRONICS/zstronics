/** First focusable element on every page. */
export function SkipLink() {
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-accent focus:px-4 focus:py-2 focus:text-[#0B0C0E] focus:font-medium focus:rounded-[var(--radius-sharp)]"
    >
      Skip to main content
    </a>
  );
}
