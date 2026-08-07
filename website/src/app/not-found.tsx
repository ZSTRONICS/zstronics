import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] w-full max-w-[1320px] flex-col items-start justify-center px-6 py-16">
      <p className="label text-alert">ERR 404 · ROUTE NOT FOUND</p>
      <h1 className="mt-5 max-w-2xl text-h1 font-extrabold tracking-h1 text-ink">
        This page doesn’t exist — your busywork still does.
      </h1>
      <p className="mt-5 max-w-xl leading-relaxed text-ink-soft">
        The link is broken or the page moved. Either way, the fastest route back to
        useful: see what we automate, or get your free automation audit.
      </p>
      <div className="mt-10 flex flex-wrap gap-3">
        <Button href="/audit">Free automation audit</Button>
        <Button href="/" variant="ghost">
          Home
        </Button>
      </div>
    </div>
  );
}
