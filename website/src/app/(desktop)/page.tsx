import type { Metadata } from "next";
import Link from "next/link";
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
import { Eyebrow } from "@/components/ui/Eyebrow";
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

/** Shared page-band shell: the 40px gutter and 64px rhythm the brand specifies. */
const BAND = "mx-auto max-w-[1320px] px-6 lg:px-10 3xl:max-w-[1500px]";

export default function Home() {
  const heroFacts = [
    { label: "Delivery model", value: "Fixed quote before build", icon: "shield" as const },
    { label: "Execution window", value: "First production run in 30 days", icon: "clock" as const },
    { label: "Core stack", value: "n8n + Claude + your systems", icon: "flow" as const },
  ];
  const executionSignals = [
    { step: "Scope locked", detail: "Quote fixed and approved" },
    { step: "Build in progress", detail: "Workflows + guardrails wired" },
    { step: "Go-live target", detail: "First production run in 30 days" },
  ];

  return (
    <div className="relative">
      <GridBg />

      {/* ── hero ─────────────────────────────────────────────────────────── */}
      <section className={`relative ${BAND} py-16 lg:py-20`}>
        <div className="grid gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
          <div>
            <SectionHeading
              as="h1"
              eyebrow={homeHero.qualifier}
              title={homeHero.h1}
              lede={homeHero.sub}
            />
            <div className="mt-10 flex flex-wrap gap-3">
              <Button href={homeHero.primaryCta.href}>{homeHero.primaryCta.label}</Button>
              <Button href={homeHero.secondaryCta.href} variant="ghost">
                {homeHero.secondaryCta.label}
              </Button>
            </div>
          </div>

          {/* No frame, no nested grid: the brand pack puts a photograph here
              and none has been supplied, so the column stays open and the
              rules do the dividing. */}
          <div className="lg:pt-2">
            <p className="label text-muted">Execution signal</p>
            <div className="mt-5 border-t border-line">
              {executionSignals.map((item) => (
                <div key={item.step} className="spec-row py-4">
                  <p className="font-medium text-ink">{item.step}</p>
                  <p className="mt-1 text-sm text-ink-soft">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-x-10 gap-y-8 border-t border-line pt-8 sm:grid-cols-3">
          {heroFacts.map((fact) => (
            <div key={fact.label}>
              <p className="label flex items-center gap-2 text-muted">
                <Glyph name={fact.icon} className="size-4" />
                {fact.label}
              </p>
              <p className="mt-3 font-medium text-ink">{fact.value}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── stat row: 4 bare cells, no boxes (brand pack §2) ─────────────── */}
      <section className={`rule-t ${BAND} py-16`}>
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <p className="label text-muted">Trust snapshot</p>
          <p className="text-sm text-ink-soft">
            Commercial clarity + execution visibility from day one.
          </p>
        </div>
        <div className="mt-10 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {homeStats.map((stat) => (
            <div key={stat.label}>
              <p className="tnum text-[2.125rem] font-extrabold leading-none tracking-h1 text-ink">
                {stat.value}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={`hairline-t ${BAND} py-16`}>
        <p className="label text-muted">What your team gets before build starts</p>
        <div className="mt-8 grid gap-x-10 gap-y-8 md:grid-cols-3">
          <div>
            <p className="font-medium text-ink">Fixed quote + acceptance criteria</p>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              Scope, outputs, and success checks are written before build starts.
            </p>
          </div>
          <div>
            <p className="font-medium text-ink">Change control + approval gates</p>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              Refunds, deletes, and payouts require named approvers by design.
            </p>
          </div>
          <div>
            <p className="font-medium text-ink">Handover runbook</p>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              Your team gets docs, walkthrough, and account ownership at go-live.
            </p>
          </div>
        </div>
      </section>

      {/* ── cluster picker: the lede tells you to pick, so the cells are
             actually pickable (they were plain divs) ───────────────────── */}
      <section className={`rule-t ${BAND} py-16`}>
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:items-start">
          <div className="lg:sticky lg:top-24">
            <SectionHeading
              eyebrow="Start here"
              title="Pick the first workflow to automate"
              lede="Choose by team, then open the service page to see the mechanism and pricing band."
            />
          </div>
          <div className="ink-grid sm:grid-cols-2">
            {serviceClusters.map((cluster) => (
              <Link
                key={cluster.id}
                href={`/services#${cluster.id}`}
                className="group block p-6 transition-colors duration-150 ease-[var(--ease-brand)] hover:bg-ground-alt active:bg-ground-alt focus-visible:outline-2 focus-visible:outline-brand focus-visible:-outline-offset-2"
              >
                <p className="label text-ink transition-colors duration-150 group-hover:text-brand">
                  {cluster.label}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-ink-soft">
                  {servicesByCluster(cluster.id)
                    .slice(0, 3)
                    .map((service) => service.name)
                    .join(" · ")}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className={`rule-t ${BAND} py-16`}>
        <SectionHeading
          eyebrow="Live proof"
          title="See the systems execute"
          lede="Swipe through live demos. No fake screenshots, no mock outcomes."
        />
        <figure className="mt-10">
          <HomeAnimationScrollShowcase />
          <figcaption className="fig-label mt-4">
            FIG. <b>01</b> — live demo showcase · systems executing
          </figcaption>
        </figure>
      </section>

      <section className={`rule-t ${BAND} py-16`}>
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)] lg:items-start">
          <div>
            <SectionHeading
              eyebrow={homePricingTeaser.kicker}
              title={homePricingTeaser.heading}
              lede="Clear price ranges before you book a call."
            />
            <p className="mt-6 text-sm leading-relaxed text-muted">{homePricingTeaser.deRisk}</p>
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

      <section className={`rule-t ${BAND} py-16`}>
        <h2 className="text-h2 font-bold tracking-h2 text-ink">FAQ</h2>
        <div className="mt-6 border-t border-line">
          {homeFaq.slice(0, 3).map((item) => (
            <FaqItem key={item.q} q={item.q} a={item.a} />
          ))}
        </div>
      </section>

      {/* ── close: the brand pack's full-bleed Signal Blue band ──────────── */}
      <section className="brand-band rule-t mt-4">
        <div className={`${BAND} flex flex-col gap-10 py-16 lg:flex-row lg:items-end lg:justify-between`}>
          <div className="max-w-2xl">
            <Eyebrow tone="on-brand">{homeFinalCta.kicker}</Eyebrow>
            <h2 className="mt-5 text-[2.125rem] font-extrabold tracking-display text-ground lg:text-h1">
              {homeFinalCta.heading}
            </h2>
            <p className="mt-5 max-w-[46ch] leading-relaxed text-ground/85">
              {homeFinalCta.body}
            </p>
          </div>
          <Button href={homeFinalCta.primaryCta.href} variant="on-brand" className="shrink-0">
            {homeFinalCta.primaryCta.label}
          </Button>
        </div>
      </section>
    </div>
  );
}
