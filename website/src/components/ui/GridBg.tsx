/** Graph-paper backdrop layer. Decorative — aria-hidden, no pointer events. */
export function GridBg({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`graph-grid pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_85%)] ${className}`}
    />
  );
}
