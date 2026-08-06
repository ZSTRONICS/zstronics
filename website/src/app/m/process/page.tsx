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
      <div className="mt-6 space-y-3">
        {processSteps.map((step) => (
          <article key={step.id} className="rounded-[var(--radius-panel)] border border-line-strong bg-surface p-4">
            <p className="mono-label text-accent">{step.index} · {step.week}</p>
            <h2 className="mt-2 text-base font-semibold text-ink">{step.name}</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">{step.headline}</p>
          </article>
        ))}
      </div>

      <section className="mt-8 rounded-[var(--radius-panel)] border border-line bg-surface p-4">
        <p className="mono-label text-accent">{processGuarantee.kicker}</p>
        <h2 className="mt-2 text-base font-semibold text-ink">{processGuarantee.heading}</h2>
        <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-ink-muted">
          {processGuarantee.terms.slice(0, 3).map((term) => (
            <li key={term}>{term}</li>
          ))}
        </ul>
      </section>

      <section className="mt-8">
        <SectionHeading eyebrow={processCannotFix.kicker} title={processCannotFix.heading} lede={processCannotFix.intro} />
        <div className="mt-3 space-y-2.5">
          {processCannotFix.items.slice(0, 2).map((item) => (
            <article key={item.title} className="rounded-[var(--radius-panel)] border border-line bg-surface p-4">
              <h3 className="text-sm font-semibold text-ink">{item.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <div className="mt-6 space-y-2">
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
