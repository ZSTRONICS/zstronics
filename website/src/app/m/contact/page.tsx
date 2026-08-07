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
        <p className="fig-label mt-2">
          FIG. <b>01</b> — services · service topology
        </p>
      </section>
      <div className="mt-5 border-t border-line">
        <div className="border border-ink bg-ground-alt p-4">
          <ContactForm />
        </div>
      </div>
      <div className="mt-5">
        <ServiceAnimation animation="dogfood" variant="compact" className="w-full" />
        <p className="fig-label mt-2">
          FIG. <b>02</b> — pipeline · lead capture fail-safe
        </p>
      </div>
    </div>
  );
}
