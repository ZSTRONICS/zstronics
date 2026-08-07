import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-start justify-center px-6 mx-auto max-w-[1320px] w-full">
      <p className="label text-alert">ERR 404 · ROUTE NOT FOUND</p>
      <h1 className="mt-4 text-4xl font-semibold tracking-[-0.02em]">
        This page doesn’t exist — your busywork still does.
      </h1>
      <p className="mt-4 max-w-xl text-ink-soft">
        The link is broken or the page moved. Either way, the fastest route back to
        useful: see what we automate, or get your free automation audit.
      </p>
      <div className="mt-8 flex gap-3">
        <Link
          href="/audit"
          className="inline-flex items-center bg-brand px-5 py-2.5 font-medium text-[#0B0C0E] transition-colors duration-200 hover:bg-brand-deep focus-visible:outline-2 focus-visible:outline-brand focus-visible:outline-offset-2"
        >
          Free automation audit
        </Link>
        <Link
          href="/"
          className="inline-flex items-center border border-ink px-5 py-2.5 text-ink transition-colors duration-200 hover:border-brand hover:text-brand focus-visible:outline-2 focus-visible:outline-brand focus-visible:outline-offset-2"
        >
          Home
        </Link>
      </div>
    </div>
  );
}
