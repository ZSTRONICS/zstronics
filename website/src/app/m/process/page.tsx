import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo/meta";
import { processMeta, processHero, processSteps, processGuarantee, processCannotFix, processCta } from "@/content/process";
import { AbstractScene } from "@/components/ui/AbstractScene";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { InfographicRail } from "@/components/ui/InfographicRail";

export const metadata: Metadata = buildMetadata({
  title: processMeta.title,
  description: processMeta.description,
  path: "/process",
});

export default function MobileProcessPage() {
  return (
    <div>
      <section className="px-4 pb-8 pt-10">
        <SectionHeading as="h1" eyebrow={processHero.kicker} title={processHero.h1} lede={processHero.sub} />

        <div className="mt-8">
          <AbstractScene
            variant="process"
            compact
            figNumber="01"
            figLabel="process · execution lifecycle"
          />
        </div>

        <div className="mt-8">
          <InfographicRail
            compact
            items={[
              { label: "01", value: "Audit", icon: "chart" },
              { label: "02", value: "Blueprint", icon: "flow" },
              { label: "03", value: "Build", icon: "spark" },
              { label: "04", value: "Evolve", icon: "shield" },
            ]}
          />
        </div>
      </section>

      {/* the phase sequence: the page's spine, put on ink */}
      <section className="ink-band rule-t px-4 py-10">
        <h2 className="sr-only">Process steps</h2>
        {processSteps.map((step) => (
          <article key={step.id} className="spec-row py-8">
            <p className="label tnum text-muted">
              {step.index} · {step.week}
            </p>
            <h3 className="mt-3 text-h2 font-bold tracking-h2 text-ink">{step.name}</h3>
            <p className="mt-2 font-medium text-ink">{step.headline}</p>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">{step.description}</p>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-ink-soft">
              {step.deliverables.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            {step.note && <p className="mt-2 text-sm leading-relaxed text-muted">{step.note}</p>}
          </article>
        ))}
      </section>

      {/* guarantee: stepped onto ground-alt to keep the rhythm moving */}
      <section className="bg-ground-alt rule-t px-4 py-10">
        <Eyebrow>{processGuarantee.kicker}</Eyebrow>
        <div className="margin-note mt-5">
          <h2 className="text-base font-bold text-ink">{processGuarantee.heading}</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-ink-soft">
            {processGuarantee.terms.slice(0, 3).map((term) => (
              <li key={term}>{term}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="rule-t px-4 py-10">
        <SectionHeading eyebrow={processCannotFix.kicker} title={processCannotFix.heading} lede={processCannotFix.intro} />
        <div className="margin-note mt-6 space-y-4">
          {processCannotFix.items.slice(0, 2).map((item) => (
            <div key={item.title}>
              <p className="text-sm font-medium text-ink">{item.title}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* close: the brand pack's full-bleed Signal Blue band */}
      <section className="brand-band rule-t px-4 py-10">
        <h2 className="text-[2.125rem] font-extrabold leading-none tracking-display text-ground">
          {processCta.heading}
        </h2>
        <p className="mt-5 leading-relaxed text-ground/85">{processCta.body}</p>
        <Button href={processCta.primaryCta.href} variant="on-brand" className="mt-8 min-h-11 w-full">
          {processCta.primaryCta.label}
        </Button>
      </section>
    </div>
  );
}
