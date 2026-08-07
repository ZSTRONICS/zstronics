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
    <div className="mx-auto max-w-[1320px] px-6 py-16 3xl:max-w-[1500px]">
      <SectionHeading as="h1" eyebrow={workIntro.kicker} title={workIntro.h1} lede={workIntro.body} />

      <section className="mt-8 grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <AbstractScene variant="work" />
          <p className="fig-label mt-2.5">
            FIG. <b>01</b> — work · proof system
          </p>
        </div>
        <div>
          <p className="label text-brand">Proof framework</p>
          <h2 className="mt-2 text-lg font-semibold text-ink">Operational evidence over marketing claims</h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-ink-soft">
            <li>live execution demos with system-level context</li>
            <li>sample deliverables tied to deployment flow</li>
            <li>handover artifacts and runtime accountability</li>
          </ul>
        </div>
      </section>

      <div className="empty-state mt-8">
        <p>{workEmptyState}</p>
      </div>

      <div className="mt-10 grid gap-5 lg:grid-cols-2">
        {workDemoCards.map((card, index) => (
          <article key={card.id} className="border border-ink bg-ground p-4">
            <p className="label text-brand">{card.label}</p>
            <h2 className="mt-2 text-lg font-semibold text-ink">{card.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">{card.body}</p>
            <figure className="mt-4">
              <ServiceAnimation animation={card.id} className="w-full" />
              <figcaption className="fig-label mt-2.5">
                FIG. <b>{String(index + 2).padStart(2, "0")}</b> — {card.title}
              </figcaption>
            </figure>
            <Button href={card.href} variant="ghost" className="mt-4">
              {card.linkLabel}
            </Button>
          </article>
        ))}
      </div>

      <section className="rule-t mt-12 pt-6">
        <SectionHeading
          eyebrow={workDeliverables.kicker}
          title={workDeliverables.heading}
          lede={workDeliverables.intro}
        />
        <div className="mt-6 border-t border-line">
          {workDeliverables.items.map((item) => (
            <article key={item.title} className="spec-row grid gap-1.5 py-4 md:grid-cols-[14rem_1fr] md:gap-6">
              <h3 className="text-base font-semibold text-ink">{item.title}</h3>
              <p className="text-sm leading-relaxed text-ink-soft">{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="rule-t mt-12 pt-6">
        <div className="border border-ink bg-ground-alt p-5">
          <p className="label text-brand">{designPartnerOffer.kicker}</p>
          <h2 className="mt-2 text-xl font-semibold text-ink">{designPartnerOffer.heading}</h2>
          <div className="mt-3 space-y-3">
            {designPartnerOffer.body.map((line) => (
              <p key={line} className="text-sm leading-relaxed text-ink-soft">
                {line}
              </p>
            ))}
          </div>
          <Button href={designPartnerOffer.cta.href} className="mt-4">
            {designPartnerOffer.cta.label}
          </Button>
        </div>
      </section>

      <section className="rule-t mt-12 pt-6">
        <div className="border border-ink bg-ground-alt p-5">
          <h2 className="text-xl font-semibold text-ink">{workCta.heading}</h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">{workCta.body}</p>
          <div className="mt-4 flex flex-wrap gap-3">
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
