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
      <section className="mt-8">
        <AbstractScene
          variant="services"
          compact
          figNumber="01"
          figLabel="audit · the service map we scope your answers against"
        />
      </section>
      <div className="mt-8 border-t border-line pt-8">
        <div className="rule-frame bg-ground p-6">
          <AuditForm source="audit" />
        </div>
      </div>
    </div>
  );
}
