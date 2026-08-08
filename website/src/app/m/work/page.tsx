import type { Metadata } from "next";
import Link from "next/link";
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
    <div>
      <section className="px-4 pb-8 pt-10">
        <SectionHeading as="h1" eyebrow={workIntro.kicker} title={workIntro.h1} lede={workIntro.body} />
        <div className="mt-8">
          <AbstractScene
            variant="work"
            compact
            figNumber="01"
            figLabel="work · proof system"
          />
        </div>
        <div className="empty-state mt-8">
          <p>{workEmptyState}</p>
        </div>
      </section>

      {/* the demos are already dark inside .screen-frame, so an ink page
          ground around them is the one section that costs nothing */}
      <section className="ink-band rule-t px-4 py-10">
        {/* the demo draws its own frame — no card around it */}
        <div className="space-y-12">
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
              {/* Button's ghost variant fills ground-alt on hover while text-ink
                  remaps to ground inside .ink-band — white on light-grey. A plain
                  link, coloured for this ground explicitly, avoids that clash. */}
              <Link
                href={card.href}
                className="mt-5 flex min-h-11 w-full items-center gap-2 border border-ground/30 px-5 text-[0.9375rem] font-medium text-ground transition-colors duration-200 ease-[var(--ease-brand)] hover:border-brand-light hover:text-brand-light active:text-brand-light focus-visible:outline-2 focus-visible:outline-brand focus-visible:outline-offset-2"
              >
                {card.linkLabel}
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* deliverables: stepped onto ground-alt to keep the rhythm moving */}
      <section className="bg-ground-alt rule-t px-4 py-10">
        <SectionHeading
          eyebrow={workDeliverables.kicker}
          title={workDeliverables.heading}
          lede={workDeliverables.intro}
        />
        <div className="mt-6 hairline-t">
          {workDeliverables.items.map((item, idx) => (
            <article key={item.title} className="spec-row py-4">
              <h3 className="flex items-center gap-2.5 text-sm font-semibold text-ink">
                <span aria-hidden className={`size-2.5 shrink-0 ${idx === 0 ? "bg-brand" : "bg-ink"}`} />
                {item.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* close: the brand pack's full-bleed Signal Blue band */}
      <section className="brand-band rule-t px-4 py-10">
        <h2 className="text-[2.125rem] font-extrabold leading-none tracking-display text-ground">
          {workCta.heading}
        </h2>
        <p className="mt-5 leading-relaxed text-ground/85">{workCta.body}</p>
        <Button href={workCta.primaryCta.href} variant="on-brand" className="mt-8 min-h-11 w-full">
          {workCta.primaryCta.label}
        </Button>
      </section>
    </div>
  );
}
