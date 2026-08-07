import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo/meta";
import { aboutMeta, aboutStory, aboutRefusals, founderCta } from "@/content/about";
import { AbstractScene } from "@/components/ui/AbstractScene";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = buildMetadata({
  title: aboutMeta.title,
  description: aboutMeta.description,
  path: "/about",
});

export default function MobileAboutPage() {
  return (
    <div className="px-4 py-10">
      <SectionHeading as="h1" eyebrow={aboutStory.kicker} title={aboutStory.h1} />
      <section className="mt-5">
        <AbstractScene variant="about" compact />
        <p className="fig-label mt-2">
          FIG. <b>01</b> — about · engineering posture
        </p>
      </section>
      <div className="mt-5 space-y-3">
        {aboutStory.paragraphs.slice(0, 2).map((line) => (
          <p key={line} className="text-sm leading-relaxed text-ink-soft">
            {line}
          </p>
        ))}
      </div>

      <section className="rule-t mt-8 pt-5">
        <SectionHeading eyebrow={aboutRefusals.kicker} title={aboutRefusals.heading} />
        <div className="mt-4 border-t border-line">
          {aboutRefusals.items.slice(0, 3).map((item) => (
            <article key={item.title} className="spec-row py-4">
              <h3 className="text-sm font-semibold text-ink">{item.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{item.body}</p>
            </article>
          ))}
        </div>
        <Button href="/about" variant="ghost" className="mt-4 min-h-11 w-full">
          Read full company profile
        </Button>
      </section>

      <section className="rule-t mt-8 pt-5">
        <div className="border border-ink bg-ground-alt p-4">
          <p className="label text-brand">{founderCta.kicker}</p>
          <h2 className="mt-2 text-lg font-semibold text-ink">{founderCta.heading}</h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">{founderCta.body}</p>
          <div className="mt-4 flex flex-col gap-2">
            <Button href={founderCta.primaryCta.href} className="min-h-11 w-full">
              {founderCta.primaryCta.label}
            </Button>
            <Button href={founderCta.secondaryCta.href} variant="ghost" className="min-h-11 w-full">
              {founderCta.secondaryCta.label}
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
