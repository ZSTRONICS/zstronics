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
        <AbstractScene variant="work" />
        <div className="rounded-[var(--radius-panel)] border border-line bg-surface p-5">
          <p className="mono-label text-accent">Proof framework</p>
          <h2 className="mt-2 text-lg font-semibold text-ink">Operational evidence over marketing claims</h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-ink-muted">
            <li>live execution demos with system-level context</li>
            <li>sample deliverables tied to deployment flow</li>
            <li>handover artifacts and runtime accountability</li>
          </ul>
        </div>
      </section>

      <p className="mt-8 rounded-[var(--radius-panel)] border border-warn/40 bg-warn/10 px-4 py-3 text-sm leading-relaxed text-ink">
        {workEmptyState}
      </p>

      <div className="mt-10 grid gap-5 lg:grid-cols-2">
        {workDemoCards.map((card) => (
          <article key={card.id} className="rounded-[var(--radius-panel)] border border-line-strong bg-surface p-4">
            <p className="mono-label text-accent">{card.label}</p>
            <h2 className="mt-2 text-lg font-semibold text-ink">{card.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">{card.body}</p>
            <div className="mt-4">
              <ServiceAnimation animation={card.id} className="w-full" />
            </div>
            <Button href={card.href} variant="ghost" className="mt-4">
              {card.linkLabel}
            </Button>
          </article>
        ))}
      </div>

      <section className="mt-12">
        <SectionHeading
          eyebrow={workDeliverables.kicker}
          title={workDeliverables.heading}
          lede={workDeliverables.intro}
        />
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {workDeliverables.items.map((item) => (
            <article key={item.title} className="rounded-[var(--radius-panel)] border border-line bg-surface p-4">
              <h3 className="text-base font-semibold text-ink">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-12 rounded-[var(--radius-panel)] border border-line-strong bg-raised p-5">
        <p className="mono-label text-accent">{designPartnerOffer.kicker}</p>
        <h2 className="mt-2 text-xl font-semibold text-ink">{designPartnerOffer.heading}</h2>
        <div className="mt-3 space-y-3">
          {designPartnerOffer.body.map((line) => (
            <p key={line} className="text-sm leading-relaxed text-ink-muted">
              {line}
            </p>
          ))}
        </div>
        <Button href={designPartnerOffer.cta.href} className="mt-4">
          {designPartnerOffer.cta.label}
        </Button>
      </section>

      <section className="mt-12 rounded-[var(--radius-panel)] border border-line-strong bg-panel p-5">
        <h2 className="text-xl font-semibold text-ink">{workCta.heading}</h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-muted">{workCta.body}</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Button href={workCta.primaryCta.href}>{workCta.primaryCta.label}</Button>
          <Button href={workCta.secondaryCta.href} variant="ghost">
            {workCta.secondaryCta.label}
          </Button>
        </div>
      </section>
    </div>
  );
}
