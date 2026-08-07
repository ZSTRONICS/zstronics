import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo/meta";
import { JsonLd, faqPageGraph } from "@/lib/seo/jsonld";
import { FaqPageDoc } from "@/components/pages/FaqPageDoc";

export const metadata: Metadata = buildMetadata({
  title: "FAQ — Scope, Pricing, Timelines, Data",
  description:
    "Straight answers on what we build, what it costs, how fast it ships, where your data goes, and when we tell you automation isn’t worth it.",
  path: "/faq",
});

export default function MobileFaqPage() {
  return (
    <>
      <JsonLd data={faqPageGraph()} />
      <FaqPageDoc compact />
    </>
  );
}
