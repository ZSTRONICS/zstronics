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
    <div className="px-4 py-10">
      <SectionHeading as="h1" eyebrow={processHero.kicker} title={processHero.h1} lede={processHero.sub} />

      <section className="mt-8">
        <AbstractScene
          variant="process"
          compact
          figNumber="01"
          figLabel="process · execution lifecycle"
        />
      </section>

      <section className="mt-8">
        <InfographicRail
          compact
          items={[
            { label: "01", value: "Audit", icon: "chart" },
            { label: "02", value: "Blueprint", icon: "flow" },
            { label: "03", value: "Build", icon: "spark" },
            { label: "04", value: "Evolve", icon: "shield" },
          ]}
        />
      </section>

      <div className="mt-10 border-t border-ink">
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
      </div>

      <section className="rule-t mt-10 pt-8">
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

      <section className="rule-t mt-10 pt-8">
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

      <div className="hairline-t mt-10 space-y-2.5 pt-8">
        <Button href={processCta.primaryCta.href} className="min-h-11 w-full">
          {processCta.primaryCta.label}
        </Button>
        <Button href={processCta.secondaryCta.href} variant="ghost" className="min-h-11 w-full">
          {processCta.secondaryCta.label}
        </Button>
      </div>
    </div>
  );
}
