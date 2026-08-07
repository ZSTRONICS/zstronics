import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo/meta";
import { AbstractScene } from "@/components/ui/AbstractScene";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AuditForm } from "@/components/forms/AuditForm";

export const metadata: Metadata = buildMetadata({
  title: "Free automation audit — 60-second form",
  description:
    "Tell us your stack and pain points. We reply with the first three automations we’d build, fixed quote bands, and what not to automate yet.",
  path: "/audit",
});

export default function AuditPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-16 lg:px-10 lg:py-20">
      <SectionHeading
        as="h1"
        eyebrow="Free automation audit"
        title="Get your first 3 automation moves"
        lede="This takes about 60 seconds. You’ll get a human reply with fixed-quote direction, not a drip campaign."
      />
      <section className="mt-12">
        <AbstractScene
          variant="services"
          compact
          figNumber="01"
          figLabel="audit · the service map we scope your answers against"
        />
      </section>
      <div className="mt-12 border-t border-line pt-10">
        <div className="rule-frame bg-ground p-6 sm:p-10">
          <AuditForm source="audit" />
        </div>
      </div>
    </div>
  );
}
