import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo/meta";
import { site, waLink } from "@/config/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { CalEmbed } from "@/components/booking/CalEmbed";

export const metadata: Metadata = buildMetadata({
  title: "Book a Call — 15 Minutes, No Pitch Deck",
  description:
    "Grab a 15-minute fit call: bring the task you hate most, leave with a straight answer on whether automation pays for itself in your case.",
  path: "/book",
});

export default function MobileBookPage() {
  return (
    <div className="px-4 py-10">
      <SectionHeading
        as="h1"
        eyebrow="Book a call"
        title="15 minutes. Bring the task you hate most."
        lede="You'll leave with a straight answer: what we'd automate first, what it typically costs, and whether it's worth it at all. If it isn't, we say so."
      />

      <div className="mt-8">
        <CalEmbed />
      </div>

      <section className="mt-8 space-y-4">
        <div className="paper-frame p-4">
          <p className="mono-label text-ink-subtle">Prefer async?</p>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
            The 3-step audit form takes about 60 seconds and gets you a written
            automation plan — no call required.
          </p>
          <Button href="/audit" variant="ghost" className="mt-4 min-h-11 w-full">
            Start the free audit
          </Button>
        </div>

        <div className="paper-frame p-4">
          <p className="mono-label text-ink-subtle">Fastest route</p>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
            WhatsApp usually gets a same-day reply from an engineer, not a scheduling
            assistant.
          </p>
          <Button
            href={waLink("Hi ZSTronics — I’d like to talk before booking a call.")}
            variant="ghost"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 min-h-11 w-full"
          >
            Message on WhatsApp
          </Button>
        </div>
      </section>

      <p className="mt-6 text-xs leading-relaxed text-ink-subtle">
        Email works too:{" "}
        <a className="underline underline-offset-2" href={`mailto:${site.email}`}>
          {site.email}
        </a>
      </p>
    </div>
  );
}
