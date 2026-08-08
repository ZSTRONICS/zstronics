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
import { Eyebrow } from "@/components/ui/Eyebrow";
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
    <div className="mx-auto max-w-[1320px] px-6 py-16 lg:px-10 lg:py-20 3xl:max-w-[1500px]">
      <SectionHeading as="h1" eyebrow={processHero.kicker} title={processHero.h1} lede={processHero.sub} />

      <section className="mt-12 grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
        <AbstractScene variant="process" figNumber="01" figLabel="process · execution lifecycle" />
        <div>
          <p className="label text-muted">Process control map</p>
          <h2 className="mt-3 text-lg font-bold text-ink">Execution visibility by phase</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-ink-soft">
            <li>phase-by-phase deliverable checkpoints</li>
            <li>owner assignment and approval path clarity</li>
            <li>rollback and go-live criteria defined up front</li>
          </ul>
        </div>
      </section>

      <section className="mt-12">
        <InfographicRail
          items={[
            { label: "Phase 1", value: "Audit", detail: "map and prioritize", icon: "chart" },
            { label: "Phase 2", value: "Blueprint", detail: "scope and controls", icon: "flow" },
            { label: "Phase 3", value: "Build", detail: "ship to production", icon: "spark" },
            { label: "Phase 4", value: "Evolve", detail: "monitor and patch", icon: "shield" },
          ]}
        />
      </section>

      <div className="mt-14 border-t border-ink">
        {processSteps.map((step) => (
          <article key={step.id} className="spec-row grid gap-4 py-10 md:grid-cols-[16rem_1fr] md:gap-10">
            <div>
              <p className="label tnum text-ink">{step.index}</p>
              <p className="label tnum mt-2 text-muted">{step.week}</p>
            </div>
            <div>
              <h3 className="text-h2 font-bold tracking-h2 text-ink">{step.name}</h3>
              <p className="mt-2 font-medium text-ink">{step.headline}</p>
              <p className="mt-4 leading-relaxed text-ink-soft">{step.description}</p>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-ink-soft">
                {step.deliverables.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              {step.note && <p className="mt-3 text-sm leading-relaxed text-muted">{step.note}</p>}
            </div>
          </article>
        ))}
      </div>

      <section className="rule-t mt-16 pt-10">
        <Eyebrow>{processGuarantee.kicker}</Eyebrow>
        <div className="margin-note mt-5">
          <h2 className="text-h2 font-bold tracking-h2 text-ink">{processGuarantee.heading}</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-ink-soft">
            {processGuarantee.terms.map((term) => (
              <li key={term}>{term}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="rule-t mt-16 pt-10">
        <SectionHeading eyebrow={processCannotFix.kicker} title={processCannotFix.heading} lede={processCannotFix.intro} />
        <div className="margin-note mt-8 space-y-5">
          {processCannotFix.items.map((item) => (
            <div key={item.title}>
              <p className="font-medium text-ink">{item.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-ink-soft">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="rule-t mt-16 pt-10">
        <Eyebrow>{carePlan.kicker}</Eyebrow>
        <div className="margin-note mt-5">
          <h2 className="text-h2 font-bold tracking-h2 text-ink">{carePlan.heading}</h2>
          <div className="mt-4 space-y-3">
            {carePlan.body.map((line) => (
              <p key={line} className="text-sm leading-relaxed text-ink-soft">
                {line}
              </p>
            ))}
          </div>
          <p className="tnum mt-3 text-sm font-medium text-ink">{carePlan.priceLine}</p>
        </div>
      </section>

      <section className="rule-t mt-16 pt-10">
        <div className="rule-frame bg-ground p-6 sm:p-10">
          <h2 className="text-h2 font-bold tracking-h2 text-ink">{processCta.heading}</h2>
          <p className="mt-4 max-w-[60ch] leading-relaxed text-ink-soft">{processCta.body}</p>
          <div className="mt-8 flex flex-wrap gap-3">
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
