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

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-[1320px] px-6 py-16 lg:px-10 lg:py-20 3xl:max-w-[1500px]">
      <SectionHeading as="h1" eyebrow={aboutStory.kicker} title={aboutStory.h1} />

      <section className="mt-12 grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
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
      </section>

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

      <section className="rule-t mt-16 pt-10">
        <SectionHeading eyebrow={aboutRefusals.kicker} title={aboutRefusals.heading} lede={aboutRefusals.intro} />
        <div className="mt-8 border-t border-line">
          {aboutRefusals.items.map((item) => (
            <article key={item.title} className="spec-row grid gap-1.5 py-4 md:grid-cols-[14rem_1fr] md:gap-6">
              <h3 className="text-base font-semibold text-ink">{item.title}</h3>
              <p className="text-sm leading-relaxed text-ink-soft">{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="rule-t mt-16 pt-10">
        <SectionHeading eyebrow={aboutStack.kicker} title={aboutStack.heading} lede={aboutStack.intro} />
        <div className="mt-8 border-t border-line">
          {aboutStack.items.map((item) => (
            <article key={item.name} className="spec-row grid gap-1.5 py-4 md:grid-cols-[14rem_1fr] md:gap-6">
              <h3 className="text-base font-semibold text-ink">{item.name}</h3>
              <p className="text-sm leading-relaxed text-ink-soft">{item.why}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="rule-t mt-16 pt-10">
        <div className="rule-frame bg-ground p-6 sm:p-10">
          <Eyebrow>{founderCta.kicker}</Eyebrow>
          <h2 className="mt-4 text-h2 font-bold tracking-h2 text-ink">{founderCta.heading}</h2>
          <p className="mt-4 max-w-[60ch] leading-relaxed text-ink-soft">{founderCta.body}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={founderCta.primaryCta.href}>{founderCta.primaryCta.label}</Button>
            <Button href={founderCta.secondaryCta.href} variant="ghost">
              {founderCta.secondaryCta.label}
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
