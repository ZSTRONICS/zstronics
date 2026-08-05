import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo/meta";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { CalEmbed } from "@/components/booking/CalEmbed";

export const metadata: Metadata = buildMetadata({
  title: "Got it — your plan is on the way",
  description: "Your request landed in our pipeline. Next step: pick your audit slot.",
  path: "/thank-you",
  noindex: true,
});

export default async function ThankYou({
  searchParams,
}: {
  searchParams: Promise<{ track?: string }>;
}) {
  const params = await searchParams;
  const nurture = params.track === "nurture";

  return (
    <div className="mx-auto max-w-[1320px] px-6 py-20 3xl:max-w-[1500px]">
      <p className="mono-label text-ok">✓ delivered · logged · team notified</p>
      <SectionHeading
        as="h1"
        className="mt-4"
        title={nurture ? "Got it — here’s the honest next step." : "Got it. A person replies within one business day."}
        lede={
          nurture
            ? "At an under-$1k budget the math on a custom build rarely works yet — so we won’t push a call. Start with the teardown below: it shows exactly how these builds are scoped, so you know when the time is right."
            : "Your request just ran through the same n8n pipeline we build for clients — logged, routed, and on an engineer’s screen. Want to skip the queue? Grab your audit slot now."
        }
      />

      {!nurture && (
        <div className="mt-10 max-w-3xl">
          <CalEmbed />
        </div>
      )}

      <div className="mt-12 border border-line p-6 rounded-[var(--radius-panel)] max-w-3xl">
        <p className="mono-label text-ink-subtle">While you wait — one worth reading</p>
        <Link
          href="/blog/invoice-intake-teardown"
          className="mt-3 block text-lg font-medium text-ink underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2 rounded-[var(--radius-sharp)]"
        >
          How we’d automate invoice intake for a 10-person contractor →
        </Link>
        <p className="mt-2 text-sm leading-relaxed text-ink-muted">
          A concrete teardown — the 11-step manual flow, the n8n architecture that
          replaces it, and the honest math on what it costs and saves.
        </p>
      </div>

      <div className="mt-10">
        <Button variant="ghost" href="/">
          Back to the site
        </Button>
      </div>
    </div>
  );
}
