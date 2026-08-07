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
        <p className="fig-label mt-2">
          FIG. <b>01</b> — services · service topology
        </p>
      </section>
      <div className="mt-5 border-t border-line">
        <div className="border border-ink bg-ground-alt p-4">
          <AuditForm source="audit" />
        </div>
      </div>
    </div>
  );
}
