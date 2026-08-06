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
      </section>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1.2fr_1fr]">
        <div className="rounded-[var(--radius-panel)] border border-line-strong bg-panel p-5 sm:p-6">
          <ContactForm />
        </div>

        <aside className="space-y-4">
          <div className="rounded-[var(--radius-panel)] border border-line bg-surface p-4">
            <p className="mono-label text-ink-subtle">Pipeline proof</p>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              This form submits through the same dogfooded n8n flow we sell: capture,
              notify, and fail-safe fallback so no lead gets dropped.
            </p>
          </div>
          <ServiceAnimation animation="dogfood" className="w-full" />
          <p className="text-xs leading-relaxed text-ink-subtle">
            Prefer email? <a className="underline underline-offset-2" href={`mailto:${site.email}`}>{site.email}</a>
          </p>
        </aside>
      </div>
    </div>
  );
}
