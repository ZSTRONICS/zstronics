import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo/meta";
import {
  homeMeta,
  homeHero,
  homeStats,
  homePricingTeaser,
  homeFaq,
  homeFinalCta,
} from "@/content/home";
import { servicesByCluster } from "@/content/services";
import { serviceClusters } from "@/config/site";
import { HomeAnimationScrollShowcase } from "@/components/pages/HomeAnimationScrollShowcase";
import { Button } from "@/components/ui/Button";
import { FaqItem } from "@/components/ui/FaqItem";
import { Glyph } from "@/components/ui/Glyph";
import { GridBg } from "@/components/ui/GridBg";
import { InfographicRail } from "@/components/ui/InfographicRail";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = buildMetadata({
  title: homeMeta.title,
  description: homeMeta.description,
  path: "/",
});

export default function Home() {
  const trustIcons = ["chart", "check", "clock", "stack"] as const;
  const executionSignals = [
    { step: "Scope locked", detail: "Quote fixed and approved", status: "ok" },
    { step: "Build in progress", detail: "Workflows + guardrails wired", status: "live" },
    { step: "Go-live target", detail: "First production run in 30 days", status: "eta" },
  ] as const;

  return (
    <div className="relative">
      <GridBg />

      <section className="relative mx-auto max-w-[1320px] px-6 py-16 3xl:max-w-[1500px]">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.45fr)_minmax(22rem,1fr)] xl:gap-8">
          <div>
            <SectionHeading
              as="h1"
              eyebrow={homeHero.qualifier}
              title={homeHero.h1}
              lede={homeHero.sub}
            />
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href={homeHero.primaryCta.href}>{homeHero.primaryCta.label}</Button>
              <Button href={homeHero.secondaryCta.href} variant="ghost">
                {homeHero.secondaryCta.label}
              </Button>
            </div>

            <div className="mt-7 grid gap-3 sm:grid-cols-3">
              <article className="rounded-[var(--radius-panel)] border border-line-strong bg-surface px-4 py-3">
                <div className="flex items-center justify-between gap-2">
                  <p className="mono-label text-ink-subtle">Delivery model</p>
                  <Glyph name="shield" className="size-4 text-accent" />
                </div>
                <p className="mt-1 text-sm font-medium text-ink">Fixed quote before build</p>
              </article>
              <article className="rounded-[var(--radius-panel)] border border-line-strong bg-surface px-4 py-3">
                <div className="flex items-center justify-between gap-2">
                  <p className="mono-label text-ink-subtle">Execution window</p>
                  <Glyph name="clock" className="size-4 text-accent" />
                </div>
                <p className="mt-1 text-sm font-medium text-ink">First production run in 30 days</p>
              </article>
              <article className="rounded-[var(--radius-panel)] border border-line-strong bg-surface px-4 py-3">
                <div className="flex items-center justify-between gap-2">
                  <p className="mono-label text-ink-subtle">Core stack</p>
                  <Glyph name="flow" className="size-4 text-accent" />
                </div>
                <p className="mt-1 text-sm font-medium text-ink">n8n + Claude + your systems</p>
              </article>
            </div>
          </div>

          <aside className="blueprint-frame bg-panel/78 p-4 sm:p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="mono-label text-accent">Trust snapshot</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  Commercial clarity + execution visibility from day one.
                </p>
              </div>
              <div className="rounded-[var(--radius-sharp)] border border-line-strong bg-surface px-2.5 py-1">
                <p className="mono-label text-ink-subtle">Live view</p>
              </div>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-2">
              {homeStats.map((stat, idx) => (
                <div key={stat.label} className="rounded-[var(--radius-panel)] border border-line bg-surface/80 px-3 py-3">
                  <div className="flex items-center justify-between gap-2">
                    <p className="tnum text-xl font-semibold text-accent">{stat.value}</p>
                    <Glyph name={trustIcons[idx] ?? "check"} className="size-4 text-accent" />
                  </div>
                  <p className="mt-1 text-sm text-ink-muted">{stat.label}</p>
                </div>
              ))}
            </div>

            <div className="blueprint-divider mt-4" />

            <div className="mt-4 rounded-[var(--radius-panel)] border border-line bg-surface/72 p-3.5">
              <div className="flex items-center justify-between gap-2">
                <p className="mono-label text-ink-subtle">Execution signal</p>
                <Glyph name="chart" className="size-4 text-accent" />
              </div>
              <div className="mt-3 grid gap-2.5 lg:grid-cols-3">
                {executionSignals.map((item) => (
                  <div key={item.step} className="rounded-[var(--radius-panel)] border border-line bg-surface p-2.5">
                    <div className="flex items-center gap-1.5">
                      <span
                        className={[
                          "block size-2 rounded-full",
                          item.status === "ok" ? "bg-ok" : item.status === "live" ? "bg-accent" : "bg-ink-subtle",
                        ].join(" ")}
                        aria-hidden
                      />
                      <p className="text-sm font-medium text-ink">{item.step}</p>
                    </div>
                    <p className="mt-1 text-xs text-ink-muted">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="mx-auto mt-4 max-w-[1320px] px-6 3xl:max-w-[1500px]">
        <div className="rounded-[var(--radius-panel)] border border-line bg-surface/75 p-4">
          <p className="mono-label text-ink-subtle">What your team gets before build starts</p>
          <div className="mt-3 grid gap-3 md:grid-cols-3">
            <article className="rounded-[var(--radius-panel)] border border-line bg-raised p-3.5">
              <p className="text-sm font-medium text-ink">Fixed quote + acceptance criteria</p>
              <p className="mt-1 text-xs text-ink-muted">Scope, outputs, and success checks are written before build starts.</p>
            </article>
            <article className="rounded-[var(--radius-panel)] border border-line bg-raised p-3.5">
              <p className="text-sm font-medium text-ink">Change control + approval gates</p>
              <p className="mt-1 text-xs text-ink-muted">Refunds, deletes, and payouts require named approvers by design.</p>
            </article>
            <article className="rounded-[var(--radius-panel)] border border-line bg-raised p-3.5">
              <p className="text-sm font-medium text-ink">Handover runbook</p>
              <p className="mt-1 text-xs text-ink-muted">Your team gets docs, walkthrough, and account ownership at go-live.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section-band section-band--left mx-auto mt-8 max-w-[1320px] px-6 py-8 3xl:max-w-[1500px]">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:items-start">
          <div className="lg:sticky lg:top-24">
            <SectionHeading
              eyebrow="Start here"
              title="Pick the first workflow to automate"
              lede="Choose by team, then open the service page to see the mechanism and pricing band."
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {serviceClusters.map((cluster, idx) => (
              <div
                key={cluster.id}
                className={`rounded-[var(--radius-panel)] border border-line-strong bg-surface p-4 ${idx % 2 === 1 ? "sm:translate-y-4" : ""}`}
              >
                <p className="mono-label text-accent">{cluster.label}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {servicesByCluster(cluster.id).slice(0, 3).map((service) => (
                    <span key={service.slug} className="rounded-[var(--radius-sharp)] border border-line bg-raised px-2.5 py-1 text-xs text-ink-muted">
                      {service.name}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-band section-band--center mx-auto mt-10 max-w-[1320px] px-6 py-10 3xl:max-w-[1500px]">
        <SectionHeading
          eyebrow="Live proof"
          title="See the systems execute"
          lede="Swipe through live demos. No fake screenshots, no mock outcomes."
        />
        <div className="mt-6">
          <HomeAnimationScrollShowcase />
        </div>
      </section>

      <section className="section-band section-band--left mx-auto mt-8 max-w-[1320px] px-6 py-8 3xl:max-w-[1500px]">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)] lg:items-start">
          <div>
            <SectionHeading
              eyebrow={homePricingTeaser.kicker}
              title={homePricingTeaser.heading}
              lede="Clear price ranges before you book a call."
            />
            <p className="mt-4 text-sm leading-relaxed text-ink-subtle">{homePricingTeaser.deRisk}</p>
          </div>
          <div>
            <InfographicRail
              emphasis="feature"
              items={[
                { label: "Starter build", value: "$2k–$6k", detail: "Single workflow in 2–4 weeks.", icon: "spark" },
                {
                  label: "Multi-system",
                  value: "$6k–$20k",
                  detail: "CRM, inbox, finance, and operations connected.",
                  icon: "flow",
                },
                { label: "Custom software", value: "$15k+", detail: "Internal tools you fully own.", icon: "stack" },
                { label: "Go-live target", value: "30 days", detail: "First production automation delivery window.", icon: "clock" },
              ]}
            />
          </div>
        </div>
      </section>

      <section className="section-band section-band--left mx-auto mt-10 max-w-[1320px] px-6 py-8 3xl:max-w-[1500px]">
        <h2 className="text-2xl font-semibold tracking-[-0.02em] text-ink">FAQ</h2>
        <div className="mt-3 border-t border-line">
          {homeFaq.slice(0, 3).map((item) => (
            <FaqItem key={item.q} q={item.q} a={item.a} />
          ))}
        </div>
      </section>

      <section className="section-band section-band--right mx-auto mt-12 max-w-[1320px] px-6 py-8 pb-16 3xl:max-w-[1500px]">
        <div className="rounded-[var(--radius-panel)] border border-line-strong bg-panel p-5">
          <p className="mono-label text-accent">{homeFinalCta.kicker}</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-ink">{homeFinalCta.heading}</h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">{homeFinalCta.body}</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Button href={homeFinalCta.primaryCta.href}>{homeFinalCta.primaryCta.label}</Button>
          </div>
        </div>
      </section>
    </div>
  );
}
