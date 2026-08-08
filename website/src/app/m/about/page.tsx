import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo/meta";
import { aboutMeta, aboutStory, aboutRefusals, founderCta } from "@/content/about";
import { AbstractScene } from "@/components/ui/AbstractScene";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = buildMetadata({
  title: aboutMeta.title,
  description: aboutMeta.description,
  path: "/about",
});

export default function MobileAboutPage() {
  return (
    <div>
      <section className="px-4 pb-8 pt-10">
        <SectionHeading as="h1" eyebrow={aboutStory.kicker} title={aboutStory.h1} />
        <div className="mt-8">
          <AbstractScene
            variant="about"
            compact
            figNumber="01"
            figLabel="about · engineering posture"
          />
        </div>
        <div className="mt-8 space-y-4">
          {aboutStory.paragraphs.slice(0, 2).map((line) => (
            <p key={line} className="text-sm leading-relaxed text-ink-soft">
              {line}
            </p>
          ))}
        </div>
      </section>

      {/* what we refuse to do: the page's sharpest claim, put on ink */}
      <section className="ink-band rule-t px-4 py-10">
        <SectionHeading eyebrow={aboutRefusals.kicker} title={aboutRefusals.heading} />
        <div className="mt-6 hairline-t">
          {aboutRefusals.items.slice(0, 3).map((item) => (
            <article key={item.title} className="spec-row py-4">
              <h3 className="text-sm font-semibold text-ink">{item.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{item.body}</p>
            </article>
          ))}
        </div>
        {/* Button's ghost variant fills ground-alt on hover while text-ink
            remaps to ground inside .ink-band — white on light-grey. A plain
            link, coloured for this ground explicitly, avoids that clash. */}
        <Link
          href="/about"
          className="mt-6 flex min-h-11 w-full items-center gap-2 border border-ground/30 px-5 text-left text-[0.9375rem] font-medium text-ground transition-colors duration-200 ease-[var(--ease-brand)] hover:border-brand-light hover:text-brand-light active:text-brand-light focus-visible:outline-2 focus-visible:outline-brand focus-visible:outline-offset-2"
        >
          Read full company profile
        </Link>
      </section>

      {/* close: the brand pack's full-bleed Signal Blue band */}
      <section className="brand-band rule-t px-4 py-10">
        <Eyebrow tone="on-brand">{founderCta.kicker}</Eyebrow>
        <h2 className="mt-5 text-[2.125rem] font-extrabold leading-none tracking-display text-ground">
          {founderCta.heading}
        </h2>
        <p className="mt-5 leading-relaxed text-ground/85">{founderCta.body}</p>
        <Button href={founderCta.primaryCta.href} variant="on-brand" className="mt-8 min-h-11 w-full">
          {founderCta.primaryCta.label}
        </Button>
      </section>
    </div>
  );
}
