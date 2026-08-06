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
    <div className="mx-auto max-w-4xl px-6 py-16">
      <SectionHeading
        as="h1"
        eyebrow="Free automation audit"
        title="Get your first 3 automation moves"
        lede="This takes about 60 seconds. You’ll get a human reply with fixed-quote direction, not a drip campaign."
      />
      <section className="mt-8">
        <AbstractScene variant="services" compact />
      </section>
      <div className="mt-8 rounded-[var(--radius-panel)] border border-line-strong bg-panel p-5 sm:p-6">
        <AuditForm source="audit" />
      </div>
    </div>
  );
}
