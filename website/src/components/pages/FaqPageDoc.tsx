import { siteFaq, siteFaqIntro } from "@/content/faq";
import { Button } from "@/components/ui/Button";
import { FaqItem } from "@/components/ui/FaqItem";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** Shared `/faq` body — rendered by both the desktop and `/m` routes. */
export function FaqPageDoc({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={
        compact ? "px-4 py-10" : "mx-auto max-w-[1320px] px-6 py-16 3xl:max-w-[1500px]"
      }
    >
      <SectionHeading
        as="h1"
        eyebrow={siteFaqIntro.kicker}
        title={siteFaqIntro.heading}
        lede="Everything buyers ask before the first call — scope, price, timeline, data, lock-in, and when we tell you not to build."
      />

      <div className={compact ? "mt-8" : "mt-10 grid gap-12 lg:grid-cols-[1fr_20rem]"}>
        <div className="border-t border-line-strong">
          {siteFaq.map((item) => (
            <FaqItem key={item.id} q={item.q} a={item.a} />
          ))}
        </div>

        <aside className={compact ? "mt-8 space-y-4" : "space-y-4 lg:sticky lg:top-24 lg:self-start"}>
          <div className="margin-note">
            <p className="mono-label text-ink-subtle">Not answered here</p>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              Ask the question directly and an engineer answers it — no form gate, no
              sequence.
            </p>
          </div>
          <Button href="/audit" className={compact ? "min-h-11 w-full" : ""}>
            Get my free automation audit
          </Button>
          <Button
            href="/pricing"
            variant="ghost"
            className={compact ? "min-h-11 w-full" : ""}
          >
            See published pricing
          </Button>
        </aside>
      </div>
    </div>
  );
}
