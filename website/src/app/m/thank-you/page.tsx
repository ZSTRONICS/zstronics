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

/**
 * Mobile twin of `/thank-you`. Both forms redirect here on success, and
 * `proxy.ts` rewrites phone traffic from `/thank-you` → `/m/thank-you`, so
 * this route is load-bearing for every mobile conversion — do not remove it.
 */
export default async function MobileThankYou({
  searchParams,
}: {
  searchParams: Promise<{ track?: string }>;
}) {
  const params = await searchParams;
  const nurture = params.track === "nurture";

  return (
    <div className="px-4 py-10">
      <p className="label text-brand">✓ delivered · logged · team notified</p>
      <SectionHeading
        as="h1"
        className="mt-3"
        title={
          nurture
            ? "Got it — here’s the honest next step."
            : "Got it. A person replies within one business day."
        }
        lede={
          nurture
            ? "At an under-$1k budget the math on a custom build rarely works yet — so we won’t push a call. Start with the teardown below: it shows exactly how these builds are scoped, so you know when the time is right."
            : "Your request just ran through the same n8n pipeline we build for clients — logged, routed, and on an engineer’s screen. Want to skip the queue? Grab your audit slot now."
        }
      />

      {!nurture && (
        <div className="mt-8">
          <CalEmbed />
        </div>
      )}

      <div className="margin-note mt-10">
        <p className="label text-muted">While you wait — one worth reading</p>
        <Link
          href="/blog/invoice-intake-teardown"
          className="mt-4 block min-h-11 text-base font-bold text-ink underline-offset-4 transition-colors duration-150 hover:text-brand hover:underline active:text-brand-deep focus-visible:outline-2 focus-visible:outline-brand focus-visible:outline-offset-2"
        >
          How we’d automate invoice intake for a 10-person contractor →
        </Link>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">
          A concrete teardown — the 11-step manual flow, the n8n architecture that
          replaces it, and the honest math on what it costs and saves.
        </p>
      </div>

      <Button variant="ghost" href="/" className="mt-8 min-h-11 w-full">
        Back to the site
      </Button>
    </div>
  );
}
