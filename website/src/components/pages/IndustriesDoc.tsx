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
        compact
          ? "px-4 py-10"
          : "mx-auto max-w-[1320px] px-6 py-16 lg:px-10 lg:py-20 3xl:max-w-[1500px]"
      }
    >
      <SectionHeading
        as="h1"
        eyebrow={industriesHero.kicker}
        title={industriesHero.h1}
        lede={industriesHero.sub}
      />

      <div className={compact ? "mt-10 space-y-12" : "mt-16 space-y-20"}>
        {industries.map((industry, idx) => (
          <section
            key={industry.id}
            id={industry.id}
            className="rule-t scroll-mt-28 pt-10"
          >
            <div
              className={
                compact ? "" : "grid gap-12 lg:grid-cols-[22rem_1fr] lg:items-start"
              }
            >
              <div>
                <p className="label flex items-center gap-2 text-muted">
                  <Glyph name={industry.icon} className="size-4" />
                  Sector {String(idx + 1).padStart(2, "0")}
                </p>
                <h2 className="mt-3 text-h2 font-bold tracking-h2 text-ink">
                  {industry.name}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                  {industry.who}
                </p>

                <div className="margin-note mt-8">
                  <p className="label text-muted">Reference figure</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
                    {industry.metric}
                  </p>
                </div>
              </div>

              <div className={compact ? "mt-10" : ""}>
                <p className="leading-relaxed text-ink-soft">{industry.pain}</p>

                <p className="label mt-8 text-muted">What we ship first</p>
                <div className="mt-4 border-t border-line">
                  {industry.builds.map((build) => (
                    <article key={build.title} className="spec-row py-4">
                      <h3 className="text-base font-semibold text-ink">{build.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
                        {build.body}
                      </p>
                      <p className="label mt-2.5 text-muted">
                        {build.tools.join(" · ")}
                      </p>
                    </article>
                  ))}
                </div>

                <p className="label mt-8 text-muted">Services in play</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {industry.services.map((slug) => {
                    const service = getService(slug);
                    if (!service) return null;
                    return (
                      <li key={slug}>
                        <Link
                          href={`/services/${slug}`}
                          className="label inline-flex min-h-9 items-center border border-line px-2.5 py-1.5 text-ink-soft transition-colors duration-200 ease-[var(--ease-brand)] hover:border-ink hover:text-brand focus-visible:outline-2 focus-visible:outline-brand focus-visible:outline-offset-2"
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

      <section className="rule-t mt-16 pt-10">
        <h2 className="text-h2 font-bold tracking-h2 text-ink">{industriesCta.heading}</h2>
        <p className="mt-4 max-w-[60ch] leading-relaxed text-ink-soft">
          {industriesCta.body}
        </p>
        <div className={`mt-8 flex gap-3 ${compact ? "flex-col" : "flex-wrap"}`}>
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
