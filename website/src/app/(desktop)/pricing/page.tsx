import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo/meta";
import {
  pricingMeta,
  pricingHero,
  pricingBands,
  pricingDeRisk,
  pricingComparison,
  pricingFaq,
  pricingCta,
} from "@/content/pricing";
import { Button } from "@/components/ui/Button";
import { AbstractScene } from "@/components/ui/AbstractScene";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FaqItem } from "@/components/ui/FaqItem";
import { InfographicRail } from "@/components/ui/InfographicRail";

export const metadata: Metadata = buildMetadata({
  title: pricingMeta.title,
  description: pricingMeta.description,
  path: "/pricing",
});

export default function PricingPage() {
  return (
    <div className="mx-auto max-w-[1320px] px-6 py-16 3xl:max-w-[1500px]">
      <SectionHeading as="h1" eyebrow={pricingHero.kicker} title={pricingHero.h1} lede={pricingHero.sub} />

      <section className="mt-8 grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <AbstractScene variant="pricing" />
          <p className="fig-label mt-2.5">
            FIG. <b>01</b> — pricing · commercial architecture
          </p>
        </div>
        <div>
          <p className="mono-label text-accent">Pricing intent</p>
          <h2 className="mt-2 text-lg font-semibold text-ink">Commercial clarity before implementation</h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-ink-muted">
            <li>fixed quote with acceptance criteria</li>
            <li>scope boundary and change-control visibility</li>
            <li>runtime and handover obligations documented</li>
          </ul>
        </div>
      </section>

      <section className="mt-8">
        <InfographicRail
          items={[
            { label: "Entry band", value: "$2k–$6k", detail: "single workflow", icon: "chart" },
            { label: "Audit", value: "$950", detail: "credited to build", icon: "check" },
            { label: "Delivery", value: "30 days", detail: "first production rollout", icon: "clock" },
            { label: "Runtime", value: "$40–$180/mo", detail: "typical tool fees", icon: "stack" },
          ]}
        />
      </section>

      <div className="mt-10 border-t border-line-strong">
        {pricingBands.map((band) => (
          <article
            key={band.id}
            className={`spec-row grid gap-3 border-l-2 py-6 pl-4 md:grid-cols-[14rem_1fr] md:gap-8 md:pl-5 ${
              band.featured ? "border-l-accent" : "border-l-transparent"
            }`}
          >
            <div>
              <p className="mono-label tnum text-ink-subtle">{band.timeline}</p>
              <h2 className="mt-2 text-lg font-semibold text-ink">{band.name}</h2>
              <p className="tnum mt-1 text-2xl font-semibold text-accent">{band.price}</p>
              {band.priceNote && <p className="mt-1 text-xs text-ink-subtle">{band.priceNote}</p>}
            </div>
            <div>
              <p className="text-sm leading-relaxed text-ink-muted">{band.summary}</p>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-ink-muted">
                {band.included.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <Button href={band.cta.href} variant={band.featured ? "primary" : "ghost"} className="mt-4">
                {band.cta.label}
              </Button>
            </div>
          </article>
        ))}
      </div>

      <section className="section-band section-band--left mt-12 pt-6">
        <SectionHeading eyebrow={pricingDeRisk.kicker} title={pricingDeRisk.heading} />
        <div className="mt-6 border-t border-line">
          {pricingDeRisk.items.map((item) => (
            <article key={item.title} className="spec-row grid gap-1.5 py-4 md:grid-cols-[14rem_1fr] md:gap-6">
              <h3 className="text-base font-semibold text-ink">{item.title}</h3>
              <p className="text-sm leading-relaxed text-ink-muted">{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-band section-band--left mt-12 pt-6">
        <p className="mono-label text-accent">{pricingComparison.kicker}</p>
        <div className="margin-note mt-3">
          <h2 className="text-xl font-semibold text-ink">{pricingComparison.heading}</h2>
          <div className="mt-3 space-y-3">
            {pricingComparison.body.map((line) => (
              <p key={line} className="text-sm leading-relaxed text-ink-muted">
                {line}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="section-band section-band--left mt-12 pt-6">
        <h2 className="text-2xl font-semibold tracking-[-0.02em] text-ink">FAQ</h2>
        <div className="mt-3 border-t border-line">
          {pricingFaq.map((item) => (
            <FaqItem key={item.q} q={item.q} a={item.a} />
          ))}
        </div>
      </section>

      <section className="section-band section-band--right mt-12 pt-6">
        <div className="rounded-[var(--radius-panel)] border border-line-strong bg-panel p-5">
          <h2 className="text-xl font-semibold text-ink">{pricingCta.heading}</h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">{pricingCta.body}</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Button href={pricingCta.primaryCta.href}>{pricingCta.primaryCta.label}</Button>
            <Button href={pricingCta.secondaryCta.href} variant="ghost">
              {pricingCta.secondaryCta.label}
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
