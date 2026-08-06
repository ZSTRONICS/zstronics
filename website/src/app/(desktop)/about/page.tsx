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
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = buildMetadata({
  title: aboutMeta.title,
  description: aboutMeta.description,
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-[1320px] px-6 py-16 3xl:max-w-[1500px]">
      <SectionHeading as="h1" eyebrow={aboutStory.kicker} title={aboutStory.h1} />

      <section className="mt-8 grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
        <AbstractScene variant="about" />
        <div className="rounded-[var(--radius-panel)] border border-line bg-surface p-5">
          <p className="mono-label text-accent">Company model</p>
          <h2 className="mt-2 text-lg font-semibold text-ink">Engineering-led delivery, transparent commercials</h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-ink-muted">
            <li>fixed-scope automation engagements</li>
            <li>production-first execution standards</li>
            <li>handover and ownership by your team</li>
          </ul>
        </div>
      </section>

      <div className="mt-8 grid gap-6 lg:grid-cols-[2fr_1fr]">
        <div className="space-y-4">
          {aboutStory.paragraphs.map((line) => (
            <p key={line} className="leading-relaxed text-ink-muted">
              {line}
            </p>
          ))}
        </div>
        <aside className="rounded-[var(--radius-panel)] border border-line-strong bg-surface p-5">
          <AbstractScene variant="about" compact className="border-line bg-panel p-3" />
          <p className="mono-label mt-3 text-ink-subtle">{aboutMedia.caption}</p>
          <p className="mt-2 text-xs leading-relaxed text-ink-subtle">{aboutRegistration}</p>
        </aside>
      </div>

      <section className="mt-12">
        <SectionHeading eyebrow={aboutRefusals.kicker} title={aboutRefusals.heading} lede={aboutRefusals.intro} />
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {aboutRefusals.items.map((item) => (
            <article key={item.title} className="rounded-[var(--radius-panel)] border border-line bg-surface p-4">
              <h2 className="text-base font-semibold text-ink">{item.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <SectionHeading eyebrow={aboutStack.kicker} title={aboutStack.heading} lede={aboutStack.intro} />
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {aboutStack.items.map((item) => (
            <article key={item.name} className="rounded-[var(--radius-panel)] border border-line bg-surface p-4">
              <h3 className="text-base font-semibold text-ink">{item.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">{item.why}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-12 rounded-[var(--radius-panel)] border border-line-strong bg-panel p-5">
        <p className="mono-label text-accent">{founderCta.kicker}</p>
        <h2 className="mt-2 text-xl font-semibold text-ink">{founderCta.heading}</h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-muted">{founderCta.body}</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Button href={founderCta.primaryCta.href}>{founderCta.primaryCta.label}</Button>
          <Button href={founderCta.secondaryCta.href} variant="ghost">
            {founderCta.secondaryCta.label}
          </Button>
        </div>
      </section>
    </div>
  );
}
