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
      <section className="mt-8">
        <AbstractScene
          variant="services"
          compact
          figNumber="01"
          figLabel="contact · the service map we route your message into"
        />
      </section>
      <div className="mt-8 border-t border-line pt-8">
        <div className="rule-frame bg-ground p-6">
          <ContactForm />
        </div>
      </div>
      <figure className="mt-10">
        <ServiceAnimation animation="dogfood" variant="compact" className="w-full" />
        <figcaption className="fig-label mt-4">
          FIG. <b>02</b> — pipeline · lead capture fail-safe
        </figcaption>
      </figure>
    </div>
  );
}
