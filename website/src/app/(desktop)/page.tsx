import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GridBg } from "@/components/ui/GridBg";

/** TEMPORARY shell-verification placeholder — replaced by the real home page task. */
export default function Home() {
  return (
    <div className="relative">
      <GridBg />
      <section className="relative mx-auto max-w-[1320px] px-6 py-28 3xl:max-w-[1500px]">
        <SectionHeading
          as="h1"
          eyebrow="ZSTronics · build in progress"
          title="Your busywork, running itself."
          lede="Site under construction — the full build lands shortly."
        />
        <div className="mt-8 flex gap-3">
          <Button href="/audit">Free automation audit</Button>
          <Button variant="ghost" href="/services">
            See what we build
          </Button>
        </div>
      </section>
    </div>
  );
}
