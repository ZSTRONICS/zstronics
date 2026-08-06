import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo/meta";
import {
  processMeta,
  processHero,
  processSteps,
  processGuarantee,
  processCannotFix,
  carePlan,
  processCta,
} from "@/content/process";
import { AbstractScene } from "@/components/ui/AbstractScene";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { InfographicRail } from "@/components/ui/InfographicRail";

export const metadata: Metadata = buildMetadata({
  title: processMeta.title,
  description: processMeta.description,
  path: "/process",
});

export default function ProcessPage() {
  return (
    <div className="mx-auto max-w-[1320px] px-6 py-16 3xl:max-w-[1500px]">
      <SectionHeading as="h1" eyebrow={processHero.kicker} title={processHero.h1} lede={processHero.sub} />

      <section className="mt-8 grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
        <AbstractScene variant="process" />
        <div className="rounded-[var(--radius-panel)] border border-line bg-surface p-5">
          <p className="mono-label text-accent">Process control map</p>
          <h2 className="mt-2 text-lg font-semibold text-ink">Execution visibility by phase</h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-ink-muted">
            <li>phase-by-phase deliverable checkpoints</li>
            <li>owner assignment and approval path clarity</li>
            <li>rollback and go-live criteria defined up front</li>
          </ul>
        </div>
      </section>

      <section className="mt-8">
        <InfographicRail
          items={[
            { label: "Phase 1", value: "Audit", detail: "map and prioritize", icon: "chart" },
            { label: "Phase 2", value: "Blueprint", detail: "scope and controls", icon: "flow" },
            { label: "Phase 3", value: "Build", detail: "ship to production", icon: "spark" },
            { label: "Phase 4", value: "Evolve", detail: "monitor and patch", icon: "shield" },
          ]}
        />
      </section>

      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {processSteps.map((step) => (
          <article key={step.id} className="rounded-[var(--radius-panel)] border border-line-strong bg-surface p-5">
            <p className="mono-label text-accent">{step.index} · {step.week}</p>
            <h2 className="mt-2 text-xl font-semibold text-ink">{step.name}</h2>
            <p className="mt-2 font-medium text-ink">{step.headline}</p>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">{step.description}</p>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-ink-muted">
              {step.deliverables.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            {step.note && <p className="mt-3 text-sm leading-relaxed text-ink-subtle">{step.note}</p>}
          </article>
        ))}
      </div>

      <section className="mt-12 rounded-[var(--radius-panel)] border border-line-strong bg-raised p-5">
        <p className="mono-label text-accent">{processGuarantee.kicker}</p>
        <h2 className="mt-2 text-xl font-semibold text-ink">{processGuarantee.heading}</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-ink-muted">
          {processGuarantee.terms.map((term) => (
            <li key={term}>{term}</li>
          ))}
        </ul>
      </section>

      <section className="mt-12">
        <SectionHeading eyebrow={processCannotFix.kicker} title={processCannotFix.heading} lede={processCannotFix.intro} />
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {processCannotFix.items.map((item) => (
            <article key={item.title} className="rounded-[var(--radius-panel)] border border-line bg-surface p-4">
              <h3 className="text-base font-semibold text-ink">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-12 rounded-[var(--radius-panel)] border border-line bg-surface p-5">
        <p className="mono-label text-accent">{carePlan.kicker}</p>
        <h2 className="mt-2 text-xl font-semibold text-ink">{carePlan.heading}</h2>
        <div className="mt-3 space-y-3">
          {carePlan.body.map((line) => (
            <p key={line} className="text-sm leading-relaxed text-ink-muted">
              {line}
            </p>
          ))}
        </div>
        <p className="mt-3 text-sm font-medium text-ink">{carePlan.priceLine}</p>
      </section>

      <section className="mt-12 rounded-[var(--radius-panel)] border border-line-strong bg-panel p-5">
        <h2 className="text-xl font-semibold text-ink">{processCta.heading}</h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-muted">{processCta.body}</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Button href={processCta.primaryCta.href}>{processCta.primaryCta.label}</Button>
          <Button href={processCta.secondaryCta.href} variant="ghost">
            {processCta.secondaryCta.label}
          </Button>
        </div>
      </section>
    </div>
  );
}
