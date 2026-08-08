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
    <div>
      <section className="px-4 pb-8 pt-10">
        <SectionHeading as="h1" eyebrow="Services" title="15 automation services" lede="Tap a service to see how it works, what it costs, and what happens next." />

        <div className="mt-10">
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
        </div>
      </section>

      {/* how builds are wired: put on ink so the reusable backbone reads
          as infrastructure, not another content row */}
      <section className="ink-band rule-t px-4 py-10">
        <SectionHeading
          eyebrow="How builds are wired"
          title="Runtime + common patterns"
          lede="The backbone we reuse across projects."
        />
        <div className="mt-6 hairline-t">
          {aiToolchain.slice(0, 4).map((item, idx) => (
            <article key={item.title} className="spec-row py-5">
              <p className="label inline-flex items-center gap-2 text-muted">
                <Glyph name={item.icon} className="size-4" />
                {item.label}
              </p>
              <h2 className="mt-2.5 flex items-center gap-2.5 text-base font-bold text-ink">
                <span aria-hidden className={`size-2.5 shrink-0 ${idx === 0 ? "bg-brand-light" : "bg-ground"}`} />
                {item.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{item.detail}</p>
            </article>
          ))}
        </div>

        <div className="mt-10">
          <SectionHeading eyebrow="Common patterns" title="Pre-scoped AI workflows" />
        </div>
        <div className="mt-6 hairline-t">
          {agenticPatterns.slice(0, 3).map((item, idx) => (
            <article key={item.title} className="spec-row py-5">
              <p className="label inline-flex items-center gap-2 text-muted">
                <Glyph name={item.icon} className="size-4" />
                {item.label}
              </p>
              <h2 className="mt-2.5 flex items-center gap-2.5 text-base font-bold text-ink">
                <span aria-hidden className={`size-2.5 shrink-0 ${idx === 0 ? "bg-brand-light" : "bg-ground"}`} />
                {item.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{item.detail}</p>
            </article>
          ))}
        </div>
      </section>

      {/* cluster list: stepped onto ground-alt so the page doesn't close on
          the same flat ground it opened on */}
      <section className="bg-ground-alt rule-t px-4 py-10">
        <div className="space-y-12">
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
      </section>
    </div>
  );
}
