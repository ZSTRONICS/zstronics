import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo/meta";
import {
  workMeta,
  workIntro,
  workEmptyState,
  workDemoCards,
  workDeliverables,
  designPartnerOffer,
  workCta,
} from "@/content/work";
import { AbstractScene } from "@/components/ui/AbstractScene";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { ServiceAnimation } from "@/components/animations/registry";

export const metadata: Metadata = buildMetadata({
  title: workMeta.title,
  description: workMeta.description,
  path: "/work",
});

export default function WorkPage() {
  return (
    <div className="mx-auto max-w-[1320px] px-6 py-16 lg:px-10 lg:py-20 3xl:max-w-[1500px]">
      <SectionHeading as="h1" eyebrow={workIntro.kicker} title={workIntro.h1} lede={workIntro.body} />

      <section className="mt-12 grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
        <AbstractScene variant="work" figNumber="01" figLabel="work · proof system" />
        <div>
          <p className="label text-muted">Proof framework</p>
          <h2 className="mt-3 text-lg font-bold text-ink">Operational evidence over marketing claims</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-ink-soft">
            <li>live execution demos with system-level context</li>
            <li>sample deliverables tied to deployment flow</li>
            <li>handover artifacts and runtime accountability</li>
          </ul>
        </div>
      </section>

      <div className="empty-state mt-12">
        <p>{workEmptyState}</p>
      </div>

      {/* the demo IS the frame — each ServiceAnimation draws its own bordered
          panel, so the card that used to wrap it has been removed */}
      <div className="mt-14 grid gap-x-10 gap-y-14 lg:grid-cols-2">
        {workDemoCards.map((card, index) => (
          <article key={card.id}>
            <p className="label text-muted">{card.label}</p>
            <h2 className="mt-3 text-lg font-bold text-ink">{card.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">{card.body}</p>
            <figure className="mt-6">
              <ServiceAnimation animation={card.id} className="w-full" />
              <figcaption className="fig-label mt-4">
                FIG. <b>{String(index + 2).padStart(2, "0")}</b> — {card.title}
              </figcaption>
            </figure>
            <Button href={card.href} variant="ghost" className="mt-6">
              {card.linkLabel}
            </Button>
          </article>
        ))}
      </div>

      <section className="rule-t mt-16 pt-10">
        <SectionHeading
          eyebrow={workDeliverables.kicker}
          title={workDeliverables.heading}
          lede={workDeliverables.intro}
        />
        <div className="mt-8 border-t border-line">
          {workDeliverables.items.map((item) => (
            <article key={item.title} className="spec-row grid gap-1.5 py-4 md:grid-cols-[14rem_1fr] md:gap-6">
              <h3 className="text-base font-semibold text-ink">{item.title}</h3>
              <p className="text-sm leading-relaxed text-ink-soft">{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* an offer, not a form — a margin rule carries it without a second box
          stacked on the closing CTA frame below */}
      <section className="rule-t mt-16 pt-10">
        <Eyebrow>{designPartnerOffer.kicker}</Eyebrow>
        <div className="margin-note mt-5">
          <h2 className="text-h2 font-bold tracking-h2 text-ink">{designPartnerOffer.heading}</h2>
          <div className="mt-4 max-w-[60ch] space-y-3">
            {designPartnerOffer.body.map((line) => (
              <p key={line} className="text-sm leading-relaxed text-ink-soft">
                {line}
              </p>
            ))}
          </div>
          <Button href={designPartnerOffer.cta.href} variant="ghost" className="mt-6">
            {designPartnerOffer.cta.label}
          </Button>
        </div>
      </section>

      <section className="rule-t mt-16 pt-10">
        <div className="rule-frame bg-ground p-6 sm:p-10">
          <h2 className="text-h2 font-bold tracking-h2 text-ink">{workCta.heading}</h2>
          <p className="mt-4 max-w-[60ch] leading-relaxed text-ink-soft">{workCta.body}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={workCta.primaryCta.href}>{workCta.primaryCta.label}</Button>
            <Button href={workCta.secondaryCta.href} variant="ghost">
              {workCta.secondaryCta.label}
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
