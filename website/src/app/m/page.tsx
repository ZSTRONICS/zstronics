import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo/meta";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { FaqItem } from "@/components/ui/FaqItem";
import { InfographicRail } from "@/components/ui/InfographicRail";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { HomeAnimationScrollShowcase } from "@/components/pages/HomeAnimationScrollShowcase";
import {
  homeMeta,
  homeHero,
  homeStats,
  homePricingTeaser,
  homeFaq,
  homeFinalCta,
} from "@/content/home";
import { serviceClusters } from "@/config/site";
import { servicesByCluster } from "@/content/services";

/* the /m twin is served at the canonical URL by the proxy rewrite, so it has
   to carry the same self-canonical metadata the desktop route does. */
export const metadata: Metadata = buildMetadata({
  title: homeMeta.title,
  description: homeMeta.description,
  path: "/",
});

export default function MobileHome() {
  return (
    <div>
      <section className="px-4 pb-12 pt-10">
        <SectionHeading as="h1" eyebrow={homeHero.qualifier} title={homeHero.h1} lede={homeHero.sub} />
        <div className="mt-8 flex flex-col gap-2.5">
          <Button href={homeHero.primaryCta.href} className="min-h-11 w-full">
            {homeHero.primaryCta.label}
          </Button>
          <Button href={homeHero.secondaryCta.href} variant="ghost" className="min-h-11 w-full">
            {homeHero.secondaryCta.label}
          </Button>
        </div>
      </section>

      {/* stat row: bare cells, 34/800 figure over a muted caption. No box. */}
      <section className="rule-t px-4 py-10">
        <p className="label text-muted">Trust snapshot</p>
        <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-8">
          {homeStats.map((stat) => (
            <div key={stat.label}>
              <p className="tnum text-[2.125rem] font-extrabold leading-none tracking-h1 text-ink">
                {stat.value}
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">{stat.label}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 border-t border-line pt-6">
          <p className="label text-muted">Before build starts</p>
          <ul className="mt-4 space-y-2 text-sm leading-relaxed text-ink-soft">
            <li>• fixed quote + acceptance checks</li>
            <li>• approval gates for risky actions</li>
            <li>• handover runbook for your team</li>
          </ul>
        </div>
      </section>

      <section className="rule-t px-4 py-10">
        <SectionHeading
          eyebrow="Start here"
          title="Pick your first workflow"
          lede="Choose by team, then open a service page for mechanism + pricing."
        />
        <div className="mt-6 border-t border-line">
          {serviceClusters.map((cluster) => (
            <Link
              key={cluster.id}
              href={`/services#${cluster.id}`}
              className="spec-row group block min-h-11 py-5 transition-colors duration-150 ease-[var(--ease-brand)] active:bg-ground-alt"
            >
              <p className="label text-ink group-hover:text-brand">{cluster.label}</p>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                {servicesByCluster(cluster.id)
                  .slice(0, 3)
                  .map((service) => service.name)
                  .join(" · ")}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section className="rule-t px-4 py-10">
        <SectionHeading eyebrow={homePricingTeaser.kicker} title={homePricingTeaser.heading} />
        <div className="mt-6">
          <InfographicRail
            compact
            emphasis="feature"
            items={[
              { label: "Starter", value: "$2k–$6k", detail: "Single workflow build.", icon: "spark" },
              { label: "Multi-system", value: "$6k–$20k", detail: "Cross-team automation rollout.", icon: "flow" },
              { label: "Custom", value: "$15k+", detail: "Software your team owns.", icon: "stack" },
              { label: "Go-live", value: "30 days", detail: "First production delivery target.", icon: "clock" },
            ]}
          />
        </div>
        <p className="mt-6 text-sm leading-relaxed text-muted">{homePricingTeaser.deRisk}</p>
      </section>

      <section className="rule-t px-4 py-10">
        <SectionHeading
          eyebrow="Live proof"
          title="See each build execute"
          lede="Swipe through live demos — no fake screenshots."
        />
        <figure className="mt-6">
          <HomeAnimationScrollShowcase variant="compact" />
          <figcaption className="fig-label mt-4">
            FIG. <b>01</b> — live demo showcase · systems executing
          </figcaption>
        </figure>
      </section>

      <section className="rule-t px-4 py-10">
        <h2 className="text-h2 font-bold tracking-h2 text-ink">FAQ</h2>
        <div className="mt-5 border-t border-line">
          {homeFaq.slice(0, 3).map((item) => (
            <FaqItem key={item.q} q={item.q} a={item.a} />
          ))}
        </div>
      </section>

      {/* close: the brand pack's full-bleed Signal Blue band */}
      <section className="brand-band rule-t px-4 py-10">
        <Eyebrow tone="on-brand">{homeFinalCta.kicker}</Eyebrow>
        <h2 className="mt-5 text-[2.125rem] font-extrabold leading-none tracking-display text-ground">
          {homeFinalCta.heading}
        </h2>
        <p className="mt-5 leading-relaxed text-ground/85">{homeFinalCta.body}</p>
        <Button
          href={homeFinalCta.primaryCta.href}
          variant="on-brand"
          className="mt-8 min-h-11 w-full"
        >
          {homeFinalCta.primaryCta.label}
        </Button>
      </section>
    </div>
  );
}
