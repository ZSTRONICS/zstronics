import { Button } from "@/components/ui/Button";
import { FaqItem } from "@/components/ui/FaqItem";
import { Glyph } from "@/components/ui/Glyph";
import { InfographicRail } from "@/components/ui/InfographicRail";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { HomeAnimationScrollShowcase } from "@/components/pages/HomeAnimationScrollShowcase";
import {
  homeHero,
  homeStats,
  homePricingTeaser,
  homeFaq,
  homeFinalCta,
} from "@/content/home";
import { serviceClusters } from "@/config/site";
import { servicesByCluster } from "@/content/services";

export default function MobileHome() {
  const trustIcons = ["chart", "check", "clock", "stack"] as const;

  return (
    <div className="px-4 py-10">
      <SectionHeading as="h1" eyebrow={homeHero.qualifier} title={homeHero.h1} lede={homeHero.sub} />
      <div className="mt-5 flex flex-col gap-2">
        <Button href={homeHero.primaryCta.href} className="min-h-11 w-full">
          {homeHero.primaryCta.label}
        </Button>
        <Button href={homeHero.secondaryCta.href} variant="ghost" className="min-h-11 w-full">
          {homeHero.secondaryCta.label}
        </Button>
      </div>

      <section className="paper-frame mt-7 bg-raised p-4">
        <p className="mono-label text-accent">Trust snapshot</p>
        <div className="mt-3 space-y-2.5">
          {homeStats.map((stat, idx) => (
            <p key={stat.label} className="text-sm text-ink-muted">
              <span className="inline-flex items-center gap-1.5">
                <Glyph name={trustIcons[idx] ?? "check"} className="size-3.5 text-accent" />
                <span className="tnum font-medium text-accent">{stat.value}</span>
              </span>
              <span> · {stat.label}</span>
            </p>
          ))}
        </div>
        <div className="mt-4 border-t border-line pt-3">
          <p className="mono-label text-ink-subtle">Before build starts</p>
          <ul className="mt-2 space-y-1.5 text-sm text-ink-muted">
            <li>• fixed quote + acceptance checks</li>
            <li>• approval gates for risky actions</li>
            <li>• handover runbook for your team</li>
          </ul>
        </div>
      </section>

      <section className="section-band section-band--left mt-8 p-4">
        <SectionHeading
          eyebrow="Start here"
          title="Pick your first workflow"
          lede="Choose by team, then open a service page for mechanism + pricing."
        />
        <div className="mt-4 space-y-3">
          {serviceClusters.map((cluster) => (
            <article key={cluster.id} className="rounded-[var(--radius-panel)] border border-line bg-surface p-4">
              <p className="mono-label text-accent">{cluster.label}</p>
              <ul className="mt-3 space-y-1">
                {servicesByCluster(cluster.id).slice(0, 3).map((service) => (
                  <li key={service.slug} className="text-sm text-ink-muted">{service.name}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section-band section-band--right mt-12 p-4">
        <p className="mono-label text-accent">{homePricingTeaser.kicker}</p>
        <h2 className="mt-2 text-xl font-semibold text-ink">{homePricingTeaser.heading}</h2>
        <div className="mt-4">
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
        <p className="mt-3 text-sm text-ink-subtle">{homePricingTeaser.deRisk}</p>
      </section>

      <section className="section-band section-band--left mt-9 p-4">
        <SectionHeading
          eyebrow="Live proof"
          title="See each build execute"
          lede="Swipe through live demos — no fake screenshots."
        />
        <figure className="mt-4">
          <HomeAnimationScrollShowcase variant="compact" />
          <figcaption className="fig-label mt-2.5">
            FIG. <b>01</b> — live demo showcase · systems executing
          </figcaption>
        </figure>
      </section>

      <section className="section-band section-band--center mt-12 p-4">
        <h2 className="text-2xl font-semibold tracking-[-0.02em] text-ink">FAQ</h2>
        <div className="mt-3 border-t border-line">
          {homeFaq.slice(0, 3).map((item) => (
            <FaqItem key={item.q} q={item.q} a={item.a} />
          ))}
        </div>
      </section>

      <section className="section-band section-band--left mt-9 p-4">
        <p className="mono-label text-accent">{homeFinalCta.kicker}</p>
        <h2 className="mt-2 text-xl font-semibold text-ink">{homeFinalCta.heading}</h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-muted">{homeFinalCta.body}</p>
        <div className="mt-4 flex flex-col gap-2">
          <Button href={homeFinalCta.primaryCta.href} className="min-h-11 w-full">
            {homeFinalCta.primaryCta.label}
          </Button>
        </div>
      </section>
    </div>
  );
}
