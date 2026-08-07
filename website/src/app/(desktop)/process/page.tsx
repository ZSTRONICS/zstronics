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
        <div>
          <AbstractScene variant="process" />
          <p className="fig-label mt-2.5">
            FIG. <b>01</b> — process · execution lifecycle
          </p>
        </div>
        <div>
          <p className="label text-brand">Process control map</p>
          <h2 className="mt-2 text-lg font-semibold text-ink">Execution visibility by phase</h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-ink-soft">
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

      <div className="mt-10 border-t border-ink">
        {processSteps.map((step) => (
          <article key={step.id} className="spec-row grid gap-2 py-6 md:grid-cols-[14rem_1fr] md:gap-8">
            <div>
              <p className="label tnum text-brand">{step.index}</p>
              <p className="label tnum mt-1.5 text-muted">{step.week}</p>
            </div>
            <div>
              <h2 className="text-xl font-semibold text-ink">{step.name}</h2>
              <p className="mt-1 font-medium text-ink">{step.headline}</p>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">{step.description}</p>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-ink-soft">
                {step.deliverables.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              {step.note && <p className="mt-3 text-sm leading-relaxed text-muted">{step.note}</p>}
            </div>
          </article>
        ))}
      </div>

      <section className="rule-t  mt-12 pt-6">
        <p className="label text-brand">{processGuarantee.kicker}</p>
        <div className="margin-note mt-3">
          <h2 className="text-xl font-semibold text-ink">{processGuarantee.heading}</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-ink-soft">
            {processGuarantee.terms.map((term) => (
              <li key={term}>{term}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="rule-t  mt-12 pt-6">
        <SectionHeading eyebrow={processCannotFix.kicker} title={processCannotFix.heading} lede={processCannotFix.intro} />
        <div className="margin-note mt-5 space-y-4">
          {processCannotFix.items.map((item) => (
            <div key={item.title}>
              <p className="font-medium text-ink">{item.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-ink-soft">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="rule-t  mt-12 pt-6">
        <p className="label text-brand">{carePlan.kicker}</p>
        <div className="margin-note mt-3">
          <h2 className="text-xl font-semibold text-ink">{carePlan.heading}</h2>
          <div className="mt-3 space-y-3">
            {carePlan.body.map((line) => (
              <p key={line} className="text-sm leading-relaxed text-ink-soft">
                {line}
              </p>
            ))}
          </div>
          <p className="tnum mt-3 text-sm font-medium text-ink">{carePlan.priceLine}</p>
        </div>
      </section>

      <section className="rule-t  mt-12 pt-6">
        <div className="border border-ink bg-ground-alt p-5">
          <h2 className="text-xl font-semibold text-ink">{processCta.heading}</h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">{processCta.body}</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Button href={processCta.primaryCta.href}>{processCta.primaryCta.label}</Button>
            <Button href={processCta.secondaryCta.href} variant="ghost">
              {processCta.secondaryCta.label}
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
