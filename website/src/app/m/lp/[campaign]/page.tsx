import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo/meta";
import { AuditForm } from "@/components/forms/AuditForm";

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
      <p className="mono-label text-accent">Campaign · {params.campaign}</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-[-0.02em] text-ink">Get your automation scoped</h1>
      <p className="mt-2 text-sm leading-relaxed text-ink-muted">
        Fastest route to a fixed-quote direction and build sequence.
      </p>
      <div className="mt-5 rounded-[var(--radius-panel)] border border-line-strong bg-panel p-4">
        <AuditForm source="lp" />
      </div>
    </main>
  );
}
