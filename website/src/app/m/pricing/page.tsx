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

      <section className="mt-8">
        <AbstractScene
          variant="pricing"
          compact
          figNumber="01"
          figLabel="pricing · commercial architecture"
        />
      </section>

      <section className="mt-8">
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

      <div className="mt-10 border-t border-ink">
        <h2 className="sr-only">Pricing bands</h2>
        {pricingBands.map((band) => (
          <article
            key={band.id}
            className={`spec-row border-l-2 py-8 pl-6 ${band.featured ? "border-l-brand" : "border-l-transparent"}`}
          >
            <p className="label tnum text-muted">{band.timeline}</p>
            <h3 className="mt-3 text-base font-bold text-ink">{band.name}</h3>
            <p className="tnum mt-2 text-2xl font-bold tracking-h1 text-ink">{band.price}</p>
            {band.priceNote && <p className="mt-2 text-xs text-muted">{band.priceNote}</p>}
            <p className="mt-4 text-sm leading-relaxed text-ink-soft">{band.summary}</p>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-ink-soft">
              {band.included.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <Button
              href={band.cta.href}
              variant={band.featured ? "primary" : "ghost"}
              className="mt-5 min-h-11 w-full"
            >
              {band.cta.label}
            </Button>
          </article>
        ))}
      </div>

      <section className="rule-t mt-10 pt-8">
        <SectionHeading eyebrow={pricingDeRisk.kicker} title={pricingDeRisk.heading} />
        <div className="mt-6 border-t border-line">
          {pricingDeRisk.items.slice(0, 3).map((item) => (
            <article key={item.title} className="spec-row py-4">
              <h3 className="text-sm font-semibold text-ink">{item.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="rule-t mt-10 pt-8">
        <h2 className="text-h2 font-bold tracking-h2 text-ink">FAQ</h2>
        <div className="mt-5 border-t border-line">
          {pricingFaq.slice(0, 3).map((item) => (
            <FaqItem key={item.q} q={item.q} a={item.a} />
          ))}
        </div>
      </section>

      <div className="hairline-t mt-10 space-y-2.5 pt-8">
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
