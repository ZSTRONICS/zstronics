import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-start justify-center px-6 mx-auto max-w-[1320px] w-full">
      <p className="mono-label text-err">ERR 404 · ROUTE NOT FOUND</p>
      <h1 className="mt-4 text-4xl font-semibold tracking-[-0.02em]">
        This page doesn’t exist — your busywork still does.
      </h1>
      <p className="mt-4 max-w-xl text-ink-muted">
        The link is broken or the page moved. Either way, the fastest route back to
        useful: see what we automate, or get your free automation audit.
      </p>
      <div className="mt-8 flex gap-3">
        <Link
          href="/audit"
          className="inline-flex items-center bg-accent px-5 py-2.5 font-medium text-[#0B0C0E] rounded-[var(--radius-sharp)] transition-colors duration-200 hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2"
        >
          Free automation audit
        </Link>
        <Link
          href="/"
          className="inline-flex items-center border border-line-strong px-5 py-2.5 text-ink rounded-[var(--radius-sharp)] transition-colors duration-200 hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2"
        >
          Home
        </Link>
      </div>
    </div>
  );
}
