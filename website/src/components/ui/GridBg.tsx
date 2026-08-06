/** Blueprint dot-grid backdrop layer. Decorative — aria-hidden, no pointer events. */
export function GridBg({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`dot-grid pointer-events-none absolute inset-0 opacity-80 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,black,transparent)] ${className}`}
    />
  );
}
