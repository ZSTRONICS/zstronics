import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo/meta";
import {
  aboutMeta,
  aboutStory,
  aboutMedia,
  aboutRefusals,
  aboutStack,
  founderCta,
  aboutRegistration,
} from "@/content/about";
import { AbstractScene } from "@/components/ui/AbstractScene";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = buildMetadata({
  title: aboutMeta.title,
  description: aboutMeta.description,
  path: "/about",
});

/** Shared page-band shell: the 40px gutter and 64px rhythm the brand specifies. */
const BAND = "mx-auto max-w-[1320px] px-6 lg:px-10 3xl:max-w-[1500px]";

export default function AboutPage() {
  return (
    <div>
      {/* ── hero ─────────────────────────────────────────────────────────── */}
      <section className={`${BAND} pb-12 pt-16 lg:pt-20`}>
        <SectionHeading as="h1" eyebrow={aboutStory.kicker} title={aboutStory.h1} />

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <AbstractScene variant="about" figNumber="01" figLabel="about · engineering posture" />
          <div>
            <p className="label text-muted">Company model</p>
            <h2 className="mt-3 text-lg font-bold text-ink">Engineering-led delivery, transparent commercials</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-ink-soft">
              <li>fixed-scope automation engagements</li>
              <li>production-first execution standards</li>
              <li>handover and ownership by your team</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-[2fr_1fr]">
          <div className="space-y-4">
            {aboutStory.paragraphs.map((line) => (
              <p key={line} className="leading-relaxed text-ink-soft">
                {line}
              </p>
            ))}
          </div>
          <aside className="margin-note">
            <AbstractScene variant="about" compact />
            <p className="label mt-5 text-muted">{aboutMedia.caption}</p>
            <p className="mt-3 text-xs leading-relaxed text-muted">{aboutRegistration}</p>
          </aside>
        </div>
      </section>

      {/* ── what we refuse to do: the page's sharpest claim, put on ink ───── */}
      <section className="ink-band rule-t">
        <div className={`${BAND} py-16`}>
          <SectionHeading eyebrow={aboutRefusals.kicker} title={aboutRefusals.heading} lede={aboutRefusals.intro} />
          <div className="mt-8 hairline-t">
            {aboutRefusals.items.map((item) => (
              <article key={item.title} className="spec-row grid gap-1.5 py-4 md:grid-cols-[14rem_1fr] md:gap-6">
                <h3 className="text-base font-semibold text-ink">{item.title}</h3>
                <p className="text-sm leading-relaxed text-ink-soft">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── the stack: a feature list, stepped onto ground-alt ────────────── */}
      <section className="bg-ground-alt rule-t">
        <div className={`${BAND} py-16`}>
          <SectionHeading eyebrow={aboutStack.kicker} title={aboutStack.heading} lede={aboutStack.intro} />
          <div className="mt-8 hairline-t">
            {aboutStack.items.map((item, idx) => (
              <article key={item.name} className="spec-row grid gap-1.5 py-4 md:grid-cols-[14rem_1fr] md:gap-6">
                <h3 className="flex items-center gap-2.5 text-base font-semibold text-ink">
                  <span aria-hidden className={`size-2.5 shrink-0 ${idx === 0 ? "bg-brand" : "bg-ink"}`} />
                  {item.name}
                </h3>
                <p className="text-sm leading-relaxed text-ink-soft">{item.why}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── close: the brand pack's full-bleed Signal Blue band ──────────── */}
      <section className="brand-band rule-t">
        <div className={`${BAND} flex flex-col gap-10 py-16 lg:flex-row lg:items-end lg:justify-between`}>
          <div className="max-w-2xl">
            <Eyebrow tone="on-brand">{founderCta.kicker}</Eyebrow>
            <h2 className="mt-5 text-[2.125rem] font-extrabold tracking-display text-ground lg:text-h1">
              {founderCta.heading}
            </h2>
            <p className="mt-5 max-w-[46ch] leading-relaxed text-ground/85">{founderCta.body}</p>
          </div>
          <Button href={founderCta.primaryCta.href} variant="on-brand" className="shrink-0">
            {founderCta.primaryCta.label}
          </Button>
        </div>
      </section>
    </div>
  );
}
