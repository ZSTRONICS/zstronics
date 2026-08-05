import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo/meta";
import { site } from "@/config/site";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy",
  description:
    "How ZSTronics collects, uses, and protects your data — plainly stated: form data goes to our own n8n pipeline, analytics only with consent, nothing is sold.",
  path: "/privacy-policy",
});

const EFFECTIVE = "August 6, 2026";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="text-xl font-semibold tracking-[-0.02em]">{title}</h2>
      <div className="mt-3 space-y-3 leading-relaxed text-ink-muted">{children}</div>
    </section>
  );
}

export default function PrivacyPolicy() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-20">
      <SectionHeading
        as="h1"
        eyebrow={`Effective ${EFFECTIVE}`}
        title="Privacy Policy"
        lede="Plain language, no burying. This covers what we collect, why, where it goes, and how to make us delete it."
      />

      <Section title="Who we are">
        <p>
          {site.legalName}, a limited liability company registered in the United States
          (“ZSTronics”, “we”). Contact for anything privacy-related:{" "}
          <a className="text-ink underline underline-offset-2" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          .
        </p>
      </Section>

      <Section title="What we collect, and why">
        <p>
          <strong className="text-ink">Forms (audit, contact, chatbot).</strong> Name,
          email, and what you tell us about your business — used solely to reply and
          prepare your automation plan. Submissions flow through our own self-hosted n8n
          workflow to our lead log (Google Sheets), our email (Resend), and a WhatsApp
          notification to our team. That pipeline is the same kind we build for clients.
        </p>
        <p>
          <strong className="text-ink">Booking.</strong> If you book a call, Cal.com
          processes your name, email, and slot per its own privacy policy.
        </p>
        <p>
          <strong className="text-ink">Analytics.</strong> Off by default. Only if you
          click “Allow analytics” do we load Google Tag Manager / GA4 (Consent Mode v2,
          default-deny). Declining changes nothing about how the site works.
        </p>
        <p>
          <strong className="text-ink">WhatsApp.</strong> Clicking a WhatsApp link opens
          Meta’s WhatsApp with a pre-filled message; WhatsApp’s terms apply from there.
        </p>
        <p>
          <strong className="text-ink">Server logs.</strong> Standard request logs (IP,
          user agent) for security and rate limiting, rotated automatically.
        </p>
      </Section>

      <Section title="What we don’t do">
        <p>
          We don’t sell or rent your data. We don’t run third-party ad trackers without
          consent. We don’t train AI models on your data — yours or your company’s. We
          don’t send marketing sequences; you get replies from a person.
        </p>
      </Section>

      <Section title="Legal bases (GDPR) and your rights">
        <p>
          Where GDPR/UK-GDPR applies: we process form data under legitimate interest /
          pre-contractual steps, and analytics only under consent. You can request
          access, correction, deletion, or export of your data at any time — email{" "}
          <a className="text-ink underline underline-offset-2" href={`mailto:${site.email}`}>
            {site.email}
          </a>{" "}
          and we’ll action it within 30 days. California residents have equivalent rights
          under CCPA/CPRA; we honor them for everyone rather than gating by state.
        </p>
      </Section>

      <Section title="Processors we use">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Self-hosted n8n (lead routing — our infrastructure)</li>
          <li>Resend (transactional email)</li>
          <li>Google Sheets (lead log)</li>
          <li>Cal.com (scheduling, only when you book)</li>
          <li>Google Tag Manager / GA4 (analytics, only with consent)</li>
          <li>WhatsApp Business (only when you open a WhatsApp chat)</li>
        </ul>
      </Section>

      <Section title="Retention & security">
        <p>
          Lead records are kept while the conversation is live and for up to 24 months
          after last contact, then deleted. Transport is TLS-only (HSTS preloaded);
          form endpoints are rate-limited and bot-filtered; secrets live outside the
          codebase.
        </p>
      </Section>

      <Section title="Changes">
        <p>
          Material changes get a new effective date at the top of this page. No silent
          rewrites.
        </p>
      </Section>
    </div>
  );
}
