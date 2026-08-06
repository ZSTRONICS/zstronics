import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo/meta";
import { AbstractScene } from "@/components/ui/AbstractScene";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AuditForm } from "@/components/forms/AuditForm";

export const metadata: Metadata = buildMetadata({
  title: "Free automation audit",
  description: "Quick mobile audit form to scope your first automation with fixed pricing bands.",
  path: "/audit",
});

export default function MobileAuditPage() {
  return (
    <div className="px-4 py-10">
      <SectionHeading as="h1" eyebrow="Free automation audit" title="Tell us what to automate first" />
      <section className="mt-5">
        <AbstractScene variant="services" compact />
      </section>
      <div className="mt-5 rounded-[var(--radius-panel)] border border-line-strong bg-panel p-4">
        <AuditForm source="audit" />
      </div>
    </div>
  );
}
