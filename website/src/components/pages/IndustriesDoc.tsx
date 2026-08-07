import Link from "next/link";
import { industries, industriesCta, industriesHero } from "@/content/industries";
import { getService } from "@/content/services";
import { Button } from "@/components/ui/Button";
import { Glyph } from "@/components/ui/Glyph";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** Shared `/industries` body — rendered by both the desktop and `/m` routes. */
export function IndustriesDoc({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={
        compact ? "px-4 py-10" : "mx-auto max-w-[1320px] px-6 py-16 3xl:max-w-[1500px]"
      }
    >
      <SectionHeading
        as="h1"
        eyebrow={industriesHero.kicker}
        title={industriesHero.h1}
        lede={industriesHero.sub}
      />

      <div className={compact ? "mt-8 space-y-10" : "mt-12 space-y-16"}>
        {industries.map((industry, idx) => (
          <section
            key={industry.id}
            id={industry.id}
            className="section-band section-band--left scroll-mt-24 pt-6"
          >
            <div
              className={
                compact ? "" : "grid gap-8 lg:grid-cols-[22rem_1fr] lg:items-start"
              }
            >
              <div>
                <p className="mono-label flex items-center gap-2 text-ink-subtle">
                  <Glyph name={industry.icon} className="size-4 text-accent" />
                  Sector {String(idx + 1).padStart(2, "0")}
                </p>
                <h2
                  className={`mt-2 font-semibold tracking-display text-ink ${
                    compact ? "text-xl" : "text-2xl 3xl:text-3xl"
                  }`}
                >
                  {industry.name}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {industry.who}
                </p>

                <div className="margin-note mt-5">
                  <p className="mono-label text-ink-subtle">Reference figure</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                    {industry.metric}
                  </p>
                </div>
              </div>

              <div className={compact ? "mt-6" : ""}>
                <p className="leading-relaxed text-ink-muted">{industry.pain}</p>

                <p className="mono-label mt-6 text-ink-subtle">What we ship first</p>
                <div className="mt-3 border-t border-line">
                  {industry.builds.map((build) => (
                    <article key={build.title} className="spec-row py-4">
                      <h3 className="text-base font-semibold text-ink">{build.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                        {build.body}
                      </p>
                      <p className="mono-label mt-2.5 text-ink-subtle">
                        {build.tools.join(" · ")}
                      </p>
                    </article>
                  ))}
                </div>

                <p className="mono-label mt-6 text-ink-subtle">Services in play</p>
                <ul className="mt-2.5 flex flex-wrap gap-2">
                  {industry.services.map((slug) => {
                    const service = getService(slug);
                    if (!service) return null;
                    return (
                      <li key={slug}>
                        <Link
                          href={`/services/${slug}`}
                          className="mono-label inline-flex min-h-9 items-center rounded-[var(--radius-sharp)] border border-line px-2.5 py-1.5 text-ink-muted transition-colors duration-200 ease-[var(--ease-out-industrial)] hover:border-line-strong hover:text-accent focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2"
                        >
                          {service.name}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </section>
        ))}
      </div>

      <section className="section-band section-band--left mt-14 pt-6">
        <h2
          className={`font-semibold tracking-display text-ink ${compact ? "text-xl" : "text-2xl"}`}
        >
          {industriesCta.heading}
        </h2>
        <p className="mt-2 max-w-2xl leading-relaxed text-ink-muted">
          {industriesCta.body}
        </p>
        <div className={`mt-6 flex gap-3 ${compact ? "flex-col" : "flex-wrap"}`}>
          <Button
            href={industriesCta.primaryCta.href}
            className={compact ? "min-h-11 w-full" : ""}
          >
            {industriesCta.primaryCta.label}
          </Button>
          <Button
            href={industriesCta.secondaryCta.href}
            variant="ghost"
            className={compact ? "min-h-11 w-full" : ""}
          >
            {industriesCta.secondaryCta.label}
          </Button>
        </div>
      </section>
    </div>
  );
}
