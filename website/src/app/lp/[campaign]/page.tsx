import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo/meta";
import { AuditForm } from "@/components/forms/AuditForm";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/config/site";

/* `params` is a Promise in this version of Next — reading it synchronously
   put the literal string "undefined" in the title and canonical of every
   campaign page. */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ campaign: string }>;
}): Promise<Metadata> {
  const { campaign } = await params;
  return buildMetadata({
    title: `Automation audit — ${campaign}`,
    description:
      "Campaign landing page: no nav, direct audit conversion path, and fixed-quote scope in one step.",
    path: `/lp/${campaign}`,
    noindex: true,
  });
}

export default async function CampaignPage({
  params,
}: {
  params: Promise<{ campaign: string }>;
}) {
  const { campaign } = await params;
  return (
    <main className="mx-auto max-w-3xl px-6 py-16 lg:px-10 lg:py-20">
      <SectionHeading
        as="h1"
        eyebrow={`Campaign · ${campaign}`}
        title="Get your first automation scoped in 60 seconds"
        lede="No deck, no gatekeeping. Fill this form and get a fixed-quote direction with ROI math and implementation order."
      />

      <div className="mt-12 border-t border-line pt-10">
        <div className="rule-frame bg-ground p-6 sm:p-10">
          <AuditForm source="lp" />
        </div>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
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
