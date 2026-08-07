import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo/meta";
import { processMeta, processHero, processSteps, processGuarantee, processCannotFix, processCta } from "@/content/process";
import { AbstractScene } from "@/components/ui/AbstractScene";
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

      <section className="mt-5">
        <AbstractScene variant="process" compact />
        <p className="fig-label mt-2">
          FIG. <b>01</b> — process · execution lifecycle
        </p>
      </section>

      <section className="mt-5">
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

      <div className="mt-6 border-t border-line-strong">
        {processSteps.map((step) => (
          <article key={step.id} className="spec-row py-5">
            <p className="mono-label tnum text-accent">
              {step.index} · {step.week}
            </p>
            <h2 className="mt-2 text-base font-semibold text-ink">{step.name}</h2>
            <p className="mt-1.5 font-medium text-ink">{step.headline}</p>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">{step.description}</p>
            <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-sm text-ink-muted">
              {step.deliverables.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            {step.note && <p className="mt-2 text-sm leading-relaxed text-ink-subtle">{step.note}</p>}
          </article>
        ))}
      </div>

      <section className="section-band section-band--left mt-8 pt-5">
        <p className="mono-label text-accent">{processGuarantee.kicker}</p>
        <div className="margin-note mt-3">
          <h2 className="text-base font-semibold text-ink">{processGuarantee.heading}</h2>
          <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-ink-muted">
            {processGuarantee.terms.slice(0, 3).map((term) => (
              <li key={term}>{term}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-band section-band--left mt-8 pt-5">
        <SectionHeading eyebrow={processCannotFix.kicker} title={processCannotFix.heading} lede={processCannotFix.intro} />
        <div className="margin-note mt-4 space-y-3">
          {processCannotFix.items.slice(0, 2).map((item) => (
            <div key={item.title}>
              <p className="text-sm font-medium text-ink">{item.title}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="hairline-t mt-6 space-y-2 pt-5">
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
