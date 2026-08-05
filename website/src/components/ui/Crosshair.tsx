/** Blueprint crosshair corner markers. Decorative — always aria-hidden. */
export function Crosshair({ className = "" }: { className?: string }) {
  const tick = "absolute size-2 border-line-strong";
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 ${className}`}>
      <span className={`${tick} left-0 top-0 border-l border-t`} />
      <span className={`${tick} right-0 top-0 border-r border-t`} />
      <span className={`${tick} bottom-0 left-0 border-b border-l`} />
      <span className={`${tick} bottom-0 right-0 border-b border-r`} />
    </div>
  );
}
