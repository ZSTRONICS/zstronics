import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo/meta";
import { AuditForm } from "@/components/forms/AuditForm";
import { Button } from "@/components/ui/Button";
import { site } from "@/config/site";

export function generateMetadata({ params }: { params: { campaign: string } }): Metadata {
  return buildMetadata({
    title: `Automation audit — ${params.campaign}`,
    description:
      "Campaign landing page: no nav, direct audit conversion path, and fixed-quote scope in one step.",
    path: `/lp/${params.campaign}`,
    noindex: true,
  });
}

export default function CampaignPage({ params }: { params: { campaign: string } }) {
  return (
    <main className="mx-auto max-w-3xl px-6 py-14">
      <p className="mono-label text-accent">Campaign · {params.campaign}</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-[-0.02em] text-ink">
        Get your first automation scoped in 60 seconds
      </h1>
      <p className="mt-3 text-base leading-relaxed text-ink-muted">
        No deck, no gatekeeping. Fill this form and get a fixed-quote direction with
        ROI math and implementation order.
      </p>

      <div className="mt-8 rounded-[var(--radius-panel)] border border-line-strong bg-panel p-5">
        <AuditForm source="lp" />
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <Button href="/services" variant="ghost">
          See all services
        </Button>
        <Button href={`mailto:${site.email}`} variant="ghost">
          Email instead
        </Button>
      </div>
    </main>
  );
}
