import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo/meta";
import { AuditForm } from "@/components/forms/AuditForm";
import { SectionHeading } from "@/components/ui/SectionHeading";

/* same latent defect as the desktop twin: `params` is a Promise here. */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ campaign: string }>;
}): Promise<Metadata> {
  const { campaign } = await params;
  return buildMetadata({
    title: `Automation audit — ${campaign}`,
    description: "Mobile campaign landing page for direct audit conversion.",
    path: `/lp/${campaign}`,
    noindex: true,
  });
}

export default async function MobileCampaignPage({
  params,
}: {
  params: Promise<{ campaign: string }>;
}) {
  const { campaign } = await params;
  return (
    <main className="px-4 py-10">
      <SectionHeading
        as="h1"
        eyebrow={`Campaign · ${campaign}`}
        title="Get your automation scoped"
        lede="Fastest route to a fixed-quote direction and build sequence."
      />
      <div className="mt-10 border-t border-line pt-8">
        <div className="rule-frame bg-ground p-6">
          <AuditForm source="lp" />
        </div>
      </div>
    </main>
  );
}
