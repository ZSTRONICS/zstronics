import { AuditForm } from "@/components/forms/AuditForm";
import { ServiceAnimation } from "@/components/animations/registry";
import { FaqItem } from "@/components/ui/FaqItem";
import { Glyph } from "@/components/ui/Glyph";
import { InfographicRail } from "@/components/ui/InfographicRail";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { ServiceContent } from "@/content/services";
import { SERVICE_SLUGS } from "@/lib/leads/schema";

type ServiceSlug = (typeof SERVICE_SLUGS)[number];

export function ServiceDetail({
  service,
  compact = false,
}: {
  service: ServiceContent;
  compact?: boolean;
}) {
  const wrap = compact ? "px-4 py-12" : "px-6 py-16";
  const max = compact ? "max-w-5xl" : "max-w-[1320px] 3xl:max-w-[1500px]";

  return (
    <div className={`mx-auto ${max} ${wrap}`}>
      <SectionHeading
        as="h1"
        eyebrow={service.cluster.replace(/-/g, " ")}
        title={service.heroH1}
        lede={service.heroSub}
      />

      <figure className="mt-8">
        <ServiceAnimation
          animation={service.animation}
          variant={compact ? "compact" : "full"}
          className="w-full"
        />
        <figcaption className="fig-label mt-2.5">
          FIG. <b>01</b> — {service.name} · live demo
        </figcaption>
      </figure>

      <section className="mt-8">
        <InfographicRail
          compact={compact}
          items={[
            { label: "Build model", value: "Fixed scope", icon: "check" },
            { label: "Timeline", value: "2–8 weeks", icon: "clock" },
            { label: "Runtime", value: "Monitored", icon: "shield" },
            { label: "Handover", value: "Owned by your team", icon: "stack" },
          ]}
        />
      </section>

      <section className="mt-8">
        <h2 className="flex items-center gap-2 text-2xl font-semibold tracking-[-0.02em] text-ink">
          <Glyph name="spark" className="size-5 text-accent" />
          Delivery blueprint
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-muted">
          Visual summary of what this build includes from quote to handover.
        </p>
        <div className="mt-4">
          <InfographicRail
            compact={compact}
            emphasis="feature"
            items={[
              {
                label: "Scope",
                value: "Written",
                detail: "Deliverables and acceptance checks are fixed before build.",
                icon: "shield",
              },
              {
                label: "Execution",
                value: "Instrumented",
                detail: "Retries, logs, and alerts are configured for production.",
                icon: "chart",
              },
              {
                label: "Controls",
                value: "Approved",
                detail: "High-risk actions are gated by named human approvers.",
                icon: "check",
              },
              {
                label: "Transfer",
                value: "Owned",
                detail: "Runbook and account ownership move to your team at launch.",
                icon: "stack",
              },
            ]}
          />
        </div>
      </section>

      <section className="section-band section-band--left mt-12 pt-6">
        <h2 className="flex items-center gap-2 text-2xl font-semibold tracking-[-0.02em] text-ink">
          <Glyph name="chart" className="size-5 text-accent" />
          {service.problem.heading}
        </h2>
        <div className="mt-4 space-y-4">
          {service.problem.body.slice(0, 2).map((p) => (
            <p key={p} className="leading-relaxed text-ink-muted">
              {p}
            </p>
          ))}
        </div>
      </section>

      <section className="section-band section-band--left mt-12 pt-6">
        <h2 className="flex items-center gap-2 text-2xl font-semibold tracking-[-0.02em] text-ink">
          <Glyph name="flow" className="size-5 text-accent" />
          {service.build.heading}
        </h2>
        <div className="mt-6 border-t border-line">
          {service.build.items.slice(0, 3).map((item) => (
            <article key={item.title} className="spec-row grid gap-1.5 py-4 md:grid-cols-[14rem_1fr] md:gap-6">
              <h3 className="text-base font-semibold text-ink">{item.title}</h3>
              <div>
                <p className="text-sm leading-relaxed text-ink-muted">{item.body}</p>
                <p className="mono-label mt-2.5 text-ink-subtle">{item.tools.join(" · ")}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-band section-band--left mt-12 pt-6">
        <p className="mono-label inline-flex items-center gap-1.5 text-accent"><Glyph name="chart" className="size-4" /> ROI math</p>
        <div className="margin-note mt-3">
          <p className="font-medium tnum text-ink">{service.roiMath.line}</p>
          <p className="mt-2 text-sm leading-relaxed text-ink-subtle">{service.roiMath.note}</p>
        </div>
      </section>

      <section className="section-band section-band--left mt-12 pt-6">
        <h2 className="flex items-center gap-2 text-2xl font-semibold tracking-[-0.02em] text-ink"><Glyph name="spark" className="size-5 text-accent" /> How this ships</h2>
        <div className="mt-6 border-t border-line">
          {service.process.slice(0, 3).map((step) => (
            <article key={step.step} className="spec-row grid gap-1.5 py-4 md:grid-cols-[14rem_1fr] md:gap-6">
              <p className="mono-label text-ink-subtle">{step.week}</p>
              <div>
                <h3 className="text-base font-semibold text-ink">{step.step}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{step.deliverable}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-band section-band--left mt-12 pt-6">
        <h2 className="flex items-center gap-2 text-2xl font-semibold tracking-[-0.02em] text-ink"><Glyph name="check" className="size-5 text-accent" /> FAQ</h2>
        <div className="mt-3 border-t border-line">
          {service.faq.slice(0, 4).map((item) => (
            <FaqItem key={item.q} q={item.q} a={item.a} />
          ))}
        </div>
      </section>

      <section className="mt-12 rounded-[var(--radius-panel)] border border-line-strong bg-panel p-5">
        <h2 className="text-xl font-semibold text-ink">{service.cta.primary}</h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-muted">
          Fill this quick form and we’ll send a fixed written quote for this exact build.
        </p>
        <div className="mt-6">
          <AuditForm service={service.slug as ServiceSlug} source="audit" />
        </div>
      </section>
    </div>
  );
}
