import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo/meta";
import { ClusterAbstract } from "@/components/ui/ClusterAbstract";
import { Glyph, type GlyphName } from "@/components/ui/Glyph";
import { serviceClusters } from "@/config/site";
import { servicesByCluster } from "@/content/services";
import { agenticPatterns, aiToolchain } from "@/content/services/ai-capabilities";
import { InfographicRail } from "@/components/ui/InfographicRail";
import { SectionHeading } from "@/components/ui/SectionHeading";

const clusterMeta: Record<string, { glyph: GlyphName; label: string }> = {
  "automate-operations": { glyph: "flow", label: "Operations cluster" },
  "talk-to-customers": { glyph: "spark", label: "Customer response cluster" },
  "know-everything": { glyph: "chart", label: "Knowledge cluster" },
  "build-and-run": { glyph: "stack", label: "Engineering cluster" },
};

export const metadata: Metadata = buildMetadata({
  title: "Services",
  description: "All ZSTronics services: each with a live demo, fixed pricing band, and implementation path.",
  path: "/services",
});

export default function MobileServicesPage() {
  return (
    <div className="px-4 py-10">
      <SectionHeading as="h1" eyebrow="Services" title="15 automation services" lede="Tap a service to see how it works, what it costs, and what happens next." />

      <section className="mt-7">
        <InfographicRail
          compact
          emphasis="feature"
          items={[
            { label: "Service count", value: "15", icon: "stack" },
            { label: "Build model", value: "Fixed scope", icon: "shield" },
            { label: "Proof", value: "Live demos", icon: "spark" },
            { label: "Target", value: "30 days", icon: "clock" },
          ]}
        />
      </section>

      <section className="section-band section-band--left mt-8 p-4">
        <SectionHeading
          eyebrow="How builds are wired"
          title="Runtime + common patterns"
          lede="The backbone we reuse across projects."
        />
        <div className="mt-4 space-y-3">
          {aiToolchain.slice(0, 4).map((item) => (
            <article key={item.title} className="rounded-[var(--radius-panel)] border border-line bg-surface p-3.5">
              <p className="mono-label inline-flex items-center gap-1.5 text-accent">
                <Glyph name={item.icon} className="size-4" />
                {item.label}
              </p>
              <h2 className="mt-1.5 text-base font-semibold text-ink">{item.title}</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{item.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-band section-band--right mt-9 p-4">
        <SectionHeading eyebrow="Common patterns" title="Pre-scoped AI workflows" />
        <div className="mt-4 space-y-3">
          {agenticPatterns.slice(0, 3).map((item) => (
            <article key={item.title} className="rounded-[var(--radius-panel)] border border-line bg-surface p-3.5">
              <p className="mono-label inline-flex items-center gap-1.5 text-accent">
                <Glyph name={item.icon} className="size-4" />
                {item.label}
              </p>
              <h2 className="mt-1.5 text-base font-semibold text-ink">{item.title}</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{item.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <div className="mt-9 space-y-4">
        {serviceClusters.map((cluster) => (
          <section key={cluster.id} className="rounded-[var(--radius-panel)] border border-line-strong bg-surface p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="mono-label inline-flex items-center gap-1.5 text-accent">
                  <Glyph name={clusterMeta[cluster.id].glyph} className="size-4" />
                  {clusterMeta[cluster.id].label}
                </p>
                <h2 className="mt-2 text-xl font-semibold text-ink">{cluster.label}</h2>
              </div>
              <ClusterAbstract cluster={cluster.id} className="w-24 shrink-0" />
            </div>
            <ul className="mt-3 space-y-2">
              {servicesByCluster(cluster.id).map((service) => (
                <li key={service.slug}>
                  <Link href={`/services/${service.slug}`} className="block rounded-[var(--radius-sharp)] border border-line px-3 py-2 text-sm text-ink-muted hover:text-ink">
                    <span className="inline-flex items-center gap-2">
                      <span className="inline-flex rounded-[var(--radius-sharp)] border border-line bg-raised p-1 text-accent">
                        <Glyph name={clusterMeta[cluster.id].glyph} className="size-3.5" />
                      </span>
                      <span>{service.name}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
