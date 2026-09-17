import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo/meta";
import { AbstractScene } from "@/components/ui/AbstractScene";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactForm } from "@/components/forms/ContactForm";
import { ServiceAnimation } from "@/components/animations/registry";
import { site } from "@/config/site";

export const metadata: Metadata = buildMetadata({
  title: "Contact — reply from an engineer",
  description:
    "Tell ZSTronics what you want off your team’s plate. We reply within one business day — usually faster.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-[1320px] px-6 py-16 lg:px-10 lg:py-20 3xl:max-w-[1500px]">
      <SectionHeading
        as="h1"
        eyebrow="Contact"
        title="Tell us the process you want to stop babysitting"
        lede="Name the tools, name the pain, and we’ll tell you whether automation pays off in your case."
      />

      <section className="mt-12">
        <AbstractScene
          variant="services"
          figNumber="01"
          figLabel="contact · the service map we route your message into"
        />
      </section>

      <div className="mt-12 grid gap-10 border-t border-line pt-10 lg:grid-cols-[1.2fr_1fr]">
        <div className="rule-frame bg-ground p-6 sm:p-10">
          <ContactForm />
        </div>

        <aside className="space-y-10">
          <div>
            <p className="label text-muted">Pipeline proof</p>
            <div className="margin-note mt-4">
              <p className="text-sm leading-relaxed text-ink-soft">
                This form submits through the same dogfooded n8n flow we sell: capture,
                notify, and fail-safe fallback so no lead gets dropped.
              </p>
            </div>
          </div>
          <figure>
            <ServiceAnimation animation="dogfood" className="w-full" />
            <figcaption className="fig-label mt-4">
              FIG. <b>02</b> — pipeline · lead capture fail-safe
            </figcaption>
          </figure>
          <div className="space-y-2 text-xs leading-relaxed text-muted">
            <p>
              Email: <a className="underline underline-offset-2" href={`mailto:${site.email}`}>{site.email}</a>
            </p>
            <p>
              WhatsApp: <a className="underline underline-offset-2" href={`https://wa.me/${site.whatsappNumber}`}>{site.whatsappDisplay}</a>
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
