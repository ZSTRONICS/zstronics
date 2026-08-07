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
      <section className="mt-5">
        <AbstractScene variant="work" compact />
      </section>
      <p className="mt-5 border border-ink/40 bg-ground-alt/10 px-4 py-3 text-sm leading-relaxed text-ink">
        {workEmptyState}
      </p>
      <div className="mt-6 space-y-4">
        {workDemoCards.map((card) => (
          <article key={card.id} className="border border-ink bg-ground p-4">
            <p className="label text-brand">{card.label}</p>
            <h2 className="mt-2 text-base font-semibold text-ink">{card.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">{card.body}</p>
            <div className="mt-3">
              <ServiceAnimation animation={card.id} variant="compact" className="w-full" />
            </div>
            <Button href={card.href} variant="ghost" className="mt-3 w-full min-h-11">
              {card.linkLabel}
            </Button>
          </article>
        ))}
      </div>

      <section className="mt-8">
        <SectionHeading
          eyebrow={workDeliverables.kicker}
          title={workDeliverables.heading}
          lede={workDeliverables.intro}
        />
        <div className="mt-3 space-y-2.5">
          {workDeliverables.items.map((item) => (
            <article key={item.title} className="border border-line bg-ground p-4">
              <h3 className="text-sm font-semibold text-ink">{item.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-8 border border-ink bg-ground-alt p-4">
        <h2 className="text-lg font-semibold text-ink">{workCta.heading}</h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">{workCta.body}</p>
        <div className="mt-4 flex flex-col gap-2">
          <Button href={workCta.primaryCta.href} className="min-h-11 w-full">
            {workCta.primaryCta.label}
          </Button>
          <Button href={workCta.secondaryCta.href} variant="ghost" className="min-h-11 w-full">
            {workCta.secondaryCta.label}
          </Button>
        </div>
      </section>
    </div>
  );
}
