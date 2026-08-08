import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo/meta";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { FaqItem } from "@/components/ui/FaqItem";
import { InfographicRail } from "@/components/ui/InfographicRail";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { HomeAnimationScrollShowcase } from "@/components/pages/HomeAnimationScrollShowcase";
import { ServiceAnimation } from "@/components/animations/registry";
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

        {/* The brand pack's photograph slot doesn't exist on phones either;
            the flagship n8n demo goes full width below the hero copy instead
            of beside it. */}
        <figure className="mt-8">
          <ServiceAnimation animation="workflow" variant="compact" className="w-full" />
          <figcaption className="fig-label mt-4">
            FIG. <b>01</b> — n8n workflow executing · lead intake
          </figcaption>
        </figure>
      </section>

      {/* stat row: full-bleed ground-alt band. `text-muted` (4.67:1 on
          `--color-ground`) drops to 4.12:1 on the slightly darker
          `--color-ground-alt` and fails AA at this size, so labels and
          captions here use `text-ink-soft` (7.28:1) instead. */}
      <section className="rule-t bg-ground-alt px-4 py-10">
        <p className="label text-ink-soft">Trust snapshot</p>
        <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-8">
          {homeStats.map((stat) => (
            <div key={stat.label}>
              <p
                className={`tnum text-[2.125rem] font-extrabold leading-none tracking-h1 ${
                  stat.value === "100%" ? "text-brand" : "text-ink"
                }`}
              >
                {stat.value}
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="rule-t px-4 py-10">
        <p className="label text-muted">Before build starts</p>
        <ul className="mt-4 space-y-2 text-sm leading-relaxed text-ink-soft">
          <li>• fixed quote + acceptance checks</li>
          <li>• approval gates for risky actions</li>
          <li>• handover runbook for your team</li>
        </ul>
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

      {/* live proof: full-bleed ink band introduces the section, then the
          carousel sits on the page ground directly beneath it — see the
          desktop page for why the demo itself stays out of `.ink-band`. */}
      <section className="ink-band rule-t">
        <div className="px-4 py-10">
          <SectionHeading
            eyebrow="Live proof"
            title="See each build execute"
            lede="Swipe through live demos — no fake screenshots."
          />
        </div>
      </section>

      <section className="px-4 py-10">
        <figure>
          <HomeAnimationScrollShowcase variant="compact" />
          <figcaption className="fig-label mt-4">
            FIG. <b>02</b> — live demo showcase · systems executing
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
