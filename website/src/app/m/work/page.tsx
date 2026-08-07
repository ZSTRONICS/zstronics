import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo/meta";
import { workMeta, workIntro, workEmptyState, workDemoCards, workDeliverables, workCta } from "@/content/work";
import { AbstractScene } from "@/components/ui/AbstractScene";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { ServiceAnimation } from "@/components/animations/registry";

export const metadata: Metadata = buildMetadata({
  title: workMeta.title,
  description: workMeta.description,
  path: "/work",
});

export default function MobileWorkPage() {
  return (
    <div className="px-4 py-10">
      <SectionHeading as="h1" eyebrow={workIntro.kicker} title={workIntro.h1} lede={workIntro.body} />
      <section className="mt-8">
        <AbstractScene
          variant="work"
          compact
          figNumber="01"
          figLabel="work · proof system"
        />
      </section>
      <div className="empty-state mt-8">
        <p>{workEmptyState}</p>
      </div>
      {/* the demo draws its own frame — no card around it */}
      <div className="mt-10 space-y-12">
        {workDemoCards.map((card, index) => (
          <article key={card.id}>
            <p className="label text-muted">{card.label}</p>
            <h2 className="mt-3 text-base font-bold text-ink">{card.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">{card.body}</p>
            <figure className="mt-5">
              <ServiceAnimation animation={card.id} variant="compact" className="w-full" />
              <figcaption className="fig-label mt-4">
                FIG. <b>{String(index + 2).padStart(2, "0")}</b> — {card.title}
              </figcaption>
            </figure>
            <Button href={card.href} variant="ghost" className="mt-5 min-h-11 w-full">
              {card.linkLabel}
            </Button>
          </article>
        ))}
      </div>

      <section className="rule-t mt-10 pt-8">
        <SectionHeading
          eyebrow={workDeliverables.kicker}
          title={workDeliverables.heading}
          lede={workDeliverables.intro}
        />
        <div className="mt-6 border-t border-line">
          {workDeliverables.items.map((item) => (
            <article key={item.title} className="spec-row py-4">
              <h3 className="text-sm font-semibold text-ink">{item.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="rule-t mt-10 pt-8">
        <div className="rule-frame bg-ground p-6">
          <h2 className="text-h2 font-bold tracking-h2 text-ink">{workCta.heading}</h2>
          <p className="mt-4 text-sm leading-relaxed text-ink-soft">{workCta.body}</p>
          <div className="mt-6 flex flex-col gap-2.5">
            <Button href={workCta.primaryCta.href} className="min-h-11 w-full">
              {workCta.primaryCta.label}
            </Button>
            <Button href={workCta.secondaryCta.href} variant="ghost" className="min-h-11 w-full">
              {workCta.secondaryCta.label}
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
