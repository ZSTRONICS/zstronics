import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo/meta";
import { pricingMeta, pricingHero, pricingBands, pricingDeRisk, pricingFaq, pricingCta } from "@/content/pricing";
import { AbstractScene } from "@/components/ui/AbstractScene";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { FaqItem } from "@/components/ui/FaqItem";
import { InfographicRail } from "@/components/ui/InfographicRail";

export const metadata: Metadata = buildMetadata({
  title: pricingMeta.title,
  description: pricingMeta.description,
  path: "/pricing",
});

export default function MobilePricingPage() {
  return (
    <div className="px-4 py-10">
      <SectionHeading as="h1" eyebrow={pricingHero.kicker} title={pricingHero.h1} lede={pricingHero.sub} />

      <section className="mt-5">
        <AbstractScene variant="pricing" compact />
        <p className="fig-label mt-2">
          FIG. <b>01</b> — pricing · commercial architecture
        </p>
      </section>

      <section className="mt-5">
        <InfographicRail
          compact
          items={[
            { label: "Entry", value: "$2k–$6k", icon: "chart" },
            { label: "Audit", value: "$950", icon: "check" },
            { label: "Delivery", value: "30 days", icon: "clock" },
            { label: "Runtime", value: "$40–$180/mo", icon: "stack" },
          ]}
        />
      </section>

      <div className="mt-6 border-t border-line-strong">
        {pricingBands.map((band) => (
          <article
            key={band.id}
            className={`spec-row border-l-2 py-5 pl-4 ${band.featured ? "border-l-accent" : "border-l-transparent"}`}
          >
            <p className="mono-label tnum text-ink-subtle">{band.timeline}</p>
            <h2 className="mt-2 text-base font-semibold text-ink">{band.name}</h2>
            <p className="tnum mt-1 text-xl font-semibold text-accent">{band.price}</p>
            {band.priceNote && <p className="mt-1 text-xs text-ink-subtle">{band.priceNote}</p>}
            <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">{band.summary}</p>
            <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-sm text-ink-muted">
              {band.included.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <Button
              href={band.cta.href}
              variant={band.featured ? "primary" : "ghost"}
              className="mt-3 min-h-11 w-full"
            >
              {band.cta.label}
            </Button>
          </article>
        ))}
      </div>

      <section className="section-band section-band--left mt-8 pt-5">
        <SectionHeading eyebrow={pricingDeRisk.kicker} title={pricingDeRisk.heading} />
        <div className="mt-4 border-t border-line">
          {pricingDeRisk.items.slice(0, 3).map((item) => (
            <article key={item.title} className="spec-row py-4">
              <h3 className="text-sm font-semibold text-ink">{item.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-band section-band--left mt-8 pt-5">
        <h2 className="text-xl font-semibold text-ink">FAQ</h2>
        <div className="mt-2 border-t border-line">
          {pricingFaq.slice(0, 3).map((item) => (
            <FaqItem key={item.q} q={item.q} a={item.a} />
          ))}
        </div>
      </section>

      <div className="hairline-t mt-6 space-y-2 pt-5">
        <Button href={pricingCta.primaryCta.href} className="min-h-11 w-full">
          {pricingCta.primaryCta.label}
        </Button>
        <Button href={pricingCta.secondaryCta.href} variant="ghost" className="min-h-11 w-full">
          {pricingCta.secondaryCta.label}
        </Button>
      </div>
    </div>
  );
}
