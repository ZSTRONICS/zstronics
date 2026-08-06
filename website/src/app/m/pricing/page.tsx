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
      <div className="mt-6 space-y-3">
        {pricingBands.map((band) => (
          <article key={band.id} className="rounded-[var(--radius-panel)] border border-line-strong bg-surface p-4">
            <p className="mono-label text-ink-subtle">{band.timeline}</p>
            <h2 className="mt-2 text-base font-semibold text-ink">{band.name}</h2>
            <p className="tnum mt-1 text-xl font-semibold text-accent">{band.price}</p>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">{band.summary}</p>
          </article>
        ))}
      </div>

      <section className="mt-8">
        <SectionHeading eyebrow={pricingDeRisk.kicker} title={pricingDeRisk.heading} />
        <div className="mt-3 space-y-2.5">
          {pricingDeRisk.items.slice(0, 3).map((item) => (
            <article key={item.title} className="rounded-[var(--radius-panel)] border border-line bg-surface p-4">
              <h3 className="text-sm font-semibold text-ink">{item.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-semibold text-ink">FAQ</h2>
        <div className="mt-2 border-t border-line">
          {pricingFaq.slice(0, 3).map((item) => (
            <FaqItem key={item.q} q={item.q} a={item.a} />
          ))}
        </div>
      </section>

      <div className="mt-6 space-y-2">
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
