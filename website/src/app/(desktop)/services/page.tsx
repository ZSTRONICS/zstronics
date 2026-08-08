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
  title: "Services — 15 automation builds, each with a live demo",
  description:
    "Explore all 15 ZSTronics services across operations, customer comms, knowledge systems, and build/run engineering. Every service includes a working demo and fixed pricing bands.",
  path: "/services",
});

/** Shared page-band shell: the 40px gutter and 64px rhythm the brand specifies. */
const BAND = "mx-auto max-w-[1320px] px-6 lg:px-10 3xl:max-w-[1500px]";

export default function ServicesPage() {
  return (
    <div>
      {/* ── hero ─────────────────────────────────────────────────────────── */}
      <section className={`${BAND} pb-12 pt-16 lg:pt-20`}>
        <SectionHeading
          as="h1"
          eyebrow="Services"
          title="15 automation services. One rule: show the working demo."
          lede="Pick a workflow, open the service page, and review mechanism + pricing in plain terms."
        />

        <div className="mt-12">
          <InfographicRail
            emphasis="feature"
            items={[
              { label: "Service count", value: "15", detail: "Grouped by operational outcome, not generic categories.", icon: "stack" },
              { label: "Build model", value: "Fixed scope", detail: "Quote, acceptance criteria, and boundaries are written up front.", icon: "shield" },
              { label: "Proof type", value: "Live demos", detail: "Every service shows the mechanism instead of marketing-only claims.", icon: "spark" },
              { label: "Delivery target", value: "30 days", detail: "First production automation rollout window for qualified builds.", icon: "clock" },
            ]}
          />
        </div>
      </section>

      {/* ── how builds are wired: put on ink so the reusable backbone reads
             as infrastructure, not another content row ────────────────────── */}
      <section className="ink-band rule-t">
        <div className={`${BAND} py-16`}>
          <SectionHeading
            eyebrow="How builds are wired"
            title="Core runtime + common execution patterns"
            lede="This is the reusable backbone behind most projects."
          />

          <div className="mt-10 grid gap-x-10 gap-y-10 hairline-t pt-8 md:grid-cols-2">
            {aiToolchain.slice(0, 4).map((item, idx) => (
              <article key={item.title}>
                <p className="label inline-flex items-center gap-2 text-muted">
                  <Glyph name={item.icon} className="size-4" />
                  {item.label}
                </p>
                <h2 className="mt-3 flex items-center gap-2.5 text-lg font-bold text-ink">
                  <span aria-hidden className={`size-2.5 shrink-0 ${idx === 0 ? "bg-brand-light" : "bg-ground"}`} />
                  {item.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{item.detail}</p>
              </article>
            ))}
          </div>

          <div className="mt-10 grid gap-x-10 gap-y-10 hairline-t pt-8 md:grid-cols-3">
            {agenticPatterns.slice(0, 3).map((item, idx) => (
              <article key={item.title}>
                <p className="label inline-flex items-center gap-2 text-muted">
                  <Glyph name={item.icon} className="size-4" />
                  {item.label}
                </p>
                <h2 className="mt-3 flex items-center gap-2.5 text-lg font-bold text-ink">
                  <span aria-hidden className={`size-2.5 shrink-0 ${idx === 0 ? "bg-brand-light" : "bg-ground"}`} />
                  {item.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{item.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── cluster grid: stepped onto ground-alt so the page doesn't close
             on the same flat ground it opened on ─────────────────────────── */}
      <section className="bg-ground-alt rule-t">
        <div className={`${BAND} py-16`}>
          <div className="grid gap-x-16 gap-y-14 lg:grid-cols-2">
            {serviceClusters.map((cluster, idx) => {
              const items = servicesByCluster(cluster.id);
              const meta = clusterMeta[cluster.id];

              return (
                /* the id is the anchor `/` links each cluster cell to */
                <section key={cluster.id} id={cluster.id} className="rule-t scroll-mt-28 pt-8">
                  <div className="grid gap-6 lg:grid-cols-[1fr_150px] lg:items-start">
                    <div>
                      <p className="label inline-flex items-center gap-2 text-muted">
                        <Glyph name={meta.glyph} className="size-4" />
                        {meta.label}
                      </p>
                      <h2 className="mt-3 text-h2 font-bold tracking-h2 text-ink">{cluster.label}</h2>
                      <p className="mt-3 text-sm leading-relaxed text-ink-soft">{meta.purpose}</p>
                    </div>
                    <figure className="hidden lg:block">
                      <ClusterAbstract cluster={cluster.id} />
                      <figcaption className="fig-label mt-2.5">
                        FIG. <b>{String(idx + 1).padStart(2, "0")}</b> — {cluster.label} · capability map
                      </figcaption>
                    </figure>
                  </div>

                  <ul className="mt-6 border-t border-line">
                    {items.map((service) => (
                      <li key={service.slug} className="spec-row">
                        <Link
                          href={`/services/${service.slug}`}
                          className="flex items-center gap-2.5 py-3 text-sm font-medium text-ink transition-colors duration-150 ease-[var(--ease-brand)] hover:text-brand active:text-brand-deep"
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
      </section>
    </div>
  );
}
