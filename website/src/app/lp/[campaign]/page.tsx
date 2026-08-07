import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo/meta";
import { AuditForm } from "@/components/forms/AuditForm";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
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
      <SectionHeading
        as="h1"
        eyebrow={`Campaign · ${params.campaign}`}
        title="Get your first automation scoped in 60 seconds"
        lede="No deck, no gatekeeping. Fill this form and get a fixed-quote direction with ROI math and implementation order."
      />

      <div className="mt-10 border-t border-line pt-8">
        <div className="border border-ink bg-ground-alt p-5 sm:p-6">
          <AuditForm source="lp" />
        </div>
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
