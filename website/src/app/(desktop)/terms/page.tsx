import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo/meta";
import { site } from "@/config/site";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = buildMetadata({
  title: "Terms of Service",
  description:
    "Terms for using the ZSTronics website and engaging our AI automation services — fixed written quotes, clear IP ownership, no surprise clauses.",
  path: "/terms",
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

export default function Terms() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-20">
      <SectionHeading
        as="h1"
        eyebrow={`Effective ${EFFECTIVE}`}
        title="Terms of Service"
        lede="The short version: the site is informational, project terms live in your written quote, and we don’t hide obligations in fine print."
      />

      <Section title="1. Who these terms cover">
        <p>
          These terms govern your use of this website, operated by {site.legalName}{" "}
          (“ZSTronics”, “we”). Client engagements are governed by the fixed written
          quote and statement of work you sign — where those conflict with this page,
          the signed documents win.
        </p>
      </Section>

      <Section title="2. The website">
        <p>
          Content on this site is provided for information. Metrics labeled “typical for
          this type of automation” are industry figures, not a promise about your
          results — your written quote states what we actually commit to. We may update
          site content at any time.
        </p>
      </Section>

      <Section title="3. Quotes, pricing, and the guarantee">
        <p>
          Published pricing bands are honest starting ranges, not binding offers; every
          engagement begins with a fixed written quote. The 30-day guarantee (“first
          automation live in 30 days or you don’t pay”) applies as defined in the quote,
          which states the scope it covers and the client inputs it depends on.
        </p>
      </Section>

      <Section title="4. Intellectual property">
        <p>
          Site content, the ZSTronics name, and our original diagrams and animations are
          ours. n8n, Make, Zapier, Claude, WhatsApp, QuickBooks, and other product names
          are trademarks of their respective owners; we are an independent consultancy
          and claim no affiliation or endorsement. For client work: on full payment, you
          own the workflows and code we build for you — no lock-in.
        </p>
      </Section>

      <Section title="5. Acceptable use">
        <p>
          Don’t attack, scrape at abusive rates, or attempt to defeat the security of
          this site. Automated rate limits apply to form endpoints; malicious traffic
          may be blocked without notice.
        </p>
      </Section>

      <Section title="6. Disclaimers & liability">
        <p>
          The site is provided “as is” without warranties of any kind. To the maximum
          extent permitted by law, {site.legalName} is not liable for indirect or
          consequential damages arising from use of this website. Nothing here limits
          liability that cannot lawfully be limited.
        </p>
      </Section>

      <Section title="7. Governing law">
        <p>
          These terms are governed by the laws of the United States and the state of
          our LLC registration, without regard to conflict-of-law rules.
          {/* CONFIRM: insert registration state once confirmed */}
        </p>
      </Section>

      <Section title="8. Contact">
        <p>
          Questions about these terms:{" "}
          <a className="text-ink underline underline-offset-2" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          .
        </p>
      </Section>
    </div>
  );
}
