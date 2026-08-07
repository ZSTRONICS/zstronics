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
    <div className="mx-auto max-w-[1320px] px-6 py-16 3xl:max-w-[1500px]">
      <SectionHeading
        as="h1"
        eyebrow="Contact"
        title="Tell us the process you want to stop babysitting"
        lede="Name the tools, name the pain, and we’ll tell you whether automation pays off in your case."
      />

      <section className="mt-8">
        <AbstractScene variant="services" />
        <p className="fig-label mt-2.5">
          FIG. <b>01</b> — services · service topology
        </p>
      </section>

      <div className="mt-10 border-t border-line grid gap-8 lg:grid-cols-[1.2fr_1fr]">
        <div className="border border-ink bg-ground-alt p-5 sm:p-6">
          <ContactForm />
        </div>

        <aside className="space-y-6">
          <div>
            <p className="label text-muted">Pipeline proof</p>
            <div className="margin-note mt-2">
              <p className="text-sm leading-relaxed text-ink-soft">
                This form submits through the same dogfooded n8n flow we sell: capture,
                notify, and fail-safe fallback so no lead gets dropped.
              </p>
            </div>
          </div>
          <div>
            <ServiceAnimation animation="dogfood" className="w-full" />
            <p className="fig-label mt-2.5">
              FIG. <b>02</b> — pipeline · lead capture fail-safe
            </p>
          </div>
          <p className="text-xs leading-relaxed text-muted">
            Prefer email? <a className="underline underline-offset-2" href={`mailto:${site.email}`}>{site.email}</a>
          </p>
        </aside>
      </div>
    </div>
  );
}
