import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo/meta";
import { AbstractScene } from "@/components/ui/AbstractScene";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactForm } from "@/components/forms/ContactForm";
import { ServiceAnimation } from "@/components/animations/registry";

export const metadata: Metadata = buildMetadata({
  title: "Contact",
  description: "Contact ZSTronics and get a direct engineer reply.",
  path: "/contact",
});

export default function MobileContactPage() {
  return (
    <div className="px-4 py-10">
      <SectionHeading
        as="h1"
        eyebrow="Contact"
        title="Send the problem. We’ll send the plan."
      />
      <section className="mt-5">
        <AbstractScene variant="services" compact />
      </section>
      <div className="mt-5 rounded-[var(--radius-panel)] border border-line-strong bg-panel p-4">
        <ContactForm />
      </div>
      <div className="mt-5">
        <ServiceAnimation animation="dogfood" variant="compact" className="w-full" />
      </div>
    </div>
  );
}
