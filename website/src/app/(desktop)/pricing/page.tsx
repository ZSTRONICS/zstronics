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
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FaqItem } from "@/components/ui/FaqItem";
import { InfographicRail } from "@/components/ui/InfographicRail";

export const metadata: Metadata = buildMetadata({
  title: pricingMeta.title,
  description: pricingMeta.description,
  path: "/pricing",
});

/** Shared page-band shell: the 40px gutter and 64px rhythm the brand specifies. */
const BAND = "mx-auto max-w-[1320px] px-6 lg:px-10 3xl:max-w-[1500px]";

export default function PricingPage() {
  return (
    <div>
      {/* ── hero ─────────────────────────────────────────────────────────── */}
      <section className={`${BAND} pb-12 pt-16 lg:pt-20`}>
        <SectionHeading as="h1" eyebrow={pricingHero.kicker} title={pricingHero.h1} lede={pricingHero.sub} />

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <AbstractScene variant="pricing" figNumber="01" figLabel="pricing · commercial architecture" />
          <div>
            <p className="label text-muted">Pricing intent</p>
            <h2 className="mt-3 text-lg font-bold text-ink">Commercial clarity before implementation</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-ink-soft">
              <li>fixed quote with acceptance criteria</li>
              <li>scope boundary and change-control visibility</li>
              <li>runtime and handover obligations documented</li>
            </ul>
          </div>
        </div>

        <div className="mt-12">
          <InfographicRail
            items={[
              { label: "Entry band", value: "$2k–$6k", detail: "single workflow", icon: "chart" },
              { label: "Audit", value: "$950", detail: "credited to build", icon: "check" },
              { label: "Delivery", value: "30 days", detail: "first production rollout", icon: "clock" },
              { label: "Runtime", value: "$40–$180/mo", detail: "typical tool fees", icon: "stack" },
            ]}
          />
        </div>
      </section>

      {/* ── pricing bands: the commercial core, stepped onto ground-alt ──── */}
      <section className="bg-ground-alt rule-t">
        <div className={`${BAND} py-16`}>
          <div className="border-t border-ink">
            {pricingBands.map((band) => (
              <article
                key={band.id}
                className={`spec-row grid gap-4 border-l-2 py-10 pl-6 md:grid-cols-[16rem_1fr] md:gap-10 ${
                  band.featured ? "border-l-brand" : "border-l-transparent"
                }`}
              >
                <div>
                  <p className="label tnum text-muted">{band.timeline}</p>
                  <h3 className="mt-3 text-lg font-bold text-ink">{band.name}</h3>
                  {/* favourable figure: the recommended starting band prices in Signal Blue */}
                  <p
                    className={`tnum mt-2 text-kpi font-bold tracking-h1 ${
                      band.featured ? "text-brand" : "text-ink"
                    }`}
                  >
                    {band.price}
                  </p>
                  {band.priceNote && <p className="mt-2 text-xs text-muted">{band.priceNote}</p>}
                </div>
                <div>
                  <p className="leading-relaxed text-ink-soft">{band.summary}</p>
                  <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-ink-soft">
                    {band.included.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <Button href={band.cta.href} variant={band.featured ? "primary" : "ghost"} className="mt-6">
                    {band.cta.label}
                  </Button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── de-risk: the strongest trust block, put on ink so it reads as a
             deliberate commitment rather than another content row ────────── */}
      <section className="ink-band rule-t">
        <div className={`${BAND} py-16`}>
          <SectionHeading eyebrow={pricingDeRisk.kicker} title={pricingDeRisk.heading} />
          <div className="mt-8 hairline-t">
            {pricingDeRisk.items.map((item, idx) => (
              <article key={item.title} className="spec-row grid gap-1.5 py-4 md:grid-cols-[14rem_1fr] md:gap-6">
                <h3 className="flex items-center gap-2.5 text-base font-semibold text-ink">
                  <span aria-hidden className={`size-2.5 shrink-0 ${idx === 0 ? "bg-brand-light" : "bg-ground"}`} />
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-ink-soft">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={`rule-t ${BAND} py-16`}>
        <Eyebrow>{pricingComparison.kicker}</Eyebrow>
        <div className="margin-note mt-5">
          <h2 className="text-h2 font-bold tracking-h2 text-ink">{pricingComparison.heading}</h2>
          <div className="mt-4 space-y-3">
            {pricingComparison.body.map((line) => (
              <p key={line} className="text-sm leading-relaxed text-ink-soft">
                {line}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className={`rule-t ${BAND} py-16`}>
        <h2 className="text-h2 font-bold tracking-h2 text-ink">FAQ</h2>
        <div className="mt-6 border-t border-line">
          {pricingFaq.map((item) => (
            <FaqItem key={item.q} q={item.q} a={item.a} />
          ))}
        </div>
      </section>

      {/* ── close: the brand pack's full-bleed Signal Blue band ──────────── */}
      <section className="brand-band rule-t">
        <div className={`${BAND} flex flex-col gap-10 py-16 lg:flex-row lg:items-end lg:justify-between`}>
          <div className="max-w-2xl">
            <h2 className="text-[2.125rem] font-extrabold tracking-display text-ground lg:text-h1">
              {pricingCta.heading}
            </h2>
            <p className="mt-5 max-w-[46ch] leading-relaxed text-ground/85">{pricingCta.body}</p>
          </div>
          <Button href={pricingCta.primaryCta.href} variant="on-brand" className="shrink-0">
            {pricingCta.primaryCta.label}
          </Button>
        </div>
      </section>
    </div>
  );
}
