import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** TEMPORARY mobile-home placeholder — replaced in the mobile pages task. */
export default function MobileHome() {
  return (
    <section className="px-4 py-16">
      <SectionHeading
        as="h1"
        eyebrow="ZSTronics · build in progress"
        title="Your busywork, running itself."
        lede="Mobile experience under construction."
      />
      <div className="mt-8">
        <Button href="/audit" className="w-full min-h-11">
          Free automation audit
        </Button>
      </div>
    </section>
  );
}
