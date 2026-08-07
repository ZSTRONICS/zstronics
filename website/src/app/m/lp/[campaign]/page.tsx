import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo/meta";
import { AuditForm } from "@/components/forms/AuditForm";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function generateMetadata({ params }: { params: { campaign: string } }): Metadata {
  return buildMetadata({
    title: `Automation audit — ${params.campaign}`,
    description: "Mobile campaign landing page for direct audit conversion.",
    path: `/lp/${params.campaign}`,
    noindex: true,
  });
}

export default function MobileCampaignPage({ params }: { params: { campaign: string } }) {
  return (
    <main className="px-4 py-10">
      <SectionHeading
        as="h1"
        eyebrow={`Campaign · ${params.campaign}`}
        title="Get your automation scoped"
        lede="Fastest route to a fixed-quote direction and build sequence."
      />
      <div className="mt-8 border-t border-line pt-6">
        <div className="border border-ink bg-ground-alt p-4">
          <AuditForm source="lp" />
        </div>
      </div>
    </main>
  );
}
