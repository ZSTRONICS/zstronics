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
  const wrap = compact ? "px-4 py-10" : "px-6 py-16 lg:px-10 lg:py-20";
  const max = compact ? "max-w-5xl" : "max-w-[1320px] 3xl:max-w-[1500px]";

  return (
    <div className={`mx-auto ${max} ${wrap}`}>
      <SectionHeading
        as="h1"
        eyebrow={service.cluster.replace(/-/g, " ")}
        title={service.heroH1}
        lede={service.heroSub}
      />

      <figure className="mt-12">
        <ServiceAnimation
          animation={service.animation}
          variant={compact ? "compact" : "full"}
          className="w-full"
        />
        <figcaption className="fig-label mt-4">
          FIG. <b>01</b> — {service.name} · live demo
        </figcaption>
      </figure>

      <section className="mt-12">
        <InfographicRail
          compact={compact}
          items={[
            { label: "Build model", value: "Fixed scope", icon: "check", tone: "favourable" },
            { label: "Timeline", value: "2–8 weeks", icon: "clock" },
            { label: "Runtime", value: "Monitored", icon: "shield" },
            { label: "Handover", value: "Owned by your team", icon: "stack" },
          ]}
        />
      </section>

      <section className="mt-12">
        <h2 className="flex items-center gap-2.5 text-h2 font-bold tracking-h2 text-ink">
          <Glyph name="spark" className="size-5 text-muted" />
          Delivery blueprint
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-ink-soft">
          Visual summary of what this build includes from quote to handover.
        </p>
        <div className="mt-6">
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
                tone: "favourable",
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

      <section className="rule-t mt-16 pt-10">
        <h2 className="flex items-center gap-2.5 text-h2 font-bold tracking-h2 text-ink">
          <Glyph name="chart" className="size-5 text-muted" />
          {service.problem.heading}
        </h2>
        <div className="mt-4 space-y-4">
          {service.problem.body.slice(0, 2).map((p) => (
            <p key={p} className="leading-relaxed text-ink-soft">
              {p}
            </p>
          ))}
        </div>
      </section>

      <section className="rule-t mt-16 pt-10">
        <h2 className="flex items-center gap-2.5 text-h2 font-bold tracking-h2 text-ink">
          <Glyph name="flow" className="size-5 text-muted" />
          {service.build.heading}
        </h2>
        <div className="mt-6 border-t border-line">
          {service.build.items.slice(0, 3).map((item, index) => (
            <article key={item.title} className="spec-row grid gap-1.5 py-4 md:grid-cols-[14rem_1fr] md:gap-6">
              <h3 className="flex items-center gap-3 text-base font-semibold text-ink">
                {/* pack's service-row marker: a 26px solid square, first one
                    Signal Blue, the rest ink — one blue square per row. */}
                <span
                  aria-hidden
                  className={`size-[26px] shrink-0 bg-current ${index === 0 ? "text-brand" : "text-ink"}`}
                />
                {item.title}
              </h3>
              <div>
                <p className="text-sm leading-relaxed text-ink-soft">{item.body}</p>
                <p className="label mt-2.5 text-muted">{item.tools.join(" · ")}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="rule-t mt-16 pt-10">
        <p className="label inline-flex items-center gap-2 text-muted"><Glyph name="chart" className="size-4" /> ROI math</p>
        <div className="margin-note mt-3">
          {/* the recovered-dollar figure is the favourable metric this whole
              section exists to state — colour goes on that data, not the label. */}
          <p className="font-medium tnum text-brand">{service.roiMath.line}</p>
          <p className="mt-2 text-sm leading-relaxed text-muted">{service.roiMath.note}</p>
        </div>
      </section>

      <section className="rule-t mt-16 pt-10">
        <h2 className="flex items-center gap-2.5 text-h2 font-bold tracking-h2 text-ink"><Glyph name="spark" className="size-5 text-muted" /> How this ships</h2>
        <div className="mt-6 border-t border-line">
          {service.process.slice(0, 3).map((step) => (
            <article key={step.step} className="spec-row grid gap-1.5 py-4 md:grid-cols-[14rem_1fr] md:gap-6">
              <p className="label text-muted">{step.week}</p>
              <div>
                <h3 className="text-base font-semibold text-ink">{step.step}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{step.deliverable}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="rule-t mt-16 pt-10">
        <h2 className="flex items-center gap-2.5 text-h2 font-bold tracking-h2 text-ink"><Glyph name="check" className="size-5 text-muted" /> FAQ</h2>
        <div className="mt-3 border-t border-line">
          {service.faq.slice(0, 4).map((item) => (
            <FaqItem key={item.q} q={item.q} a={item.a} />
          ))}
        </div>
      </section>

      <section className="rule-frame mt-16 bg-ground p-6 sm:p-10">
        <h2 className="text-h2 font-bold tracking-h2 text-ink">{service.cta.primary}</h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">
          Fill this quick form and we’ll send a fixed written quote for this exact build.
        </p>
        <div className="mt-6">
          <AuditForm service={service.slug as ServiceSlug} source="audit" />
        </div>
      </section>
    </div>
  );
}
