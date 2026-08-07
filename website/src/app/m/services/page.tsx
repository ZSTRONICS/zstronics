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

      <section className="mt-10">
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

      <section className="rule-t mt-10 pt-8">
        <SectionHeading
          eyebrow="How builds are wired"
          title="Runtime + common patterns"
          lede="The backbone we reuse across projects."
        />
        <div className="mt-6 border-t border-line">
          {aiToolchain.slice(0, 4).map((item) => (
            <article key={item.title} className="spec-row py-5">
              <p className="label inline-flex items-center gap-2 text-muted">
                <Glyph name={item.icon} className="size-4" />
                {item.label}
              </p>
              <h2 className="mt-2.5 text-base font-bold text-ink">{item.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{item.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="rule-t mt-10 pt-8">
        <SectionHeading eyebrow="Common patterns" title="Pre-scoped AI workflows" />
        <div className="mt-6 border-t border-line">
          {agenticPatterns.slice(0, 3).map((item) => (
            <article key={item.title} className="spec-row py-5">
              <p className="label inline-flex items-center gap-2 text-muted">
                <Glyph name={item.icon} className="size-4" />
                {item.label}
              </p>
              <h2 className="mt-2.5 text-base font-bold text-ink">{item.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{item.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <div className="mt-10 space-y-12">
        {serviceClusters.map((cluster, idx) => {
          const items = servicesByCluster(cluster.id);
          const meta = clusterMeta[cluster.id];

          return (
            /* the id is the anchor `/m` links each cluster row to */
            <section key={cluster.id} id={cluster.id} className="rule-t scroll-mt-20 pt-8">
              <p className="label inline-flex items-center gap-2 text-muted">
                <Glyph name={meta.glyph} className="size-4" />
                {meta.label}
              </p>
              <h2 className="mt-3 text-h2 font-bold tracking-h2 text-ink">{cluster.label}</h2>
              <figure className="mt-5 flex items-center gap-4">
                <span className="block w-20 shrink-0">
                  <ClusterAbstract cluster={cluster.id} />
                </span>
                <figcaption className="fig-label">
                  FIG. <b>{String(idx + 1).padStart(2, "0")}</b> — {cluster.label} · capability map
                </figcaption>
              </figure>

              <ul className="mt-6 border-t border-line">
                {items.map((service) => (
                  <li key={service.slug} className="spec-row">
                    <Link
                      href={`/services/${service.slug}`}
                      className="flex min-h-11 items-center gap-2.5 py-3 text-sm font-medium text-ink transition-colors duration-150 ease-[var(--ease-brand)] hover:text-brand active:text-brand-deep"
                    >
                      <Glyph name={meta.glyph} className="size-3.5 shrink-0 text-muted" />
                      {service.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
