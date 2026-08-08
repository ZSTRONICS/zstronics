import type { Metadata } from "next";
import Link from "next/link";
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

/** Shared page-band shell: the 40px gutter and 64px rhythm the brand specifies. */
const BAND = "mx-auto max-w-[1320px] px-6 lg:px-10 3xl:max-w-[1500px]";

export default function WorkPage() {
  return (
    <div>
      {/* ── hero ─────────────────────────────────────────────────────────── */}
      <section className={`${BAND} pb-12 pt-16 lg:pt-20`}>
        <SectionHeading as="h1" eyebrow={workIntro.kicker} title={workIntro.h1} lede={workIntro.body} />

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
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
        </div>

        <div className="empty-state mt-12">
          <p>{workEmptyState}</p>
        </div>
      </section>

      {/* ── the demos are already dark inside .screen-frame, so an ink page
             ground around them is the one section that costs nothing ─────── */}
      <section className="ink-band rule-t">
        <div className={`${BAND} py-16`}>
          {/* the demo IS the frame — each ServiceAnimation draws its own bordered
              panel, so the card that used to wrap it has been removed */}
          <div className="grid gap-x-10 gap-y-14 lg:grid-cols-2">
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
                {/* Button's ghost variant fills ground-alt on hover while text-ink
                    remaps to ground inside .ink-band — white on light-grey. A plain
                    link, coloured for this ground explicitly, avoids that clash. */}
                <Link
                  href={card.href}
                  className="mt-6 inline-flex min-h-11 items-center gap-2 border border-ground/30 px-5 text-[0.9375rem] font-medium text-ground transition-colors duration-200 ease-[var(--ease-brand)] hover:border-brand-light hover:text-brand-light active:text-brand-light focus-visible:outline-2 focus-visible:outline-brand focus-visible:outline-offset-2"
                >
                  {card.linkLabel}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── deliverables: stepped onto ground-alt to keep the rhythm moving ── */}
      <section className="bg-ground-alt rule-t">
        <div className={`${BAND} py-16`}>
          <SectionHeading
            eyebrow={workDeliverables.kicker}
            title={workDeliverables.heading}
            lede={workDeliverables.intro}
          />
          <div className="mt-8 hairline-t">
            {workDeliverables.items.map((item, idx) => (
              <article key={item.title} className="spec-row grid gap-1.5 py-4 md:grid-cols-[14rem_1fr] md:gap-6">
                <h3 className="flex items-center gap-2.5 text-base font-semibold text-ink">
                  <span aria-hidden className={`size-2.5 shrink-0 ${idx === 0 ? "bg-brand" : "bg-ink"}`} />
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-ink-soft">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* an offer, not a form — a margin rule carries it without a second box
          stacked on the closing CTA band below */}
      <section className={`rule-t ${BAND} py-16`}>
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

      {/* ── close: the brand pack's full-bleed Signal Blue band ──────────── */}
      <section className="brand-band rule-t">
        <div className={`${BAND} flex flex-col gap-10 py-16 lg:flex-row lg:items-end lg:justify-between`}>
          <div className="max-w-2xl">
            <h2 className="text-[2.125rem] font-extrabold tracking-display text-ground lg:text-h1">
              {workCta.heading}
            </h2>
            <p className="mt-5 max-w-[46ch] leading-relaxed text-ground/85">{workCta.body}</p>
          </div>
          <Button href={workCta.primaryCta.href} variant="on-brand" className="shrink-0">
            {workCta.primaryCta.label}
          </Button>
        </div>
      </section>
    </div>
  );
}
