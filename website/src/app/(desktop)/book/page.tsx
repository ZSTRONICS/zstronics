import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo/meta";
import { site, waLink } from "@/config/site";
import { AbstractScene } from "@/components/ui/AbstractScene";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { CalEmbed } from "@/components/booking/CalEmbed";

export const metadata: Metadata = buildMetadata({
  title: "Book a Call — 15 Minutes, No Pitch Deck",
  description:
    "Grab a 15-minute fit call: bring the task you hate most, leave with a straight answer on whether automation pays for itself in your case.",
  path: "/book",
});

export default function BookPage() {
  return (
    <div className="mx-auto max-w-[1320px] px-6 py-16 lg:px-10 lg:py-20 3xl:max-w-[1500px]">
      <SectionHeading
        as="h1"
        eyebrow="Book a call"
        title="15 minutes. Bring the task you hate most."
        lede="You'll leave with a straight answer: what we'd automate first, what it typically costs, and whether it's worth it at all. If it isn't, we say so."
      />

      <section className="mt-12">
        <AbstractScene
          variant="services"
          figNumber="01"
          figLabel="book · the service map a 15-minute call covers"
        />
      </section>

      <div className="mt-14 grid gap-10 lg:grid-cols-[2fr_1fr]">
        <CalEmbed />

        {/* two routes, one enclosure: the ink grid's 2px gap is the divider */}
        <aside className="space-y-8">
          <div className="ink-grid">
            <div className="p-6">
              <p className="label text-muted">Prefer async?</p>
              <p className="mt-4 text-sm leading-relaxed text-ink-soft">
                The 3-step audit form takes about 60 seconds and gets you a written
                automation plan — no call required.
              </p>
              <Button href="/audit" variant="ghost" className="mt-6">
                Start the free audit
              </Button>
            </div>
            <div className="p-6">
              <p className="label text-muted">Fastest route</p>
              <p className="mt-4 text-sm leading-relaxed text-ink-soft">
                WhatsApp usually gets a same-day reply from an engineer, not a
                scheduling assistant.
              </p>
              <Button
                href={waLink("Hi ZSTronics — I’d like to talk before booking a call.")}
                variant="ghost"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6"
              >
                Message on WhatsApp
              </Button>
            </div>
          </div>
          <p className="text-xs leading-relaxed text-muted">
            Email works too:{" "}
            <a className="underline underline-offset-2" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            {" "}or WhatsApp at {site.whatsappDisplay}.
          </p>
        </aside>
      </div>
    </div>
  );
}
