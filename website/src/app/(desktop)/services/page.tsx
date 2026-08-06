import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo/meta";
import { ClusterAbstract } from "@/components/ui/ClusterAbstract";
import { Glyph, type GlyphName } from "@/components/ui/Glyph";
import { InfographicRail } from "@/components/ui/InfographicRail";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { agenticPatterns, aiToolchain } from "@/content/services/ai-capabilities";
import { servicesByCluster } from "@/content/services";
import { serviceClusters } from "@/config/site";

const clusterMeta: Record<string, { glyph: GlyphName; label: string; purpose: string }> = {
  "automate-operations": {
    glyph: "flow",
    label: "Operations cluster",
    purpose: "Remove repetitive work from inbox and spreadsheets.",
  },
  "talk-to-customers": {
    glyph: "spark",
    label: "Customer response cluster",
    purpose: "Reply faster, route leads, and keep pipeline movement visible.",
  },
  "know-everything": {
    glyph: "chart",
    label: "Knowledge cluster",
    purpose: "Turn scattered docs into searchable, source-cited answers.",
  },
  "build-and-run": {
    glyph: "stack",
    label: "Engineering cluster",
    purpose: "Ship and run systems with clear ownership and observability.",
  },
};

export const metadata: Metadata = buildMetadata({
  title: "Services — 14 automation builds, each with a live demo",
  description:
    "Explore all 14 ZSTronics services across operations, customer comms, knowledge systems, and build/run engineering. Every service includes a working demo and fixed pricing bands.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-[1320px] px-6 py-16 3xl:max-w-[1500px]">
      <SectionHeading
        as="h1"
        eyebrow="Services"
        title="14 automation services. One rule: show the working demo."
        lede="Pick a workflow, open the service page, and review mechanism + pricing in plain terms."
      />

      <section className="mt-9">
        <InfographicRail
          emphasis="feature"
          items={[
            { label: "Service count", value: "14", detail: "Grouped by operational outcome, not generic categories.", icon: "stack" },
            { label: "Build model", value: "Fixed scope", detail: "Quote, acceptance criteria, and boundaries are written up front.", icon: "shield" },
            { label: "Proof type", value: "Live demos", detail: "Every service shows the mechanism instead of marketing-only claims.", icon: "spark" },
            { label: "Delivery target", value: "30 days", detail: "First production automation rollout window for qualified builds.", icon: "clock" },
          ]}
        />
      </section>

      <section className="section-band section-band--left mt-10 p-6">
        <SectionHeading
          eyebrow="How builds are wired"
          title="Core runtime + common execution patterns"
          lede="This is the reusable backbone behind most projects."
        />
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {aiToolchain.slice(0, 4).map((item) => (
            <article key={item.title} className="rounded-[var(--radius-panel)] border border-line bg-surface p-4">
              <p className="mono-label inline-flex items-center gap-1.5 text-accent">
                <Glyph name={item.icon} className="size-4" />
                {item.label}
              </p>
              <h2 className="mt-2 text-lg font-semibold text-ink">{item.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">{item.detail}</p>
            </article>
          ))}
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {agenticPatterns.slice(0, 3).map((item) => (
            <article key={item.title} className="rounded-[var(--radius-panel)] border border-line bg-surface p-4">
              <p className="mono-label inline-flex items-center gap-1.5 text-accent">
                <Glyph name={item.icon} className="size-4" />
                {item.label}
              </p>
              <h2 className="mt-2 text-lg font-semibold text-ink">{item.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">{item.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        {serviceClusters.map((cluster, idx) => {
          const items = servicesByCluster(cluster.id);
          const meta = clusterMeta[cluster.id];

          return (
            <section
              key={cluster.id}
              className={`rounded-[var(--radius-panel)] border border-line-strong bg-surface p-5 ${idx % 2 === 1 ? "lg:translate-y-4" : ""}`}
            >
              <div className="grid gap-4 lg:grid-cols-[1fr_180px] lg:items-start">
                <div>
                  <p className="mono-label inline-flex items-center gap-1.5 text-accent">
                    <Glyph name={meta.glyph} className="size-4" />
                    {meta.label}
                  </p>
                  <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-ink">{cluster.label}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{meta.purpose}</p>
                </div>
                <ClusterAbstract cluster={cluster.id} className="hidden lg:block" />
              </div>

              <ul className="mt-4 space-y-2">
                {items.map((service) => (
                  <li key={service.slug}>
                    <Link
                      href={`/services/${service.slug}`}
                      className="group block rounded-[var(--radius-sharp)] border border-line px-3 py-2 transition-colors hover:border-line-strong"
                    >
                      <div className="flex items-start gap-2">
                        <span className="mt-0.5 inline-flex rounded-[var(--radius-sharp)] border border-line bg-raised p-1.5 text-accent">
                          <Glyph name={meta.glyph} className="size-3.5" />
                        </span>
                        <div>
                          <p className="text-sm font-medium text-ink group-hover:text-accent">{service.name}</p>
                        </div>
                      </div>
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
